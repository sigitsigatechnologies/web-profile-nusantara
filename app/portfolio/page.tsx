"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShoppingCart, Warehouse, Globe, LayoutDashboard, Cpu, Package, Smartphone, Monitor, Settings, CheckCircle2, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function PortfolioPage() {
    const [selectedProject, setSelectedProject] = useState<any>(null);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; }
    }, [selectedProject]);

    const projects = [
        {
            title: "POS System",
            cat: "Point of Sale",
            desc: "Sistem kasir modern berbasis cloud untuk retail & restoran. Manajemen transaksi real-time, laporan penjualan otomatis.",
            fullDesc: "Sistem kasir (Point of Sale) cerdas yang dirancang khusus untuk memenuhi kebutuhan bisnis retail dan restoran modern. Dilengkapi dengan fitur manajemen inventori real-time terintegrasi, analitik penjualan mendalam, serta dukungan multi-cabang. Sistem ini memastikan operasional harian berjalan lebih cepat, efisien, dan minim kesalahan.",
            features: ["Manajemen Transaksi Real-time", "Laporan Penjualan Otomatis & Analitik", "Manajemen Inventori & Stok", "Sistem Kasbon & Diskon Multi-level"],
            tags: ["Next.js", "PostgreSQL", "Tailwind"],
            icon: <ShoppingCart className="w-8 h-8" />,
            accent: "from-emerald-500/20 to-teal-500/5",
            border: "hover:border-emerald-500/40",
            iconBg: "bg-emerald-500/10 text-emerald-400",
            size: "lg"
        },
        {
            title: "Warehouse System",
            cat: "Manajemen Gudang",
            desc: "Sistem manajemen gudang terintegrasi. Tracking stok real-time, purchase order, dan laporan inventori otomatis.",
            fullDesc: "Solusi enterprise untuk manajemen pergudangan (WMS) yang memberikan visibilitas penuh terhadap pergerakan barang. Mulai dari proses penerimaan (inbound), penyimpanan, hingga pengiriman (outbound). Dioptimalkan untuk meminimalkan loss, mempercepat proses picking/packing, dan menjaga akurasi data stok hingga 99.9%.",
            features: ["Tracking Stok Multi-Gudang", "Barcode & QR Code Scanning", "Otomasi Purchase Order", "Sistem Kadaluarsa (FEFO/FIFO)"],
            tags: ["Node.js", "Docker", "Redis"],
            icon: <Warehouse className="w-8 h-8" />,
            accent: "from-orange-500/20 to-amber-500/5",
            border: "hover:border-orange-500/40",
            iconBg: "bg-orange-500/10 text-orange-400",
            size: "sm"
        },
        {
            title: "E-Commerce Platform",
            cat: "Toko Online",
            desc: "Platform belanja online dengan fitur lengkap — manajemen produk, keranjang, payment gateway, dan dashboard seller.",
            fullDesc: "Membangun ekosistem e-commerce berskala besar yang siap menangani ribuan transaksi per detik. Dilengkapi dengan arsitektur headless yang memisahkan frontend responsif dan backend yang tangguh, memastikan pengalaman berbelanja (UI/UX) yang super mulus bagi pengguna sambil mempertahankan keamanan pembayaran kelas bank.",
            features: ["Dashboard Seller & Admin Komprehensif", "Integrasi Payment Gateway Global", "Sistem Tracking Pengiriman", "Keranjang & Manajemen Wishlist"],
            tags: ["Next.js 15", "Stripe", "AWS"],
            icon: <Package className="w-8 h-8" />,
            accent: "from-violet-500/20 to-purple-500/5",
            border: "hover:border-violet-500/40",
            iconBg: "bg-violet-500/10 text-violet-400",
            size: "sm"
        },
        {
            title: "Web Profile / Company",
            cat: "Profil Perusahaan",
            desc: "Website profil perusahaan yang modern, responsif, dan SEO-friendly. Terintegrasi dengan CMS untuk kemudahan pengelolaan konten.",
            fullDesc: "Wajah digital perusahaan Anda di internet. Kami merancang desain yang merepresentasikan identitas brand secara premium. Bukan sekadar website brosur, kami menyertakan micro-interactions elegan, optimasi SEO technical tingkat lanjut, dan Headless CMS yang memudahkan tim non-teknis untuk mengupdate konten kapan saja.",
            features: ["Desain UI/UX Premium & Custom", "Interaksi Animasi Dinamis (Framer Motion)", "SEO Optimized Architecture", "Integrasi Content Management System (CMS)"],
            tags: ["Next.js", "Framer Motion", "Tailwind"],
            icon: <Globe className="w-8 h-8" />,
            accent: "from-cyan-500/20 to-sky-500/5",
            border: "hover:border-cyan-500/40",
            iconBg: "bg-cyan-500/10 text-cyan-400",
            size: "lg"
        },
        {
            title: "Dashboard Analytics",
            cat: "Business Intelligence",
            desc: "Dashboard analitik bisnis dengan visualisasi data interaktif, laporan real-time, dan integrasi multi-platform data source.",
            fullDesc: "Platform Business Intelligence (BI) kustom yang mengubah kumpulan data mentah menjadi insights yang actionable. Mampu menarik data dari puluhan sumber berbeda (API, Database, CSV), membersihkannya, dan menampilkannya melalui visualisasi chart yang interaktif, cepat, dan mudah dipahami oleh eksekutif.",
            features: ["Visualisasi Data Interaktif & Real-time", "Report Generator Otomatis (PDF/Excel)", "Integrasi Multi-Source Database", "Manajemen Akses Role-based (RBAC)"],
            tags: ["React", "Python", "PostgreSQL"],
            icon: <LayoutDashboard className="w-8 h-8" />,
            accent: "from-blue-500/20 to-indigo-500/5",
            border: "hover:border-blue-500/40",
            iconBg: "bg-blue-500/10 text-blue-400",
            size: "sm"
        },
        {
            title: "AI Integration System",
            cat: "Kecerdasan Buatan",
            desc: "Implementasi AI/ML ke dalam sistem bisnis — chatbot, analisis sentimen, rekomendasi produk, dan otomasi proses cerdas.",
            fullDesc: "Injeksi teknologi kecerdasan buatan ke dalam workflow bisnis konvensional. Kami membangun model Machine Learning spesifik atau mengintegrasikan LLM (seperti GPT-4) untuk menciptakan Chatbot cerdas yang melayani pelanggan 24/7, sistem rekomendasi produk personal, hingga ekstraksi data otomatis dari dokumen fisik.",
            features: ["Custom LLM / Chatbot Training", "Sistem Rekomendasi Pintar (Recommendation Engine)", "Otomasi Proses Bisnis (RPA)", "Analisis Sentimen & Teks Otomatis"],
            tags: ["Python", "OpenAI", "PyTorch"],
            icon: <Cpu className="w-8 h-8" />,
            accent: "from-pink-500/20 to-rose-500/5",
            border: "hover:border-pink-500/40",
            iconBg: "bg-pink-500/10 text-pink-400",
            size: "sm"
        },
    ];

    const services = [
        {
            icon: <Globe className="w-10 h-10" />,
            title: "Web App Development",
            description: "High-performing web solutions for complex business needs.",
            items: ["Full-stack Apps", "E-commerce", "Admin Portals"],
            accent: "from-blue-500/20 to-indigo-500/5",
            border: "hover:border-blue-500/40",
            iconBg: "bg-blue-500/10 text-blue-400"
        },
        {
            icon: <Smartphone className="w-10 h-10" />,
            title: "Mobile Solutions",
            description: "Exceptional mobile experiences for iOS and Android.",
            items: ["Native Apps", "Hybrid Apps", "App Store Optimization"],
            accent: "from-pink-500/20 to-rose-500/5",
            border: "hover:border-pink-500/40",
            iconBg: "bg-pink-500/10 text-pink-400"
        },
        {
            icon: <Monitor className="w-10 h-10" />,
            title: "Specialized Software",
            description: "Tailored desktop and internal tools for operations.",
            items: ["POS Systems", "Inventory Tools", "Desktop Apps"],
            accent: "from-emerald-500/20 to-teal-500/5",
            border: "hover:border-emerald-500/40",
            iconBg: "bg-emerald-500/10 text-emerald-400"
        },
        {
            icon: <Settings className="w-10 h-10" />,
            title: "IT Consultancy",
            description: "Expert guidance for your digital transformation journey.",
            items: ["Architecture Design", "Cloud Strategy", "Security Audit"],
            accent: "from-purple-500/20 to-violet-500/5",
            border: "hover:border-purple-500/40",
            iconBg: "bg-purple-500/10 text-purple-400"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
    };

    const itemVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3 } }
    };

    return (
        <div className="pt-32 sm:pt-48 pb-16 sm:pb-32 px-4 sm:px-6 max-w-7xl mx-auto space-y-12 sm:space-y-20 relative z-10">
            {/* Background blobs */}
            <div className="bg-blob bg-violet-500/10 -top-24 -left-24" />
            <div className="bg-blob bg-cyan-500/5 bottom-0 -right-24" style={{ animationDelay: "2s" }} />

            <div className="text-center space-y-4 sm:space-y-8">
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter text-gradient-soft px-4"
                >
                    Services & <span className="italic text-accent">Portfolio.</span>
                </motion.h1>
                <p className="text-base sm:text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
                    Sistem cerdas dan arsip solusi digital yang telah kami bangun dengan presisi dan teknologi terkini.
                </p>
            </div>

            {/* Services Section */}
            <div className="grid md:grid-cols-2 gap-4 sm:gap-8 mb-16 sm:mb-32">
                {services.map((service, i) => (
                    <motion.div
                        key={`service-${i}`}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3 }}
                        className={`bento-card p-5 sm:p-10 flex flex-col gap-4 sm:gap-8 group transition-colors relative overflow-hidden ${service.border}`}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-50 pointer-events-none`} />
                        <div className="relative z-10">
                            <div className="flex justify-between items-center mb-4 sm:mb-8">
                                <div className={`p-4 sm:p-5 rounded-2xl ${service.iconBg} group-hover:bg-white/10 transition-colors`}>
                                    {service.icon}
                                </div>
                                <span className="text-4xl sm:text-5xl font-black text-white/5 group-hover:text-white/10 transition-colors">0{i + 1}</span>
                            </div>
                            <div className="space-y-2 sm:space-y-4 mb-4 sm:mb-8">
                                <h3 className="text-xl sm:text-3xl font-black tracking-tighter text-white">{service.title}</h3>
                                <p className="text-sm sm:text-lg text-slate-400 font-medium leading-relaxed">{service.description}</p>
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 pt-4 sm:pt-8 border-t border-white/5">
                                {service.items.map((item, j) => (
                                    <li key={j} className="flex items-center gap-2 sm:gap-3 font-bold text-[10px] text-slate-300 uppercase tracking-widest break-words leading-tight">
                                        <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-accent/70 flex-shrink-0" /> <span className="flex-1">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="text-center space-y-3 sm:space-y-4 mb-8 sm:mb-12">
                <div className="text-xs font-black text-accent uppercase tracking-[0.3em]">Project Log</div>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tighter text-white">Featured Works</h2>
            </div>

            {/* Projects Grid */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8"
            >
                {projects.map((project, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        onClick={() => setSelectedProject(project)}
                        className={`bento-card p-6 sm:p-10 flex flex-col gap-4 sm:gap-8 group cursor-pointer transition-all ${project.border} ${project.size === 'lg' ? 'md:col-span-2 lg:col-span-2' : ''} relative overflow-hidden active:scale-[0.98]`}
                    >
                        {/* Gradient bg */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-50 pointer-events-none`} />

                        <div className="relative z-10 flex flex-col gap-6 h-full">
                            {/* Icon & Category */}
                            <div className="flex items-center justify-between">
                                <div className={`p-4 rounded-2xl ${project.iconBg} transition-all group-hover:scale-110`}>
                                    {project.icon}
                                </div>
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 group-hover:rotate-45 transition-all duration-500 bg-white/5">
                                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-hover:text-white transition-colors" />
                                </div>
                            </div>

                            {/* Text */}
                            <div className="flex-1 space-y-3">
                                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">{project.cat}</div>
                                <h3 className="text-xl sm:text-3xl font-black tracking-tighter text-white leading-tight">{project.title}</h3>
                                <p className="text-slate-400 font-medium leading-relaxed text-sm line-clamp-3 sm:line-clamp-none">{project.desc}</p>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/5 text-[9px] sm:text-[10px] font-black text-slate-400 group-hover:text-slate-200 uppercase tracking-widest bg-white/5 transition-colors">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <>
                        {/* Backdrop overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[200] cursor-pointer"
                        />

                        {/* Modal container */}
                        <div className="fixed inset-0 flex items-center justify-center z-[210] p-4 sm:p-6 shadow-2xl pointer-events-none">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                                className={`w-full max-w-4xl max-h-[90vh] overflow-y-auto bento-card relative pointer-events-auto border-t border-white/10 shadow-black/50`}
                            >
                                {/* Modal Background styling */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${selectedProject.accent} opacity-30 pointer-events-none`} />
                                <div className="absolute top-0 right-0 p-32 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

                                {/* Close Button */}
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-all z-20 backdrop-blur-md"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                {/* Modal Content */}
                                <div className="p-6 sm:p-10 md:p-12 relative z-10 flex flex-col gap-8 sm:gap-10">
                                    {/* Header */}
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 border-b border-white/10 pb-8 sm:pb-10">
                                        <div className={`p-5 sm:p-6 rounded-3xl ${selectedProject.iconBg} shadow-xl flex-shrink-0 w-fit`}>
                                            {selectedProject.icon}
                                        </div>
                                        <div className="space-y-2">
                                            <div className="text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] text-accent">{selectedProject.cat}</div>
                                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight">{selectedProject.title}</h2>
                                        </div>
                                    </div>

                                    {/* Main Content Area */}
                                    <div className="grid md:grid-cols-5 gap-8 sm:gap-12">
                                        <div className="md:col-span-3 space-y-6">
                                            <h3 className="text-xl sm:text-2xl font-black tracking-tighter text-white">Project Overview</h3>
                                            <p className="text-slate-300 font-medium leading-relaxed text-sm sm:text-base">
                                                {selectedProject.fullDesc || selectedProject.desc}
                                            </p>

                                            <div className="pt-6">
                                                <h3 className="text-lg font-black tracking-tighter text-white mb-4">Core Features</h3>
                                                <ul className="space-y-3">
                                                    {(selectedProject.features || []).map((feature: string, idx: number) => (
                                                        <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base font-medium">
                                                            <CheckCircle2 className="w-5 h-5 text-accent/80 flex-shrink-0 mt-0.5" />
                                                            <span>{feature}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="md:col-span-2 space-y-8 bg-black/20 rounded-3xl p-6 sm:p-8 h-fit border border-white/5">
                                            <div className="space-y-4">
                                                <h4 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] text-slate-500">Tech Stack</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedProject.tags.map((tag: string) => (
                                                        <span key={tag} className="px-3 py-1.5 rounded-xl border border-white/10 text-[10px] sm:text-xs font-bold text-white bg-white/5">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <h4 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] text-slate-500">Category</h4>
                                                <div className="font-bold text-white text-sm sm:text-base">
                                                    {selectedProject.cat}
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => setSelectedProject(null)}
                                                className="btn-soft w-full text-center py-4 text-sm mt-4"
                                            >
                                                Close Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}

