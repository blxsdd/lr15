import SideNavigation from '../_components/SideNavigation';
import {requireGuest} from '../_lib/auth';
export default async function Layout({children}){await requireGuest();return <main className="w-full max-w-7xl mx-auto px-5 sm:px-8 py-10 grid md:grid-cols-[16rem_1fr] gap-8 md:gap-12"><SideNavigation/><section className="min-w-0">{children}</section></main>}
