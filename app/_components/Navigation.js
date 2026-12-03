import Link from "next/link";
export default function Navigation() { return <nav aria-label="Main navigation"><ul className="flex flex-wrap gap-4 sm:gap-9 items-center text-lg">{[["/","Home"],["/cabins","Cabins"],["/about","About"],["/account","Guest area"]].map(([href,label])=><li key={href}><Link className="hover:text-accent-400 transition-colors" href={href}>{label}</Link></li>)}</ul></nav>; }
