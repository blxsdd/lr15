import 'server-only';
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { getSupabase, remote, assertConfigured } from './supabase';
export { remote };
const file = path.join(process.cwd(), '.data', 'database.json');
const initial = () => ({ guests: [], sessions: [], bookings: [] });
export async function readDb() {
  assertConfigured();
  if (remote) throw new Error('Local database is disabled in Supabase mode.');
  try { return JSON.parse(await readFile(file, 'utf8')); }
  catch (e) { if (e.code !== 'ENOENT') throw e; return initial(); }
}
const lock = globalThis.__wildOasisLock ?? {tail: Promise.resolve()};
globalThis.__wildOasisLock = lock;
export async function changeDb(fn) {
  const job = lock.tail.then(async () => {
    const db = await readDb(); const result = fn(db);
    await mkdir(path.dirname(file), {recursive:true});
    const temp = `${file}.${randomUUID()}.tmp`;
    await writeFile(temp, JSON.stringify(db, null, 2), {mode:0o600});
    await rename(temp, file); return result;
  });
  lock.tail = job.catch(() => {}); return job;
}
const capacities = [2,2,4,4,6,6,8,8];
const cabins = capacities.map((maxCapacity,i)=>({id:i+1,name:String(i+1).padStart(3,'0'),maxCapacity,regularPrice:180+i*45,discount:i%3===1?30:0,image:'/bg.png',description:`A demonstration mountain retreat for up to ${maxCapacity} guests. Illustrative image.`}));
export const today=()=>new Date().toISOString().slice(0,10);
export const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
export const nights=(start,end)=>(Date.parse(end)-Date.parse(start))/86400000;
export const overlaps=(a,b,c,d)=>a<d&&c<b;
function unwrap(result, message) { if(result.error){console.error(message,result.error.code,result.error.message);throw new Error(message);}return result.data; }
export async function getCabins(){assertConfigured();if(!remote)return cabins;return unwrap(await getSupabase().from('cabins').select('*').order('name'),'Cabins could not be loaded. Check Supabase configuration and schema.');}
export async function getCabin(id){if(!/^\d+$/.test(String(id)))return null;assertConfigured();if(!remote)return cabins.find(c=>String(c.id)===String(id))??null;return unwrap(await getSupabase().from('cabins').select('*').eq('id',id).maybeSingle(),'Cabin could not be loaded.');}
export async function getSettings(){assertConfigured();if(!remote)return {minBookingLength:3,maxBookingLength:90,maxGuestsPerBooking:8,breakfastPrice:15};return unwrap(await getSupabase().from('settings').select('*').eq('id',1).single(),'Settings could not be loaded.');}
function mapBooking(b){return {...b,id:String(b.id),guestId:String(b.guestsID),cabinId:Number(b.cabinID),observations:b.observation??''};}
export async function getBookings(guestId){if(!remote){const db=await readDb();return db.bookings.filter(b=>b.guestId===guestId).sort((a,b)=>a.startDate.localeCompare(b.startDate));}return unwrap(await getSupabase().from('bookings').select('*').eq('guestsID',guestId).order('startDate'),'Reservations could not be loaded.').map(mapBooking);}
export async function getAvailability(){if(!remote)return (await readDb()).bookings.map(({cabinId,startDate,endDate})=>({cabinId,startDate,endDate}));return unwrap(await getSupabase().from('bookings').select('cabinID,startDate,endDate').gt('endDate',today()),'Availability could not be loaded.').map(b=>({cabinId:Number(b.cabinID),startDate:b.startDate,endDate:b.endDate}));}
export async function getBookedDatesByCabinId(id){return (await getAvailability()).filter(b=>b.cabinId===Number(id)&&b.endDate>today()).map(({startDate,endDate})=>({startDate,endDate}));}
export async function getTestUsers(){try{const res=await fetch('https://jsonplaceholder.typicode.com/users',{cache:'no-store',signal:AbortSignal.timeout(5000)});if(!res.ok)throw Error();const users=await res.json();if(!Array.isArray(users))throw Error();return {users,offline:false};}catch{return {users:[],offline:true};}}
export async function getCountries(){
 try {const res=await fetch('https://restcountries.com/v3.1/all?fields=name,cca2,flags',{next:{revalidate:86400},signal:AbortSignal.timeout(4000)});if(!res.ok)throw Error();return (await res.json()).map(c=>({name:c.name.common,flag:c.flags?.svg??'',code:c.cca2})).sort((a,b)=>a.name.localeCompare(b.name));}
 catch {return ['Ukraine','Poland','Italy','Germany','France','United Kingdom','United States','Other'].map(name=>({name,flag:''}));}
}
