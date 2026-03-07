"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, ArrowUpRight, Sparkles, Github, Linkedin, Instagram, Globe } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, FormEvent } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        
        // Create mailto link with form data
        const mailtoLink = `mailto:sigit.fatuhrahman@gmail.com?subject=${encodeURIComponent(formData.subject || "New Contact Form Submission")}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
        
        // Open email client
        window.location.href = mailtoLink;
    };

    const contactInfo = [
        { icon: <Mail className="w-6 h-6" />, label: "Email Us", value: "sigit.fatuhrahman@gmail.com", href: "mailto:sigit.fatuhrahman@gmail.com" },
        { icon: <Phone className="w-6 h-6" />, label: "Call Us", value: "+62 815-1902-5792", href: "tel:+6281519025792" },
        { icon: <MapPin className="w-6 h-6" />, label: "Visit Us", value: "Kab. Tangerang, Indonesia", href: "#" },
    ];

    const socialLinks = [
        { icon: <Linkedin className="w-6 h-6" />, label: "LinkedIn", href: "https://www.linkedin.com/in/sigit-galih-fatuhrahman-b92180137/" },
        { icon: <Github className="w-6 h-6" />, label: "GitHub", href: "#" },
        { icon: <Instagram className="w-6 h-6" />, label: "Instagram", href: "#" },
        { icon: <Globe className="w-6 h-6" />, label: "Website", href: "#" },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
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

            <div className="max-w-7xl mx-auto px-6 space-y-24 relative z-10">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center space-y-8"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10">
                        <Sparkles className="w-5 h-5 text-accent animate-pulse" />
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Get In Touch</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.9]">
                        Let's <span className="italic text-accent">Connect.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
                        Have a project in mind? Let's discuss how we can help bring your vision to life with cutting-edge technology.
                    </p>
                </motion.div>

                {/* Main Content */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="grid lg:grid-cols-12 gap-8"
                >
                    {/* Left Side - Contact Info */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="lg:col-span-4 space-y-6"
                    >
                        {/* Contact Cards */}
                        {contactInfo.map((info, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                className="group"
                            >
                                <a href={info.href} className="bento-card p-6 flex items-center gap-5 hover:border-accent/30 transition-all duration-500 block">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <div className="relative p-4 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl text-accent group-hover:scale-110 transition-transform duration-500">
                                            {info.icon}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-[10px] font-black uppercase tracking-[0.3em] mb-1 text-slate-500">{info.label}</div>
                                        <div className="text-base font-bold text-white tracking-tight group-hover:text-accent transition-colors">{info.value}</div>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-slate-600 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                                </a>
                            </motion.div>
                        ))}

                        {/* Social Links */}
                        <motion.div variants={itemVariants} className="pt-6">
                            <div className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 mb-4 ml-1">Follow Us</div>
                            <div className="flex gap-3">
                                {socialLinks.map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all duration-300"
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </motion.div>

                        {/* Decorative Illustration */}
                        <motion.div
                            variants={itemVariants}
                            className="relative h-[200px] rounded-3xl overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
                            <div className="absolute inset-0 bg-[url('/images/contact_isometric.svg')] bg-contain bg-no-repeat bg-center opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                            <div className="absolute bottom-4 right-4">
                                <Sparkles className="w-6 h-6 text-accent/50 animate-pulse" />
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Side - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="lg:col-span-8 bento-card p-8 md:p-10 relative overflow-hidden group"
                    >
                        {/* Background Glows */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />
                        
                        {/* Decorative Lines */}
                        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                            {/* Name & Email Row */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Your Name</label>
                                    <div className="relative group">
                                        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-accent rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                                        <input 
                                            type="text" 
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            required
                                            className="relative w-full p-5 rounded-2xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-accent/50 focus:shadow-[0_0_20px_rgba(99,102,241,0.2)] transition-all outline-none font-bold placeholder:text-slate-600 text-white"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Email Address</label>
                                    <div className="relative group">
                                        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-accent rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                                        <input 
                                            type="email" 
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            required
                                            className="relative w-full p-5 rounded-2xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-accent/50 focus:shadow-[0_0_20px_rgba(99,102,241,0.2)] transition-all outline-none font-bold placeholder:text-slate-600 text-white"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Subject Select */}
                            <div className="space-y-3">
                                <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Subject</label>
                                <div className="relative group">
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-accent rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                                    <div className="relative">
                                        <select 
                                            value={formData.subject}
                                            onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                            className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-accent/50 focus:shadow-[0_0_20px_rgba(99,102,241,0.2)] transition-all outline-none font-bold appearance-none text-white cursor-pointer select-none"
                                        >
                                            <option value="" className="bg-slate-900">Select a subject...</option>
                                            <option value="General Inquiry" className="bg-slate-900">General Inquiry</option>
                                            <option value="Project Proposal" className="bg-slate-900">Project Proposal</option>
                                            <option value="Product Feedback" className="bg-slate-900">Product Feedback</option>
                                            <option value="Partnership Opportunity" className="bg-slate-900">Partnership Opportunity</option>
                                            <option value="Career Opportunity" className="bg-slate-900">Career Opportunity</option>
                                        </select>
                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 group-focus-within:text-accent transition-colors">
                                            <ArrowUpRight className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Message */}
                            <div className="space-y-3">
                                <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Your Message</label>
                                <div className="relative group">
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-accent rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                                    <textarea 
                                        rows={5} 
                                        placeholder="Tell us about your project, goals, or any questions you have..."
                                        value={formData.message}
                                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                                        required
                                        className="relative w-full p-5 rounded-2xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-accent/50 focus:shadow-[0_0_20px_rgba(99,102,241,0.2)] transition-all outline-none font-bold resize-none placeholder:text-slate-600 text-white"
                                    ></textarea>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                                <div className="text-sm text-slate-500 font-medium">
                                    <span className="text-accent">*</span> We'll respond within 24 hours
                                </div>
                                <button 
                                    type="submit" 
                                    className="group relative px-10 py-5 rounded-2xl bg-gradient-to-r from-primary to-accent text-white font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]"
                                >
                                    <span className="relative z-10 flex items-center gap-3">
                                        Send Message <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>

                {/* Map / Location Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="bento-card p-8 md:p-12 relative overflow-hidden">
                        {/* Background Effects */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
                        
                        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                            <div className="space-y-6">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4">
                                        <MapPin className="w-4 h-4 text-accent" />
                                        <span className="text-xs font-bold text-accent uppercase tracking-wider">Location</span>
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-black text-white">Visit Our Office</h3>
                                </div>
                                <p className="text-slate-400 font-medium leading-relaxed">
                                    We're located in Tangerang, Indonesia. While most of our collaboration happens remotely, we'd love to meet you in person for important discussions.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-slate-400">Remote First</span>
                                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-slate-400">Global Support</span>
                                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-slate-400">Flexible Hours</span>
                                </div>
                            </div>
                            <div className="relative h-[250px] rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center space-y-3">
                                        <MapPin className="w-12 h-12 text-accent mx-auto animate-bounce" />
                                        <p className="text-white font-bold">Kab. Tangerang, Indonesia</p>
                                        <p className="text-slate-500 text-sm">Interactive map coming soon</p>
                                    </div>
                                </div>
                                {/* Grid pattern overlay */}
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
