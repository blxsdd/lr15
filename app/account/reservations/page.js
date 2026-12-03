import Link from 'next/link';
import {requireGuest} from '../../_lib/auth';
import {getBookings,getCabin} from '../../_lib/data-service';
import ReservationCard from '../../_components/ReservationCard';
export const metadata={title:'Reservations'};
export default async function Page({searchParams}){const guest=await requireGuest('/account/reservations'),q=await searchParams;const bookings=await getBookings(guest.id);const entries=await Promise.all(bookings.map(async booking=>({booking,cabin:await getCabin(booking.cabinId)})));return <><h1 className="text-3xl text-accent-400 mb-6">Your reservations</h1>{q.saved&&<p className="mb-5" role="status">Reservation saved.</p>}{!entries.length?<p>You have no reservations yet. Check out our <Link className="underline text-accent-400" href="/cabins">luxury cabins →</Link></p>:<div className="grid gap-4">{entries.map(({booking,cabin})=><ReservationCard key={booking.id} booking={booking} cabin={cabin}/>)}</div>}</>}
