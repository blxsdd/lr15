import {notFound} from "next/navigation";
import {requireGuest} from "../../../_lib/auth";
import {getBookings,getCabin,today,getSettings} from "../../../_lib/data-service";
import ReservationForm from "../../../_components/ReservationForm";
export const metadata={title:"Edit reservation"};
export default async function Page({searchParams}){const guest=await requireGuest("/account/reservations"),q=await searchParams;const booking=(await getBookings(guest.id)).find(b=>b.id===q.id&&b.startDate>=today());if(!booking)notFound();const cabin=await getCabin(booking.cabinId);if(!cabin)notFound();return <><h1 className="text-3xl text-accent-400 mb-6">Edit reservation · Cabin {cabin.name}</h1><ReservationForm booking={booking} cabin={cabin} today={today()} settings={await getSettings()} error={typeof q.error==="string"?q.error:null}/></>}
