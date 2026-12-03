import "./_styles/globals.css";
import { Josefin_Sans } from "next/font/google";
import Header from "./_components/Header";
const josefin = Josefin_Sans({ subsets: ["latin"], display: "swap" });
export const metadata = { title: { default: "Wild Oasis", template: "%s | Wild Oasis" }, description: "A peaceful mountain retreat — educational Next.js project." };
export default function RootLayout({ children }) {
 return <html lang="en"><body className={`${josefin.className} bg-primary-950 text-primary-100 min-h-screen flex flex-col`}>
 <Header />
 <div className="flex-1 flex flex-col">{children}</div>
 <footer className="text-center text-primary-400 text-sm px-4 py-4 border-t border-primary-800">The Wild Oasis · Educational demo · No real bookings or payments</footer>
 </body></html>;
}
