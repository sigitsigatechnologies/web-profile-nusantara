"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Terminal } from "lucide-react";

const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services & Portfolio", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // On homepage with white hero, use dark text when not scrolled
    const isHome = pathname === "/";
    const useDarkText = isHome && !scrolled;

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    return (
        <>
            <nav className={`fixed top-0 w-full z-[100] transition-colors duration-300 ${scrolled || isOpen ? "bg-slate-950/95 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20" : "bg-transparent"} py-4`}>
                <div className={`max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center`}>
                    <Link href="/" className="text-2xl md:text-3xl font-black flex items-center gap-3 group" onClick={() => setIsOpen(false)}>
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:scale-105 transition-transform">
                            <Terminal className="w-6 h-6" />
                        </div>
                        <span className={`tracking-tighter transition-colors duration-300 ${useDarkText && !isOpen ? 'text-slate-900' : 'text-white'}`}>NUSANTARA<span className={useDarkText && !isOpen ? 'text-blue-600' : 'text-accent'}>.</span></span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className={`hidden md:flex gap-10 font-bold text-xs tracking-widest uppercase transition-colors duration-300 ${useDarkText && !isOpen ? 'text-slate-500' : 'text-slate-400'}`}>
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`relative group ${useDarkText && !isOpen ? `hover:text-slate-900 ${pathname === item.path ? 'text-slate-900' : ''}` : `hover:text-white ${pathname === item.path ? 'text-white' : ''}`}`}
                            >
                                {item.name}
                                {pathname === item.path && (
                                    <span className={`absolute -bottom-1 left-0 w-full h-0.5 ${useDarkText && !isOpen ? 'bg-blue-600' : 'bg-accent'}`} />
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/contact"
                            className={`hidden md:block text-xs tracking-widest uppercase px-8 py-3.5 rounded-xl font-bold transition-all ${useDarkText && !isOpen ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20' : 'btn-soft'}`}
                        >
                            Initialize
                        </Link>

                        {/* Mobile Menu Toggle (Only visible when menu is CLOSED) */}
                        {!isOpen && (
                            <button
                                className={`md:hidden p-2 focus:outline-none transition-colors duration-300 ${useDarkText ? 'text-slate-900' : 'text-white'}`}
                                onClick={() => setIsOpen(true)}
                                aria-label="Open menu"
                            >
                                <Menu className="w-7 h-7" />
                            </button>
                        )}
                    </div>
                </div>
            </nav>

            {/* Mobile Nav Fullscreen Overlay (Static, No Animation) */}
            {isOpen && (
                <div className="fixed inset-0 z-[150] bg-slate-950 flex flex-col pt-24 pb-8 px-6 overflow-y-auto w-full h-full">
                    {/* Independent Close Button */}
                    <button
                        className="absolute top-4 right-6 p-2 z-[160] text-white focus:outline-none"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close menu"
                    >
                        <X className="w-7 h-7" />
                    </button>

                    <div className="absolute top-0 right-0 p-32 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
                    <div className="flex flex-col gap-8 items-center relative z-10 my-auto">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                onClick={() => setIsOpen(false)}
                                className={`text-3xl font-black tracking-tighter ${pathname === item.path ? 'text-accent' : 'text-slate-400 hover:text-white'}`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                    <div className="pt-10 w-full">
                        <Link
                            href="/contact"
                            onClick={() => setIsOpen(false)}
                            className="btn-soft w-full text-center py-4 text-lg font-bold rounded-xl block relative z-10"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}
