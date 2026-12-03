import Logo from "./Logo";
import Navigation from "./Navigation";
export default function Header(){return <header className="border-b border-primary-800 px-5 sm:px-8 py-4 relative z-10 bg-primary-950"><div className="flex flex-wrap gap-4 justify-between items-center max-w-7xl mx-auto"><Logo/><Navigation/></div></header>}
