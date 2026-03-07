"use client";

import { motion, AnimatePresence } from "framer-motion";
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

    return (
        <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${scrolled ? "py-4" : "px-6 py-6 md:py-8"}`}>
            <div className={`max-w-7xl mx-auto flex justify-between items-center relative transition-all duration-300 ${scrolled ? "glass-nav rounded-2xl px-6 md:px-10 py-4 shadow-lg shadow-black/20" : "px-6 md:px-10 py-4 md:py-5"}`}>
                <Link href="/" className="text-2xl md:text-3xl font-black flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:scale-110 transition-transform">
                        <Terminal className="w-6 h-6" />
                    </div>
                    <span className={`tracking-tighter transition-colors duration-300 ${useDarkText ? 'text-slate-900' : 'text-white'}`}>NUSANTARA<span className={useDarkText ? 'text-blue-600' : 'text-accent'}>.</span></span>
                </Link>

                {/* Desktop Nav */}
                <div className={`hidden md:flex gap-10 font-bold text-xs tracking-widest uppercase transition-colors duration-300 ${useDarkText ? 'text-slate-500' : 'text-slate-400'}`}>
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`transition-all relative group ${useDarkText ? `hover:text-slate-900 ${pathname === item.path ? 'text-slate-900' : ''}` : `hover:text-white ${pathname === item.path ? 'text-white' : ''}`}`}
                        >
                            {item.name}
                            {pathname === item.path && (
                                <motion.span
                                    layoutId="underline"
                                    className={`absolute -bottom-1 left-0 w-full h-0.5 ${useDarkText ? 'bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-accent shadow-[0_0_10px_rgba(34,211,238,0.5)]'}`}
                                />
                            )}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <Link
                        href="/contact"
                        className={`hidden md:block text-xs tracking-widest uppercase px-8 py-3.5 rounded-xl font-bold transition-all ${useDarkText ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20' : 'btn-soft'}`}
                    >
                        Initialize
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`md:hidden p-2 focus:outline-none transition-colors duration-300 ${useDarkText ? 'text-slate-900' : 'text-white'}`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>

                {/* Mobile Nav Overlay */}
                <AnimatePresence>
                    {isOpen && (
                        <>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden z-[150]"
                                onClick={() => setIsOpen(false)}
                            />
                            {/* Menu Panel */}
                            <motion.div
                                initial={{ opacity: 0, y: -30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -30 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="fixed top-6 left-6 right-6 bg-slate-900/98 backdrop-blur-2xl rounded-[2rem] border border-white/10 shadow-2xl p-10 flex flex-col gap-8 md:hidden z-[200] overflow-hidden"
                            >
                                {/* Close button */}
                                <button
                                    className="absolute top-6 right-6 p-2 text-white focus:outline-none"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <X className="w-7 h-7" />
                                </button>

                                <div className="absolute top-0 right-0 p-20 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
                                <div className="flex flex-col gap-6 items-center relative z-10 pt-8">
                                    {navItems.map((item) => (
                                        <Link
                                            key={item.path}
                                            href={item.path}
                                            className={`text-2xl font-black tracking-tighter ${pathname === item.path ? 'text-accent' : 'text-slate-400 hover:text-white'}`}
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                                <Link
                                    href="/contact"
                                    className="btn-soft w-full text-center py-5 text-lg relative z-10"
                                >
                                    Get Started
                                </Link>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
}
