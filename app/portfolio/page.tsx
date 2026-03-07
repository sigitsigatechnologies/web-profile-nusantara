"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ShoppingCart, Warehouse, Globe, LayoutDashboard, Cpu, Package, Smartphone, Monitor, Settings, CheckCircle2 } from "lucide-react";

export default function PortfolioPage() {
    const projects = [
        {
            title: "POS System",
            cat: "Point of Sale",
            desc: "Sistem kasir modern berbasis cloud untuk retail & restoran. Manajemen transaksi real-time, laporan penjualan otomatis.",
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
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
    };

    return (
        <div className="pt-48 pb-32 px-6 max-w-7xl mx-auto space-y-20 relative z-10">
            {/* Background blobs */}
            <div className="bg-blob bg-violet-500/10 -top-24 -left-24" />
            <div className="bg-blob bg-cyan-500/5 bottom-0 -right-24" style={{ animationDelay: "2s" }} />

            <div className="text-center space-y-8">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-6xl md:text-7xl font-black tracking-tighter text-gradient-soft px-4"
                >
                    Services & <span className="italic text-accent">Portfolio.</span>
                </motion.h1>
                <p className="text-2xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
                    Sistem cerdas dan arsip solusi digital yang telah kami bangun dengan presisi dan teknologi terkini.
                </p>
            </div>

            {/* Services Section */}
            <div className="grid md:grid-cols-2 gap-8 mb-32">
                {services.map((service, i) => (
                    <motion.div
                        key={`service-${i}`}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: i * 0.1 }}
                        className={`bento-card p-10 flex flex-col gap-8 group transition-all relative overflow-hidden ${service.border}`}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-50 pointer-events-none`} />
                        <div className="relative z-10">
                            <div className="flex justify-between items-center mb-8">
                                <div className={`p-5 rounded-2xl ${service.iconBg} group-hover:scale-110 transition-transform`}>
                                    {service.icon}
                                </div>
                                <span className="text-5xl font-black text-white/5 group-hover:text-white/10 transition-colors">0{i + 1}</span>
                            </div>
                            <div className="space-y-4 mb-8">
                                <h3 className="text-3xl font-black tracking-tighter text-white">{service.title}</h3>
                                <p className="text-lg text-slate-400 font-medium leading-relaxed">{service.description}</p>
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-white/5">
                                {service.items.map((item, j) => (
                                    <li key={j} className="flex items-center gap-3 font-bold text-[10px] text-slate-300 uppercase tracking-widest">
                                        <CheckCircle2 className="w-4 h-4 text-accent/70" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="text-center space-y-4 mb-12">
                <div className="text-xs font-black text-accent uppercase tracking-[0.3em]">Project Log</div>
                <h2 className="text-4xl font-black tracking-tighter text-white">Featured Works</h2>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                {projects.map((project, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        className={`bento-card p-10 flex flex-col gap-8 group cursor-pointer transition-all ${project.border} ${project.size === 'lg' ? 'md:col-span-2 lg:col-span-2' : ''} relative overflow-hidden`}
                    >
                        {/* Gradient bg */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-50 pointer-events-none`} />

                        <div className="relative z-10 flex flex-col gap-6 h-full">
                            {/* Icon & Category */}
                            <div className="flex items-center justify-between">
                                <div className={`p-4 rounded-2xl ${project.iconBg} transition-all group-hover:scale-110`}>
                                    {project.icon}
                                </div>
                                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 group-hover:rotate-45 transition-all duration-500">
                                    <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
                                </div>
                            </div>

                            {/* Text */}
                            <div className="flex-1 space-y-3">
                                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">{project.cat}</div>
                                <h3 className="text-3xl font-black tracking-tighter text-white leading-tight">{project.title}</h3>
                                <p className="text-slate-400 font-medium leading-relaxed text-sm">{project.desc}</p>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="px-4 py-1 rounded-full border border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest bg-white/5">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
