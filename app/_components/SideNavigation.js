'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {CalendarDaysIcon,HomeIcon,UserIcon} from '@heroicons/react/24/solid';
import SignOutButton from './SignOutButton';
const links=[{name:'Home',href:'/account',Icon:HomeIcon},{name:'Reservations',href:'/account/reservations',Icon:CalendarDaysIcon},{name:'Guest profile',href:'/account/profile',Icon:UserIcon}];
export default function SideNavigation(){const path=usePathname();return <nav aria-label="Guest area" className="md:border-r border-primary-800 md:pr-5"><ul className="flex flex-col gap-2 text-lg">{links.map(({name,href,Icon})=>{const active=path===href||(href!=='/account'&&path.startsWith(href+'/'));return <li key={href}><Link href={href} aria-current={active?'page':undefined} className={`flex items-center gap-4 px-4 py-3 hover:bg-primary-900 ${active?'bg-primary-900 text-accent-400':'text-primary-200'}`}><Icon className="h-5 w-5"/>{name}</Link></li>})}<li className="mt-3"><SignOutButton/></li></ul></nav>}
