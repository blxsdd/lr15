'use client';
import {useFormStatus} from 'react-dom';
import {TrashIcon} from '@heroicons/react/24/solid';
import {deleteBooking} from '../_lib/actions';
import SpinnerMini from './SpinnerMini';
function Button(){const {pending}=useFormStatus();return <button disabled={pending} className="flex gap-2 items-center text-red-300 underline py-2">{pending?<SpinnerMini/>:<TrashIcon className="w-4 h-4"/>}Delete</button>}
export default function DeleteReservation({bookingId}){return <form action={deleteBooking} onSubmit={e=>{if(!window.confirm('Delete this reservation?'))e.preventDefault()}}><input type="hidden" name="id" value={bookingId}/><Button/></form>}
