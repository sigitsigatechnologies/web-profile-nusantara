"use client";

import Link from "next/link";
import { Terminal } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-24 px-6 border-t border-white/5 bg-black/20 relative z-10">
            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-center">
                <div className="space-y-4 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-3">
                        <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-accent">
                            <Terminal className="w-5 h-5" />
                        </div>
                        <h2 className="text-xl font-black tracking-tighter text-white">NUSANTARA<span className="text-accent">.</span>DIGITAL</h2>
                    </div>
                    <p className="text-slate-500 font-medium max-w-xs text-sm">Building the intelligent infrastructure of tomorrow, today.</p>
                </div>

                <div className="flex justify-center gap-10 font-bold text-[10px] tracking-[0.2em] uppercase text-slate-500">
                    <Link href="/about" className="hover:text-accent transition-colors">About</Link>
                    <Link href="/portfolio" className="hover:text-accent transition-colors">Services & Log</Link>
                    <Link href="/contact" className="hover:text-accent transition-colors">Mail</Link>
                </div>

                <div className="text-center md:text-right">
                    <div className="text-slate-600 text-[10px] font-black tracking-[0.3em] uppercase">
                        © 2024 Design by Nusantara
                    </div>
                </div>
            </div>
        </footer>
    );
}
