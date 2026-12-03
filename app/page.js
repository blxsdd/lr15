import Image from "next/image";
import Link from "next/link";
import bg from "../public/bg.png";
export const metadata = { title: "Home" };
export default function Page(){return <main className="relative flex flex-1 min-h-[75vh] items-start justify-center overflow-hidden">
 <Image src={bg} alt="Mountains and forests with a cabin" fill priority placeholder="blur" quality={90} sizes="100vw" className="object-cover object-center"/>
 <div className="absolute inset-0 bg-primary-950/20"/>
 <div className="relative z-10 text-center px-4 pt-20 sm:pt-28"><h1 className="text-5xl sm:text-7xl lg:text-8xl text-primary-50 mb-10 tracking-tight font-normal drop-shadow-lg">Welcome to paradise.</h1><Link href="/cabins" className="btn !px-8 !py-5 text-lg">Explore luxury cabins</Link></div>
 </main>}
