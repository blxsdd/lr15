import {Suspense} from 'react';
import Link from 'next/link';
import CabinsList from '../_components/CabinsList';
import Spinner from '../_components/Spinner';
import ServerUsers from '../_components/ServerUsers';
import {validDate} from '../_lib/data-service';
import {requireGuest} from '../_lib/auth';
export const metadata={title:'Cabins'};
export const dynamic='force-dynamic';
export default async function Page({searchParams}){await requireGuest('/cabins');const q=await searchParams;const guests=Number(q.guests)||0,start=typeof q.start==='string'?q.start:'',end=typeof q.end==='string'?q.end:'',valid=validDate(start)&&validDate(end)&&start<end;return <main className="w-full max-w-7xl mx-auto px-5 sm:px-8 py-12"><h1 className="text-4xl text-accent-400 mb-5">Our Luxury Cabins</h1><p className="text-lg text-primary-200 mb-8">Cozy mountain retreats in the Italian Dolomites. Enjoy a peaceful stay. Reserve today, pay on arrival (educational simulation).</p><form className="flex flex-wrap items-end gap-4 bg-primary-900 p-5 mb-8" method="get"><label>Guests<select name="guests" className="field" defaultValue={guests}>{[0,1,2,3,4,5,6,7,8].map(n=><option key={n} value={n}>{n||'All'}</option>)}</select></label><label>Check-in<input type="date" name="start" className="field" defaultValue={start}/></label><label>Check-out<input type="date" name="end" className="field" defaultValue={end}/></label><button className="btn">Filter</button><Link href="/cabins" className="underline py-3">Clear</Link></form>{(start||end)&&!valid&&<p className="text-accent-300 mb-4">Enter both dates in the correct order.</p>}<Suspense key={`${guests}-${start}-${end}`} fallback={<div className="text-center"><Spinner/><p>Loading cabin data...</p></div>}><CabinsList guests={guests} start={start} end={end} valid={valid}/></Suspense><Suspense fallback={<Spinner/>}><ServerUsers/></Suspense></main>}
