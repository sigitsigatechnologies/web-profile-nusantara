"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, Mail, Target, Zap, Shield } from "lucide-react";

export default function AboutPage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <div className="relative z-10 w-full overflow-x-hidden pt-32 pb-20">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="bg-blob bg-indigo-500/10 top-0 left-0" />
                <div className="bg-blob bg-cyan-500/5 bottom-0 right-0" style={{ animationDelay: "2s" }} />
            </div>

            <div className="max-w-7xl mx-auto px-6 space-y-32 relative z-10">
                {/* Hero / About Company */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="grid lg:grid-cols-2 gap-12 items-center"
                >
                    <motion.div variants={itemVariants} className="space-y-8">
                        <div className="text-accent font-black text-xs tracking-[0.3em] uppercase flex items-center gap-3">
                            <Zap className="w-4 h-4" /> Who We Are
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.9]">
                            About <br /><span className="italic text-accent">Nusantara.</span>
                        </h1>
                        <p className="text-xl text-slate-400 font-medium leading-relaxed">
                            Nusantara Digital adalah partner teknologi Anda dalam membangun masa depan digital yang cerdas, efisien, dan berskala enterprise.
                        </p>
                        <div className="flex items-center gap-6 p-6 bento-card border-white/5 bg-white/5">
                            <div className="w-1.5 h-12 bg-primary rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
                            <p className="font-bold text-slate-300">Focused on Precision, Speed, and Human-Centric Design.</p>
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="relative h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent mix-blend-overlay z-10" />
                        <Image src="/images/about_isometric.svg" alt="Innovation Illustration" fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                        <div className="absolute bottom-8 left-8 p-6 glass-nav rounded-2xl z-20 border border-white/10">
                            <div className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-3">
                                <Target className="w-5 h-5 text-accent" /> Est. 2024
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Founder Profile Section */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="space-y-16"
                >
                    <div className="text-center space-y-4">
                        <div className="text-xs font-black text-accent uppercase tracking-[0.3em]">The Architect</div>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">Meet The Founder.</h2>
                    </div>

                    <div className="bento-card p-8 md:p-12 border-white/10 bg-gradient-to-br from-white/5 to-transparent relative overflow-hidden group">
                        {/* Glow effect */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-indigo-500/20 transition-colors duration-700" />

                        <div className="flex flex-col md:flex-row gap-12 relative z-10">
                            {/* Avatar/Photo Side */}
                            <motion.div variants={itemVariants} className="flex-shrink-0 flex flex-col items-center space-y-6">
                            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white/10 relative group-hover:border-accent/50 transition-colors duration-500">
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050918] via-transparent to-transparent z-10" />
                                {/* Placeholder avatar, using a sleek tech icon if image isn't available */}
                                <div className="w-full h-full bg-[#0a0f25] flex items-center justify-center">
                                    <Shield className="w-20 h-20 text-indigo-400 opacity-50" />
                                </div>
                            </div>
                                <div className="flex gap-4">
                                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 transition-all">
                                        <Github className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 transition-all">
                                        <Linkedin className="w-5 h-5" />
                                    </a>
                                    <a href="mailto:sigit.fatuhrahman@gmail.com" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 transition-all">
                                        <Mail className="w-5 h-5" />
                                    </a>
                                </div>
                            </motion.div>

                            {/* Bio Side */}
                            <motion.div variants={itemVariants} className="flex-1 space-y-6">
                                <div>
                                    <h3 className="text-3xl font-black text-white">Sigit Faturahman</h3>
                                    <p className="text-accent font-bold tracking-widest text-sm uppercase mt-1">Lead Software Engineer & Founder</p>
                                </div>
                                <div className="space-y-4 text-slate-400 font-medium leading-relaxed">
                                    <p>
                                        Dengan pengalaman bertahun-tahun merancang arsitektur sistem skala besar, Sigit memadukan keahlian mendalam di <strong>Fullstack Development</strong> dan <strong>Cloud Infrastructure</strong> untuk membangun solusi digital yang tangguh.
                                    </p>
                                    <p>
                                        Fokus utamanya adalah menciptakan aplikasi web dan mobile yang tidak hanya estetis, tetapi juga memiliki performa tinggi, aman, dan mudah dikembangkan untuk ekosistem bisnis modern.
                                    </p>
                                </div>

                                <div className="pt-6 border-t border-white/5">
                                    <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Core Expertise</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {["Java", "Spring Boot", "REST API", "Microservices", "Kotlin", "PHP", "JavaScript", "Angular", "React Native", "Android Development", "PostgreSQL", "MongoDB", "Oracle", "MySQL", "Kafka", "Redis Cache", "RabbitMQ", "GPG Encryption", "SFTP Integration", "SSO", "LDAP", "Keycloak", "CI/CD", "Docker", "Kubernetes", "GCP", "Dynatrace", "Grafana", "Kibana", "ELK"].map(skill => (
                                            <span key={skill} className="px-3 py-1.5 rounded-md text-[10px] font-medium text-slate-500 bg-white/[0.02] border border-white/[0.06]">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Work Experience - Bank Saqu */}
                                <div className="pt-6 border-t border-white/5 space-y-6">
                                    <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Work Experience</h4>
                                    
                                    {/* Bank Saqu */}
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h5 className="text-lg font-black text-white">Java Software Engineer</h5>
                                                <p className="text-accent font-bold text-sm">Bank Saqu</p>
                                            </div>
                                            <span className="text-xs font-bold text-slate-500">Agustus 2024 - Sekarang</span>
                                        </div>
                                        <p className="text-sm text-slate-400 font-medium leading-relaxed">
                                            Designed and developed middleware APIs for CMS Tax Payment Integration with Indonesia's Ministry of Finance. Built virtual account services and end-to-end integration for payment transactions. Developed bulk transfer services with GPG file encryption and SFTP integration for RTOL, SKN, RTGS, BI-FAST transfers.
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {["Java", "Spring Boot", "REST API", "Microservices", "PostgreSQL", "MongoDB", "Kafka", "Redis Cache", "GPG", "BouncyCastle", "SFTP", "GitLab CI/CD", "Docker", "GKE"].map(skill => (
                                                <span key={skill} className="px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-xs font-bold text-accent">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
