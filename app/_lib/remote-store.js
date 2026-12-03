import 'server-only';
import { getSupabase } from './supabase';
function check(result, label){if(result.error){console.error(label,result.error.code,result.error.message);throw new Error(label);}return result.data;}
function mapGuest(g){return g?{id:String(g.id),name:g.fullName,email:g.email,nationality:g.nationality??'',nationalID:g.nationalID??'',countryFlag:g.countryFlag??''}:null;}
export async function remoteGuestByEmail(email){return check(await getSupabase().from('guests').select('id,fullName,email,passwordHash').eq('email',email).maybeSingle(),'Guest lookup failed.');}
export async function remoteRegister({name,email,passwordHash}){const r=await getSupabase().from('guests').insert({fullName:name,email,passwordHash}).select('id').single();if(r.error?.code==='23505')return null;return check(r,'Registration failed.');}
export async function remoteSession(hash,guestId,expires){check(await getSupabase().from('guest_sessions').insert({hash,guestId,expires:new Date(expires).toISOString()}),'Session could not be saved.');}
export async function remoteGuestBySession(hash){const db=getSupabase();const session=check(await db.from('guest_sessions').select('guestId').eq('hash',hash).gt('expires',new Date().toISOString()).maybeSingle(),'Session lookup failed.');if(!session)return null;return mapGuest(check(await db.from('guests').select('id,fullName,email,nationality,nationalID,countryFlag').eq('id',session.guestId).maybeSingle(),'Profile could not be loaded.'));}
export async function remoteSignOut(hash){check(await getSupabase().from('guest_sessions').delete().eq('hash',hash),'Sign out failed.');}
export async function remoteUpdateProfile(id,fields){check(await getSupabase().from('guests').update({fullName:fields.name,nationality:fields.nationality,nationalID:fields.nationalID,countryFlag:fields.countryFlag}).eq('id',id),'Profile could not be updated.');}
export async function remoteSaveBooking({id,guestId,cabin,startDate,endDate,numGuests,numNights,observations,today}){
 const db=getSupabase(); if(id&&!/^\d+$/.test(id))return 'Reservation cannot be edited.';
 const cabinPrice=numNights*(cabin.regularPrice-cabin.discount);
 const values={cabinID:cabin.id,guestsID:guestId,startDate,endDate,numGuests,numNights,observation:observations,cabinPrice,extrasPrice:0,totalPrice:cabinPrice,status:'unconfirmed',hasBreakfast:false,isPaid:false};
 const r=id?await db.from('bookings').update(values).eq('id',id).eq('guestsID',guestId).eq('cabinID',cabin.id).gte('startDate',today).select('id').maybeSingle():await db.from('bookings').insert(values).select('id').single();
 if(r.error?.code==='23P01')return 'Those dates are already booked.';
 if(!check(r,'Reservation could not be saved.'))return 'Reservation cannot be edited.';
 return null;
}
export async function remoteDeleteBooking(id,guestId,today){if(!/^\d+$/.test(id))return;check(await getSupabase().from('bookings').delete().eq('id',id).eq('guestsID',guestId).gte('startDate',today),'Reservation could not be deleted.');}
