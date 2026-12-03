import Link from "next/link";
import Image from "next/image";
export default function Logo() { return <Link href="/" className="flex items-center gap-3 shrink-0"><Image src="/logo.png" width={60} height={60} alt="The Wild Oasis logo"/><span className="text-xl font-semibold">The Wild Oasis</span></Link>; }
