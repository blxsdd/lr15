import Link from "next/link";
import {requireGuest} from "../_lib/auth";
export const metadata={title:"Guest area"};
export default async function Page(){const guest=await requireGuest();return <><h1 className="text-3xl text-accent-400 mb-5">Welcome, {guest.name}</h1><p className="mb-5">Manage your demo reservations and guest profile.</p><Link className="btn" href="/cabins">Explore cabins</Link></>}
