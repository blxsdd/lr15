'use client';
import {useFormStatus} from 'react-dom';
import {ArrowRightOnRectangleIcon} from '@heroicons/react/24/solid';
import {signOut} from '../_lib/actions';
import SpinnerMini from './SpinnerMini';
function Button(){const {pending}=useFormStatus();return <button disabled={pending} className="flex gap-4 px-4 py-3 items-center w-full hover:bg-primary-900">{pending?<SpinnerMini/>:<ArrowRightOnRectangleIcon className="h-5 w-5"/>} Sign out</button>}
export default function SignOutButton(){return <form action={signOut}><Button/></form>}
