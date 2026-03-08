"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight, Zap, Trophy, Heart, Code2, Cpu, Rocket,
  ShieldCheck, Gem, Globe, Smartphone, ArrowUpRight,
  CheckCircle2, Plus, Minus, Layers, Terminal, Sparkles,
  ShoppingCart, Warehouse as WarehouseIcon, Package as PackageIcon,
  Layers as LayersIcon, Shield as ShieldIcon, Star as StarIcon
} from "lucide-react";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const createGradientBackground = (colors: string[], intensity: number = 10) => {
    return `bg-gradient-to-br from-${colors[0]} via-${colors[1]} to-${colors[2]} bg-[${intensity}%]`;
  };

  const createCardEffect = (colors: string[], intensity: number = 10) => {
    return `bg-gradient-to-br from-${colors[0]} via-${colors[1]} to-${colors[2]} bg-[${intensity}%] backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)] transition-all duration-300`;
  };

  const sectionStyles = {
    hero: {
      gradient: createGradientBackground(["blue-500", "sky-400", "white"], 10),
      card: createCardEffect(["blue-500", "sky-400", "white"], 5)
    },
    techStack: {
      gradient: createGradientBackground(["cyan-500", "blue-500", "teal-500"], 8),
      card: createCardEffect(["cyan-500", "blue-500", "teal-500"], 5)
    },
    stats: {
      gradient: createGradientBackground(["emerald-500", "teal-500", "green-500"], 8),
      card: createCardEffect(["emerald-500", "teal-500", "green-500"], 5)
    },
    process: {
      gradient: createGradientBackground(["orange-500", "amber-500", "yellow-500"], 8),
      card: createCardEffect(["orange-500", "amber-500", "yellow-500"], 5)
    },
    services: {
      gradient: createGradientBackground(["violet-500", "purple-500", "pink-500"], 8),
      card: createCardEffect(["violet-500", "purple-500", "pink-500"], 5)
    },
    faq: {
      gradient: createGradientBackground(["blue-500", "indigo-500", "violet-500"], 8),
      card: createCardEffect(["blue-500", "indigo-500", "violet-500"], 5)
    }
  };

  const stats = [
    { label: "Successful Projects", value: "150+", icon: <Trophy className="text-primary" /> },
    { label: "Satisfied Clients", value: "99%", icon: <Heart className="text-pink-500" /> },
    { label: "Expert Engineers", value: "25+", icon: <Cpu className="text-accent" /> },
  ];

  const techStack = [
    { name: "Next.js 15", category: "Frontend" },
    { name: "React Native", category: "Mobile" },
    { name: "TypeScript", category: "Language" },
    { name: "Node.js", category: "Backend" },
    { name: "Python", category: "AI / Backend" },
    { name: "AWS", category: "DevOps" },
    { name: "Docker", category: "DevOps" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Framer Motion", category: "Frontend" },
    { name: "PostgreSQL", category: "Database" },
    { name: "OpenAI API", category: "AI" },
    { name: "PyTorch", category: "AI" },
    { name: "Redis", category: "Database" },
    { name: "Google Cloud", category: "DevOps" }
  ];

  const processSteps = [
    { title: "Strategy", desc: "Menganalisis kebutuhan bisnis dan merancang blueprint digital.", icon: <ShieldCheck className="w-8 h-8" /> },
    { title: "Design", desc: "Membangun antarmuka yang intuitif dan berestetika tinggi.", icon: <Gem className="w-8 h-8" /> },
    { title: "Code", desc: "Engineering presisi dengan stack teknologi terbaru.", icon: <Code2 className="w-8 h-8" /> },
    { title: "Launch", desc: "Deployment dan optimasi untuk performa maksimal.", icon: <Rocket className="w-8 h-8" /> },
  ];

  const faqs = [
    { q: "Berapa lama waktu pengerjaan proyek?", a: "Tergantung kompleksitas, rata-rata 4-12 minggu untuk MVP atau produk skala menengah." },
    { q: "Apakah ada dukungan setelah peluncuran?", a: "Ya, kami menyediakan layanan maintenance dan update berkala selama 3-6 bulan pasca project launch." },
    { q: "Teknologi apa yang digunakan?", a: "Kami menggunakan stack modern seperti Next.js untuk web dan React Native untuk aplikasi mobile." },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } }
  };

  const TechIcon = ({ name }: { name: string }) => {
    const icons: { [key: string]: React.ReactNode } = {
      "Node.js": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-emerald-500">
          <path d="M11.963 0L3.63 4.81v9.642L11.963 24l8.324-4.811V9.547L11.963 0zM11.93 2.112l6.471 3.737v7.474l-6.471 3.738L5.46 13.323V5.849l6.47-3.737zM12 4.25l-4.507 2.6v5.2l4.507 2.6 4.508-2.6v-5.2L12 4.25z" />
        </svg>
      ),
      "Python": (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path fill="#3776AB" d="M11.838 0c-2.454 0-2.3.931-2.3 2.179v2.179h4.639v.654H9.539c-1.442 0-2.61.942-2.61 2.308v3.425c0 1.25.968 1.986 2.179 1.986h1.493v-.183a2.3 2.3 0 012.3-2.308h4.64V6.993c0-2.435-.916-2.308-2.288-2.308h-2.179v-.435c0-1.25.132-2.179-2.237-2.179H11.838z" />
          <path fill="#FFD43B" d="M12.162 24c2.454 0 2.3-.931 2.3-2.179v-2.179h-4.639v-.654h4.639c1.442 0 2.61-.942 2.61-2.308v-3.425c0-1.25-.968-1.986-2.179-1.986H13.4v.183a2.3 2.3 0 01-2.3 2.308h-4.64v3.255c0 2.435.916 2.308 2.288 2.308h2.179v.435c0 1.25-.132 2.179 2.237 2.179h.008z" />
        </svg>
      ),
      "AWS": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-orange-400">
          <path d="M13.632 15.696c-1.356 0-2.58-.216-3.66-.66-.18-.084-.288-.264-.288-.456v-.744a.43.43 0 01.372-.42c1.32-.192 2.4-.288 3.24-.288 1.488 0 2.232.54 2.232 1.62 0 .612-.636.948-1.896.948zM19.104 20.316c-.024.18-.18.312-.348.336a14.735 14.735 0 01-13.56-8.916c-.06-.156.036-.336.192-.384l.876-.288c.168-.048.336.036.396.192a11.91 11.91 0 0011.604 7.644c.18 0 .324.144.336.324l.504.108zM12 0L0 24h24L12 0z" />
        </svg>
      ),
      "Docker": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-blue-500">
          <path d="M13.983 11.078h2.119c.102 0 .186-.083.186-.185V9.032a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.861c0 .101.084.186.185.186zm-2.954-5.45h2.118c.102 0 .185-.083.185-.186V3.58a.186.186 0 00-.185-.186h-2.118a.185.185 0 00-.185.185v1.861c0 .103.084.186.185.186zm0 2.726h2.118c.102 0 .185-.083.185-.186V6.307a.185.185 0 00-.185-.185h-2.118a.185.185 0 00-.185.185v1.861c0 .103.084.186.185.186zm-2.954 2.724h2.119c.102 0 .185-.083.185-.186V9.032a.185.185 0 00-.185-.186H8.075a.186.186 0 00-.186.185v1.861c0 .101.084.186.186.186zm5.908 0h2.119c.102 0 .185-.083.185-.186V9.032a.185.185 0 00-.185-.186h-2.119a.186.186 0 00-.186.185v1.861c0 .101.084.186.186.186zm-2.954 0h2.118c.102 0 .185-.083.185-.186V9.032a.185.185 0 00-.185-.186h-2.118a.185.185 0 00-.185.185v1.861c0 .101.084.186.185.186zm-2.954 0h2.119c.102 0 .185-.083.185-.186V9.032a.185.185 0 00-.185-.186H5.121a.185.185 0 00-.185.185v1.861c0 .101.084.186.185.186zm-2.954 0h2.119c.102 0 .186-.083.186-.186V9.032a.186.186 0 00-.186-.186H2.167a.185.185 0 00-.185.185v1.861c0 .101.084.186.185.186zm0-2.724h2.119c.102 0 .186-.083.186-.186V6.307a.186.186 0 00-.186-.185H2.167a.185.185 0 00-.185.185v1.861c0 .103.084.186.185.186zm0-2.726h2.119c.102 0 .186-.083.186-.186V3.58a.186.186 0 00-.186-.186H2.167a.185.185 0 00-.185.185v1.861c0 .103.084.186.185.186z" />
        </svg>
      ),
      "Tailwind CSS": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-cyan-400">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      ),
      "Framer Motion": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-violet-500">
          <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
        </svg>
      ),
      "TypeScript": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#3178C6]">
          <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 011.306.34v2.458a3.95 3.95 0 00-.643-.361 5.093 5.093 0 00-.717-.26 5.453 5.453 0 00-.814-.147 6.275 6.275 0 00-.814-.049c-.421 0-.776.059-1.058.177a.682.682 0 00-.413.636c0 .114.032.235.104.34a.632.632 0 00.272.246c.147.073.322.147.53.221s.446.16.712.253c.45.147.887.341 1.308.583.42.242.784.549 1.09.92.306.372.545.811.715 1.318.169.508.254 1.106.254 1.796 0 .767-.137 1.422-.413 1.967a3.425 3.425 0 01-1.147 1.351c-.49.333-1.069.573-1.737.721a9.204 9.204 0 01-1.905.221 11.273 11.273 0 01-1.907-.156 8.105 8.105 0 01-1.746-.466v-2.587c.257.169.51.32.759.454a7.434 7.434 0 00.824.381 5.144 5.144 0 00.87.254c.293.058.592.087.897.087.456 0 .842-.067 1.158-.202.317-.135.474-.39.474-.764 0-.158-.038-.308-.113-.45a.926.926 0 00-.334-.347c-.187-.116-.414-.236-.679-.36-.264-.124-.548-.262-.85-.414-.427-.193-.819-.428-1.174-.707-.356-.279-.658-.601-.908-.967-.25-.366-.439-.78-.567-1.241-.128-.462-.192-.976-.192-1.543 0-.717.13-1.354.387-1.912a3.654 3.654 0 011.058-1.388c.447-.359.992-.623 1.636-.791a8.162 8.162 0 011.937-.253zM7.523 9.75h9.412v2.399h-3.299v9.642h-2.793v-9.642H7.523V9.75z" />
        </svg>
      ),
      "Next.js 15": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12c6.627 0 12-5.373 12-12S18.627 0 12 0zm5.823 16.033l-5.006-6.427v6.427h-1.275V7.957h1.275l4.851 6.223V7.957h1.275v8.076h-1.12z" />
        </svg>
      ),
      "React Native": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#61DAFB]">
          <path d="M24 10.933v1.334c0 .355-.178.666-.444.888a33.56 33.56 0 01-2.934 2.178c-.4.267-.933.267-1.333 0l-3.2-2.178c-.267-.222-.4-.533-.4-.888v-1.334c0-.355.133-.666.4-.888l3.2-2.178c.4-.267.933-.267 1.333 0l2.934 2.178c.266.222.444.533.444.888zM4.667 9.867l3.2 2.178c.266.177.4.444.4.755v1.334c0 .311-.134.577-.4.755l-3.2 2.178c-.4.266-.934.266-1.334 0l-2.933-2.178C.178 14.867 0 14.556 0 14.2v-1.334c0-.355.178-.666.4-.888L3.333 9.867c.4-.267.934-.267 1.334 0zm14.666-4.267v1.333c0 .311-.133.578-.4.756l-3.2 2.177c-.4.267-.933.267-1.333 0L11.2 7.689c-.267-.178-.4-.445-.4-.756v-1.333c0-.311.133-.578.4-.756l3.2-2.177c.4-.267.933-.267 1.333 0l3.2 2.177c.267.178.4.445.4.756zm-14.666 0l3.2 2.177c.266.178.4.445.4.756v1.333c0 .311-.134.578-.4.756l-3.2 2.177c-.4.267-.934.267-1.334 0l-3.2-2.177c-.266-.178-.4-.445-.4-.756v-1.333c0-.311.134-.578.4-.756l3.2-2.177c.4-.267.934-.267 1.334 0zm10.666 11.733l-3.2 2.178c-.4.267-.933.267-1.333 0l-3.2-2.178c-.267-.222-.4-.533-.4-.888v-1.334c0-.355.133-.666.4-.888l3.2-2.178c.4-.267.933-.267 1.333 0l3.2 2.178c.267.222.4.533.4.888v1.334c0 .355-.133.666-.4.888z" />
        </svg>
      ),
      "PostgreSQL": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#336791]">
          <path d="M12.001 0C8.303 0 5.23 2.053 3.611 5.093c.123.018.243.045.362.079C5.397 2.871 8.524 1.2 12.001 1.2c5.965 0 10.8 4.835 10.8 10.8 0 3.477-1.671 6.604-4.252 8.588.034.119.061.239.079.362C21.947 18.77 24 15.697 24 12c0-6.627-5.373-12-12-12v.001l.001-.001zm-3.153 10.61c.451-1.385 1.543-2.316 2.768-2.316 1.157 0 2.138.828 2.658 2.062a4.4 4.4 0 011.054 1.196 4.4 4.4 0 01.321 4.793 4.4 4.4 0 01-1.895 2.197 4.4 4.4 0 01-4.793-.321 4.4 4.4 0 01-2.197-1.895 4.4 4.4 0 01.321-4.793 4.4 4.4 0 011.763-1.423l.119.504c-.391.139-.74.382-1.01.701-.482.571-.692 1.341-.582 2.115.111.774.524 1.458 1.14 1.892.616.434 1.383.568 2.115.373.732-.195 1.326-.708 1.638-1.41.312-.702.327-1.503.042-2.214-.285-.711-.842-1.258-1.541-1.513-.699-.255-1.474-.187-2.138.192l.113.52c.458-.261.993-.309 1.477-.132.484.177.868.556 1.065 1.047.197.491.187 1.043-.028 1.528-.216.485-.626.839-1.131.974-.505.135-1.034.042-1.459-.258-.425-.3-.71-.772-.786-1.306-.076-.534.068-1.065.401-1.459z" />
        </svg>
      ),
      "OpenAI API": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5153-4.9089 6.0462 6.0462 0 0 0-4.4471-3.1205 6.1136 6.1136 0 0 0-5.6309 1.4173 5.9908 5.9908 0 0 0-4.9089-.5153 6.0462 6.0462 0 0 0-3.1205 4.4471 6.1136 6.1136 0 0 0 1.4173 5.6309 5.9908 5.9908 0 0 0 .5153 4.9089 6.0462 6.0462 0 0 0 4.4471 3.1205 6.1136 6.1136 0 0 0 5.6309-1.4173 5.9908 5.9908 0 0 0 4.9089.5153 6.0462 6.0462 0 0 0 3.1205-4.4471 6.1136 6.1136 0 0 0-1.4173-5.6309Zm-7.0047 9.8705a3.8654 3.8654 0 0 1-5.2988-1.328l-1.0314-1.7854L13.462 14.159a.8456.8456 0 0 0 .4228-.7326V6.9372L15.6577 8.1846c.6751.3899 1.1633 1.0411 1.3562 1.8087a3.9223 3.9223 0 0 1-.2481 2.3087l-1.4886 2.5783a3.8477 3.8477 0 0 1-1.328 1.328l-1.2599.728Zm-9.9654-4.1025a3.8654 3.8654 0 0 1 1.328-5.2988l1.0314-1.7854V12.551a.8456.8456 0 0 0 .7362.4228h6.4912L12.6373 15.6577c-.6751.3899-1.4587.5312-2.1856.398a3.9223 3.9223 0 0 1-1.9294-1.2669L6.114 12.2105a3.8477 3.8477 0 0 1-1.328-1.328l-.728-1.2599Zm4.1025-9.9654a3.8654 3.8654 0 0 1 5.2988 1.328l1.0314 1.7854-13.462 2.433a.8456.8456 0 0 0-.4228.7326v6.4912L8.3423 15.8154c-.6751-.3899-1.1633-1.0411-1.3562-1.8087a3.9223 3.9223 0 0 1 .2481-2.3087l1.4886-2.5783a3.8477 3.8477 0 0 1 1.328-1.328l1.2599-.728Zm13.9308 4.1025a3.8654 3.8654 0 0 1-1.328 5.2988l-1.0314 1.7854-4.5148-7.8184a.8456.8456 0 0 0-.7362-.4228H6.2238l2.2514-3.1063c.6751-.3899 1.4587-.5312 2.1856-.398a3.9223 3.9223 0 0 1 1.9294 1.2669l2.5783 2.5783a3.8477 3.8477 0 0 1 1.328 1.328l.728 1.2599Zm-4.1025 9.9654a3.8654 3.8654 0 0 1-5.2988-1.328l-1.0314-1.7854 13.462-2.433a.8456.8456 0 0 0 .4228-.7326V8.3423L15.6577 8.1846c.6751.3899 1.1633 1.0411 1.3562 1.8087a3.9223 3.9223 0 0 1-.2481 2.3087l-1.4886 2.5783a3.8477 3.8477 0 0 1-1.328 1.328l-1.2599.728Zm-2.2514-3.1063-4.5148-7.8184a.8456.8456 0 0 0-.7362-.4228H6.2238l1.2599 4.3643c-.6751.3899-1.4587.5312-2.1856.398a3.9223 3.9223 0 0 1-1.9294-1.2669L2.2105 11.3627a3.8477 3.8477 0 0 1-1.328-1.328l-.728-1.2599L12 12l4.1025 4.1025Z" />
        </svg>
      ),
      "PyTorch": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#EE4C2C]">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 18.75a6.75 6.75 0 110-13.5 6.75 6.75 0 010 13.5zM12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm0 6.75a2.25 2.25 0 110-4.5 2.25 2.25 0 010 4.5z" />
        </svg>
      ),
      "Redis": (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#DC382D]">
          <path d="M12 0L1.714 6v12L12 24l10.286-6V6L12 0zm0 3.429a3.429 3.429 0 110 6.857 3.429 3.429 0 010-6.857zm6 11.143l-6 3.428-6-3.428V9.429l6-3.429 6 3.429V14.57zM12 15.429a2.571 2.571 0 100-5.143 2.571 2.571 0 000 5.143z" />
        </svg>
      ),
      "Google Cloud": (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path fill="#4285F4" d="M12 0l12 24H0L12 0z" opacity=".2" />
          <path fill="#EA4335" d="M12 4L4 20h16L12 4z" />
          <path fill="#FBBC05" d="M12 8l-4 8h8l-4-8z" />
          <path fill="#34A853" d="M12 12l-2 4h4l-2-4z" />
        </svg>
      )
    };

    return icons[name] || <Zap className="w-4 h-4 text-accent" />;
  };

  return (
    <div className="relative z-10 w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="pt-32 pb-32 px-6 relative overflow-hidden bg-white">
        {/* Subtle background decorations for white theme */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.08),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(14,165,233,0.06),_transparent_60%)]" />
        <div className="absolute top-[10%] right-[5%] w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[120px] hero-orb-1" />
        <div className="absolute bottom-[10%] left-[10%] w-[350px] h-[350px] bg-sky-100/30 rounded-full blur-[100px] hero-orb-2" />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="max-w-7xl mx-auto relative z-10 pt-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full relative group"
          >
            <div className="flex flex-col lg:flex-row items-center relative z-10">
              {/* Text side */}
              <div className="flex-1 p-4 md:p-8 lg:p-12 flex flex-col justify-center space-y-8">
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-blue-500 font-black text-xs tracking-[0.3em] uppercase flex items-center gap-3"
                >
                  <motion.span
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Zap className="w-4 h-4" />
                  </motion.span>
                  Future-Ready Digital Solutions
                </motion.div>

                {/* Main heading */}
                <h1 className="text-5xl md:text-6xl xl:text-7xl font-black tracking-tighter leading-[0.9]">
                  <motion.span
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="block text-slate-900"
                  >
                    Building <br />
                  </motion.span>

                  <motion.span
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="block italic text-blue-700"
                  >
                    Intelligent<br />Infrastructure.
                  </motion.span>
                </h1>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-xl text-slate-500 max-w-lg font-medium leading-relaxed"
                >
                  Kami mentransformasi visi Anda menjadi realitas digital dengan engineering presisi dan desain futuristik.
                </motion.p>

                {/* Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="flex flex-wrap gap-6 pt-2"
                >
                  <Link href="/contact" className="bg-slate-900 text-white text-xl px-14 py-6 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20">
                    Initialize Project
                  </Link>
                  <Link href="/portfolio" className="border-2 border-slate-200 p-6 rounded-2xl font-bold hover:bg-slate-50 hover:border-blue-200 transition-all flex items-center gap-4 group text-slate-700">
                    View Log <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>

              {/* Right side - Tech Icons Grid */}
              <div className="w-full lg:w-[520px] xl:w-[620px] self-stretch relative min-h-[450px] lg:min-h-0 flex-shrink-0 flex items-center justify-center py-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full max-w-[500px] aspect-square"
                >
                  {/* Central hub */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-xl shadow-blue-500/30 z-20">
                    <Layers className="w-10 h-10 text-white" />
                  </div>

                  {/* Connection lines from center */}
                  <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none" viewBox="0 0 500 500">
                    {[
                      { x: 250, y: 60 }, { x: 410, y: 110 }, { x: 440, y: 250 },
                      { x: 410, y: 390 }, { x: 250, y: 440 }, { x: 90, y: 390 },
                      { x: 60, y: 250 }, { x: 90, y: 110 },
                      { x: 330, y: 60 }, { x: 170, y: 60 }, { x: 330, y: 440 }, { x: 170, y: 440 },
                    ].map((pos, i) => (
                      <motion.line
                        key={`line-${i}`}
                        x1="250" y1="250" x2={pos.x} y2={pos.y}
                        stroke="rgba(59,130,246,0.15)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, delay: 0.5 + i * 0.08 }}
                      />
                    ))}
                    {/* Orbital rings */}
                    <circle cx="250" cy="250" r="120" fill="none" stroke="rgba(59,130,246,0.08)" strokeWidth="1" strokeDasharray="6 6" />
                    <circle cx="250" cy="250" r="190" fill="none" stroke="rgba(59,130,246,0.06)" strokeWidth="1" strokeDasharray="4 8" />
                  </svg>

                  {/* Tech icon nodes */}
                  {[
                    {
                      name: "Next.js", x: "50%", y: "6%", color: "bg-slate-900", textColor: "text-white", icon: (
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12c6.627 0 12-5.373 12-12S18.627 0 12 0zm5.823 16.033l-5.006-6.427v6.427h-1.275V7.957h1.275l4.851 6.223V7.957h1.275v8.076h-1.12z" /></svg>
                      )
                    },
                    {
                      name: "React", x: "82%", y: "18%", color: "bg-sky-50", textColor: "text-sky-600", icon: (
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#61DAFB]"><circle cx="12" cy="12" r="2.139" /><ellipse cx="12" cy="12" rx="11" ry="4.2" fill="none" stroke="#61DAFB" strokeWidth="1" /><ellipse cx="12" cy="12" rx="11" ry="4.2" fill="none" stroke="#61DAFB" strokeWidth="1" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="11" ry="4.2" fill="none" stroke="#61DAFB" strokeWidth="1" transform="rotate(120 12 12)" /></svg>
                      )
                    },
                    {
                      name: "TypeScript", x: "92%", y: "48%", color: "bg-blue-50", textColor: "text-blue-700", icon: (
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#3178C6]"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zM15.5 9.75h2.5v2h-3.5v9.5h-2.5v-9.5H8.5v-2H15.5z" /></svg>
                      )
                    },
                    {
                      name: "Python", x: "82%", y: "78%", color: "bg-yellow-50", textColor: "text-yellow-700", icon: (
                        <svg viewBox="0 0 24 24" className="w-6 h-6"><path fill="#3776AB" d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.403 3.35-3.403h5.766s3.24.052 3.24-3.134V3.545S18.28 0 11.914 0zM8.708 2.048a1.041 1.041 0 110 2.082 1.041 1.041 0 010-2.082z" /><path fill="#FFD43B" d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752H11.98v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.403-3.35 3.403H9.451s-3.24-.052-3.24 3.134v4.98S5.72 24 12.086 24zm3.206-2.048a1.041 1.041 0 110-2.082 1.041 1.041 0 010 2.082z" /></svg>
                      )
                    },
                    {
                      name: "Node.js", x: "50%", y: "92%", color: "bg-emerald-50", textColor: "text-emerald-700", icon: (
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-emerald-600"><path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339a.29.29 0 00.272 0l8.795-5.076a.277.277 0 00.134-.238V6.921a.28.28 0 00-.137-.242L12.135 1.6a.272.272 0 00-.27 0L3.075 6.68a.282.282 0 00-.139.241v10.15a.27.27 0 00.136.235l2.409 1.392c1.307.653 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.55L2.28 18.675A1.857 1.857 0 011.36 17.07V6.921c0-.681.363-1.317.957-1.654L11.11.19a1.929 1.929 0 011.846 0l8.794 5.077c.592.337.955.973.955 1.654V17.07c0 .68-.363 1.316-.955 1.654l-8.794 5.076a1.856 1.856 0 01-.958.247z" /></svg>
                      )
                    },
                    {
                      name: "Docker", x: "18%", y: "78%", color: "bg-blue-50", textColor: "text-blue-600", icon: (
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#2496ED]"><path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .1.084.185.185.185zm-2.954-5.43h2.118a.186.186 0 00.185-.185V3.574a.186.186 0 00-.185-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .1.084.186.185.186zm0 2.716h2.118a.186.186 0 00.185-.185V6.29a.185.185 0 00-.185-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .1.084.186.185.186zm-2.93 2.714h2.12a.186.186 0 00.184-.185V9.006a.185.185 0 00-.185-.186h-2.12a.186.186 0 00-.185.185v1.888c0 .1.084.185.186.185zm-2.964 0h2.119a.186.186 0 00.185-.185V9.006a.186.186 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .1.084.185.186.185zm5.893 0h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .1.084.185.185.185zm2.955 0h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.186.185v1.888c0 .1.084.185.186.185zm2.953 0h2.12a.186.186 0 00.184-.185V9.006a.186.186 0 00-.184-.186h-2.12a.186.186 0 00-.184.185v1.888c0 .1.083.185.184.185zM24 11.4c-.468-.378-1.54-.532-2.365-.337-.122-.95-.62-1.78-1.22-2.456l-.25-.297-.302.243c-.615.496-1.16 1.334-1.008 2.66-1.72-.098-3.634.52-4.846 1.56H2.117c-.37.85-.582 1.756-.582 2.7C1.535 19.778 4.95 24 12.19 24c8.33 0 13.505-5.883 14.393-13h.004c1.32.08 2.864-.39 3.413-1.6z" /></svg>
                      )
                    },
                    {
                      name: "AWS", x: "8%", y: "48%", color: "bg-orange-50", textColor: "text-orange-700", icon: (
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#FF9900]"><path d="M6.763 10.036a4.632 4.632 0 00.064.713c.082.358.167.724.334 1.047.058.11.09.222.09.308 0 .134-.084.268-.258.402l-.85.567a.64.64 0 01-.347.116c-.134 0-.268-.067-.402-.19a4.137 4.137 0 01-.48-.626 10.81 10.81 0 01-.413-.79c-1.04 1.226-2.346 1.838-3.92 1.838-1.12 0-2.01-.32-2.67-.957-.66-.637-.99-1.49-.99-2.556 0-1.13.397-2.048 1.202-2.748.805-.7 1.876-1.05 3.22-1.05.447 0 .908.035 1.39.1.48.067.975.17 1.496.295v-.973c0-1.013-.212-1.722-.63-2.13-.424-.41-1.14-.614-2.157-.614-.464 0-.94.056-1.436.17-.496.113-.975.26-1.436.44a3.61 3.61 0 01-.44.19.679.679 0 01-.184.033c-.164 0-.245-.117-.245-.357v-.66c0-.185.022-.323.073-.402.05-.08.147-.16.295-.24.464-.24 1.022-.444 1.674-.614a7.568 7.568 0 012.056-.257c1.567 0 2.713.356 3.444 1.067.724.713 1.09 1.793 1.09 3.247v4.28zm-5.423 2.027c.432 0 .88-.08 1.348-.24a2.912 2.912 0 001.24-.876c.21-.251.368-.53.464-.83.098-.303.15-.666.15-1.097v-.528a10.663 10.663 0 00-1.196-.22 9.82 9.82 0 00-1.218-.079c-.88 0-1.527.17-1.957.52-.43.348-.64.837-.64 1.474 0 .597.147 1.044.446 1.35.293.312.724.466 1.29.466h.073zM18.98 13.036c-.17 0-.283-.023-.348-.073-.065-.045-.12-.16-.172-.335L15.653 3.96c-.052-.18-.078-.296-.078-.354 0-.14.068-.218.207-.218h1.326c.178 0 .3.024.36.073.067.05.117.16.168.336L19.628 11l1.835-7.203c.044-.184.098-.294.162-.336a.62.62 0 01.367-.073h1.082c.178 0 .3.024.367.073.065.048.12.158.163.336L25.456 11 27.52 3.797c.052-.184.107-.294.168-.336.065-.05.19-.073.36-.073h1.26c.14 0 .212.072.212.218 0 .044-.007.09-.02.14a1.453 1.453 0 01-.058.22l-2.83 8.667c-.05.18-.105.29-.17.336-.065.05-.19.073-.35.073H24.96c-.178 0-.3-.024-.368-.078-.065-.05-.12-.16-.163-.342L22.654 5.61l-1.762 7.131c-.044.184-.098.291-.163.342-.065.054-.196.078-.367.078h-1.384z" /></svg>
                      )
                    },
                    {
                      name: "PostgreSQL", x: "18%", y: "18%", color: "bg-indigo-50", textColor: "text-indigo-700", icon: (
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#336791]"><path d="M17.128 0a10.134 10.134 0 00-2.755.403l-.063.02A10.922 10.922 0 0012.6.258C11.422.238 10.41.524 9.594 1 8.79.721 7.122.24 5.364.336 4.14.403 2.804.775 1.814 1.82.827 2.865.305 4.482.415 6.682c.03.607.203 1.597.49 2.879s.69 2.783 1.193 4.152c.503 1.37 1.054 2.6 1.915 3.436.43.419.96.712 1.585.712a2.14 2.14 0 001.468-.588c.36-.357.596-.76.834-1.14l.13-.208a8.874 8.874 0 002.07.627l.08.02.08-.01c.251-.031.5-.077.741-.144a1 1 0 01-.06.313c-.067.217-.18.39-.3.572-.12.18-.25.37-.33.6-.08.23-.12.53 0 .89.12.36.42.7.82.85.39.15.83.12 1.27.01.45-.12.9-.36 1.33-.67.49-.35.93-.82 1.21-1.47.29-.66.41-1.45.37-2.48l-.01-.07a8.573 8.573 0 001.49-1.29c.74-.84 1.34-1.86 1.6-2.98.26-1.1.19-2.37-.42-3.47a.953.953 0 00-.04-.07c.21-1.69.13-3.04-.12-4.2-.27-1.25-.75-2.22-1.23-2.88-.09-.13-.21-.2-.35-.22A5.16 5.16 0 0017.128 0zM16.5 1.2c.37.04.65.12.78.17.42.55.84 1.39 1.08 2.5.2.93.27 2.06.13 3.44a5.72 5.72 0 00-1.7-.77c-.73-.24-1.5-.34-2.17-.36-.67-.03-1.29.02-1.72.15-.15.04-.32.12-.44.25-.12.14-.18.31-.18.49 0 .18.06.34.16.48.1.13.23.2.36.25.33.13.64.08.91.04.27-.05.5-.1.76-.06.51.09 1.07.24 1.59.48a4.3 4.3 0 011.84 1.5c.43.77.5 1.72.28 2.64-.22.92-.75 1.82-1.42 2.58a7.463 7.463 0 01-1.34 1.15l-.02-.48c-.04-.82-.15-1.47-.3-2.15l-.02-.08c.62-.75.96-1.68.96-2.62 0-.74-.22-1.49-.67-2.09l-.02-.02-.02-.02c-.15-.14-.41-.36-.67-.5-.26-.13-.58-.23-.91-.15h-.01c-.07.02-.19.05-.32.15-.13.1-.24.26-.29.46l-.32 1.25c-.28 1.06-.56 2.13-.54 3.24v.13l.01.14a6 6 0 01-.22 1.05 2.82 2.82 0 01-.73-.08 7.862 7.862 0 01-1.83-.6l-.2.38.19-.38c-.04-.02-.04-.04-.01-.12.03-.1.1-.25.18-.41.08-.16.19-.36.25-.57.07-.21.1-.46.01-.71-.09-.26-.32-.47-.62-.52-.28-.05-.54.04-.73.18-.19.15-.35.35-.49.54l-.08.11c-.22.35-.43.68-.73.97-.3.3-.68.53-1.14.53-.36 0-.63-.16-.96-.48-.67-.65-1.22-1.86-1.7-3.18a31.353 31.353 0 01-1.14-3.95A17.44 17.44 0 011.6 6.74c-.1-1.97.33-3.29 1.11-4.1.78-.8 1.87-1.13 2.96-1.18 1.6-.09 3.18.37 3.95.61l.09.03c.77-.47 1.68-.72 2.76-.7.54.01 1.12.07 1.74.23.26-.1.6-.2 1-.3.51-.12 1.1-.2 1.72-.22h.01l.56-.01z" /></svg>
                      )
                    },
                    {
                      name: "Redis", x: "34%", y: "5%", color: "bg-red-50", textColor: "text-red-600", icon: (
                        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#DC382D]"><path d="M10.5 2.661l.54.997-1.797.644 2.409.218.748 1.246.467-1.397 2.425-.252-1.745-.726.53-1.1-1.697.847L10.5 2.661zM3.535 8.662c2.817-1.167 6.6-2.783 8.964-3.782 2.449-1.097 3.21-.473 3.313.221.107.747-.053 2.478-.107 3.197-.053.694-.16 1.087-.693 1.34-1.767.788-6.123 2.57-8.487 3.626-1.233.55-1.82.106-2.073-.467-.266-.613-.907-2.755-1.14-3.727-.16-.68-.093-1.18.223-1.408z" /></svg>
                      )
                    },
                    {
                      name: "K8s", x: "66%", y: "5%", color: "bg-blue-50", textColor: "text-blue-700", icon: (
                        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#326CE5]"><path d="M10.204 14.35l.007.01-.999 2.413a5.171 5.171 0 01-2.075-2.597l2.578-.437.004.005a.44.44 0 01.485.606zm3.59-1.004l.006-.005 2.578.438a5.17 5.17 0 01-2.075 2.597l-.999-2.413a.44.44 0 01.49-.617zm-3.726-2.909a.443.443 0 01-.014-.772l2.153-1.516a5.168 5.168 0 011.579 2.84l-2.595.282a.443.443 0 01-.457-.376l-.666-.458zm-1.404.386l-2.595-.283a5.17 5.17 0 011.58-2.84l2.153 1.517a.443.443 0 01-.47.802l-.668.459-1.123-.314L5.48 9.35l1.183-.329zm2.335 4.293l-.008.005-1.665 1.952a5.17 5.17 0 01-.925-3.253l2.613-.09a.44.44 0 01.443.4l-.458.986zm1.498 0l.458.986a.44.44 0 01.443-.4l2.613.09a5.171 5.171 0 01-.925 3.253l-1.665-1.952-.008-.005.534-.986-1.45.014zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 17.813c-3.211 0-5.813-2.602-5.813-5.813S8.789 6.187 12 6.187 17.813 8.789 17.813 12 15.211 17.813 12 17.813z" /></svg>
                      )
                    },
                    {
                      name: "Git", x: "66%", y: "92%", color: "bg-orange-50", textColor: "text-orange-600", icon: (
                        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#F05032]"><path d="M23.546 10.93L13.067.452a1.55 1.55 0 00-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 012.327 2.34l2.66 2.66c.77-.256 1.656-.077 2.27.537a1.838 1.838 0 01-.003 2.599 1.838 1.838 0 01-2.6.002 1.842 1.842 0 01-.407-2.012l-2.48-2.48v6.53a1.84 1.84 0 01.5.347 1.838 1.838 0 010 2.6 1.838 1.838 0 01-2.6 0 1.838 1.838 0 010-2.6c.188-.187.41-.327.65-.415v-6.59a1.838 1.838 0 01-.997-2.42L8.05 3.79.452 11.39a1.55 1.55 0 000 2.187l10.48 10.48a1.55 1.55 0 002.186 0l10.43-10.43a1.55 1.55 0 000-2.188" /></svg>
                      )
                    },
                    {
                      name: "Tailwind", x: "34%", y: "92%", color: "bg-cyan-50", textColor: "text-cyan-600", icon: (
                        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#06B6D4]"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" /></svg>
                      )
                    },
                  ].map((tech, i) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.6 + i * 0.08, type: "spring", stiffness: 200 }}
                      className={`absolute z-20 ${tech.color} rounded-2xl p-3 shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col items-center gap-1 hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-default`}
                      style={{ left: tech.x, top: tech.y, transform: 'translate(-50%, -50%)' }}
                    >
                      {tech.icon}
                      <span className={`text-[9px] font-bold ${tech.textColor} tracking-wider uppercase`}>{tech.name}</span>
                    </motion.div>
                  ))}

                  {/* Pulsing dots on connection lines */}
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={`pulse-${i}`}
                      className="absolute w-2 h-2 bg-blue-400 rounded-full z-10"
                      style={{
                        left: `${30 + i * 15}%`,
                        top: `${25 + i * 15}%`,
                      }}
                      animate={{
                        scale: [1, 1.8, 1],
                        opacity: [0.4, 0.8, 0.4],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                    />
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Marquee Section */}
      <section className={`py-24 bg-[#030712] border-y border-white/5 relative overflow-hidden ${sectionStyles.techStack.gradient}`}>
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/8 to-transparent pointer-events-none" />
        <div className="bg-blob bg-cyan-500/15 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] blur-[120px]" />

        <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/8 border border-white/15 text-xs font-bold text-cyan-300 tracking-widest uppercase mb-2">
            <Code2 className="w-3 h-3" /> Our Arsenal
          </div>
          <h3 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
            Modern Tech Stack
          </h3>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium">
            Dibangun dengan teknologi terkini untuk performa, keamanan, dan skalabilitas maksimal.
          </p>
        </div>

        <div className="relative z-10 space-y-8 overflow-hidden">
          {/* Gradient Masks for edges */}
          <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-[#030712] to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[#030712] to-transparent z-20 pointer-events-none" />

          {/* Row 1 - Normal Speed */}
          <div className="animate-marquee flex gap-6 items-center">
            {[...techStack.slice(0, 7), ...techStack.slice(0, 7)].map((tech, i) => (
              <div key={`row1-${i}`} className={`flex items-center gap-4 bg-white/[0.05] border border-white/[0.12] px-6 py-3 rounded-xl whitespace-nowrap backdrop-blur-sm hover:bg-white/[0.12] hover:border-cyan-500/50 transition-all duration-300 group cursor-default ${sectionStyles.techStack.card}`}>
                <div className="opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0">
                  <TechIcon name={tech.name} />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-400 tracking-tight group-hover:text-white transition-colors text-sm">{tech.name}</span>
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider group-hover:text-cyan-300 transition-colors">{tech.category}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 - Reverse & Slower */}
          <div className="animate-marquee-reverse flex gap-6 items-center" style={{ animationDuration: '35s' }}>
            {[...techStack.slice(7), ...techStack.slice(7)].map((tech, i) => (
              <div key={`row2-${i}`} className={`flex items-center gap-4 bg-white/[0.05] border border-white/[0.12] px-6 py-3 rounded-xl whitespace-nowrap backdrop-blur-sm hover:bg-white/[0.12] hover:border-blue-500/50 transition-all duration-300 group cursor-default ${sectionStyles.techStack.card}`}>
                <div className="opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0">
                  <TechIcon name={tech.name} />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-400 tracking-tight group-hover:text-white transition-colors text-sm">{tech.name}</span>
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider group-hover:text-cyan-300 transition-colors">{tech.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-16 sm:py-32 px-4 sm:px-6 relative overflow-hidden ${sectionStyles.stats.gradient}`}>
        <div className="bg-blob bg-emerald-600/20 top-1/2 -left-48" style={{ animationDelay: "3s" }} />

        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-20 relative z-10">
          <div className="text-center space-y-3 sm:space-y-4">
            <div className="text-xs font-black text-emerald-400 uppercase tracking-[0.3em]">Track Record</div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-white">Kepuasan Pelanggan.</h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-10"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className={`bento-card p-8 sm:p-12 flex items-center gap-6 sm:gap-8 hover:border-emerald-500/50 transition-all group ${sectionStyles.stats.card}`}
              >
                <div className="p-4 sm:p-6 bg-white/8 rounded-2xl text-slate-400 group-hover:text-emerald-400 transition-colors">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-black tracking-tighter text-white">{stat.value}</div>
                  <div className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-[0.2em] sm:tracking-[0.3em] mt-1">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className={`py-16 sm:py-32 px-4 sm:px-6 relative overflow-hidden ${sectionStyles.process.gradient}`}>
        <div className="bg-blob bg-orange-500/15 -top-24 -right-24" />
        <div className="bg-blob bg-amber-500/10 bottom-0 -left-24" style={{ animationDelay: "4s" }} />

        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-20 relative z-10">
          <div className="text-center space-y-3 sm:space-y-4">
            <div className="text-xs font-black text-orange-400 uppercase tracking-[0.3em]">Lifecycle</div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-white leading-[0.9]">Systematic <br />Engineering.</h2>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className={`bento-card p-10 space-y-6 relative overflow-hidden group hover:border-amber-500/50 transition-all ${sectionStyles.process.card}`}
              >
                <div className="text-amber-400 group-hover:scale-110 transition-transform duration-500">{step.icon}</div>
                <div className="space-y-3">
                  <h4 className="text-2xl font-black tracking-tight text-white">{step.title}</h4>
                  <p className="text-slate-400 font-medium text-sm leading-relaxed">{step.desc}</p>
                </div>
                <div className="absolute -bottom-4 -right-4 text-8xl font-black text-white/10 italic group-hover:text-white/15 transition-colors pointer-events-none">
                  0{i + 1}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services & Portfolio Section */}
      <section className={`py-16 sm:py-32 px-4 sm:px-6 relative overflow-hidden ${sectionStyles.services.gradient}`}>
        <div className="bg-blob bg-violet-600/20 -top-24 -right-24" />
        <div className="bg-blob bg-purple-500/15 bottom-0 -left-24" style={{ animationDelay: "5s" }} />

        <div className="max-w-7xl mx-auto space-y-24 sm:space-y-32 relative z-10">
          {/* Pricing Section */}
          <div className="space-y-10 sm:space-y-16">
            <div className="text-center space-y-3 sm:space-y-4">
              <div className="text-xs font-black text-violet-400 uppercase tracking-[0.3em]">Paket Harga</div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white leading-[0.9]">
                Mulai dari <span className="text-violet-400 italic">Rp 2 Juta.</span>
              </h2>
              <p className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto font-medium">
                Pilih paket yang sesuai kebutuhan bisnis Anda, dari web personal hingga sistem perkantoran skala enterprise.
              </p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[
                {
                  name: "Starter",
                  price: "2.000.000",
                  desc: "Cocok untuk personal, UMKM, atau landing page bisnis kecil.",
                  features: ["1 Halaman Landing", "Domain .com 1 Tahun", "Hosting 1 Tahun", "Desain Responsif", "WhatsApp Button", "Revisi 2x"],
                  accent: "border-slate-700 hover:border-slate-500",
                  badge: null,
                  btn: "border border-white/10 text-white hover:bg-white/8",
                  badgeClass: "",
                },
                {
                  name: "Growth",
                  price: "5.000.000",
                  desc: "Ideal untuk toko online, profil perusahaan, atau portofolio profesional.",
                  features: ["Sampai 10 Halaman", "Domain + Hosting 1 Tahun", "CMS Admin Panel", "Formulir Kontak", "SEO Dasar", "Revisi 5x", "Support 1 Bulan"],
                  accent: "border-cyan-500/50 hover:border-cyan-400/70",
                  badge: null,
                  btn: "border border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/15",
                  badgeClass: "bg-cyan-500/15 text-cyan-300",
                },
                {
                  name: "Professional",
                  price: "12.000.000",
                  desc: "Sistem web lengkap untuk bisnis berkembang. E-Commerce, dashboard, integrasi payment.",
                  features: ["Halaman Tidak Terbatas", "E-Commerce / Toko Online", "Payment Gateway", "Dashboard Admin", "SEO Lanjutan", "Revisi 10x", "Support 3 Bulan", "Backup Otomatis"],
                  accent: "border-indigo-500/60 hover:border-indigo-400 ring-1 ring-indigo-500/50",
                  badge: "Terpopuler",
                  btn: "bg-violet-400 text-white hover:opacity-90 shadow-lg shadow-indigo-500/50",
                  badgeClass: "bg-indigo-500/20 text-indigo-300",
                },
                {
                  name: "Enterprise",
                  price: "20.000.000",
                  desc: "Solusi digital lengkap untuk perkantoran, korporat, dan sistem multi-cabang.",
                  features: ["Sistem ERP / Custom", "Multi-user & Role", "POS + Gudang + Laporan", "API Integrasi", "Keamanan Tinggi", "Revisi Unlimited", "Support 6 Bulan", "Training Tim", "Cloud Deployment"],
                  accent: "border-violet-500/50 hover:border-violet-400",
                  badge: "Perkantoran",
                  btn: "border border-violet-500/50 text-violet-300 hover:bg-violet-500/15",
                  badgeClass: "bg-violet-500/15 text-violet-400",
                },
              ].map((plan, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className={`bento-card p-6 sm:p-8 flex flex-col gap-5 sm:gap-6 relative overflow-hidden transition-all ${plan.accent} ${sectionStyles.services.card}`}
                >
                  {plan.badge && (
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${plan.badgeClass}`}>
                      {plan.badge}
                    </div>
                  )}
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-3">{plan.name}</div>
                    <div className="text-2xl font-black text-white tracking-tight">Rp {plan.price}</div>
                    <p className="text-slate-400 text-sm font-medium mt-2 leading-relaxed">{plan.desc}</p>
                  </div>
                  <ul className="space-y-2 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-violet-400 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className={`w-full text-center py-4 rounded-2xl font-black text-sm transition-all block ${plan.btn}`}>
                    Pesan Sekarang
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Featured Projects Grid */}
          <div className="space-y-10 sm:space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-center md:text-left">
              <div className="space-y-3 sm:space-y-4 w-full md:w-auto">
                <div className="text-xs font-black text-violet-400 uppercase tracking-[0.3em]">Collection</div>
                <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-white">Project Log.</h2>
              </div>
              <Link href="/portfolio" className="w-full md:w-auto justify-center border border-white/10 p-4 sm:p-5 rounded-2xl font-black flex items-center gap-4 group hover:bg-white/8 transition-all text-slate-300">
                Browse All <ArrowRight className="w-6 h-6 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "POS System",
                  cat: "Point of Sale",
                  desc: "Sistem kasir cloud-based untuk retail & restoran. Transaksi real-time & laporan otomatis.",
                  tags: ["Next.js", "PostgreSQL"],
                  icon: <ShoppingCart className="w-7 h-7" />,
                  accent: "from-emerald-500/25 via-teal-500/15 to-cyan-500/10",
                  border: "hover:border-emerald-500/50",
                  iconBg: "bg-emerald-500/15 text-emerald-300",
                },
                {
                  title: "Warehouse System",
                  cat: "Manajemen Gudang",
                  desc: "Tracking stok real-time, purchase order, dan laporan inventori terintegrasi.",
                  tags: ["Node.js", "Docker"],
                  icon: <WarehouseIcon className="w-7 h-7" />,
                  accent: "from-orange-500/25 via-amber-500/15 to-yellow-500/10",
                  border: "hover:border-orange-500/50",
                  iconBg: "bg-orange-500/15 text-orange-300",
                },
                {
                  title: "E-Commerce Platform",
                  cat: "Toko Online",
                  desc: "Platform belanja online lengkap dengan payment gateway & dashboard seller.",
                  tags: ["Next.js 15", "AWS"],
                  icon: <PackageIcon className="w-7 h-7" />,
                  accent: "from-violet-500/25 via-purple-500/15 to-pink-500/10",
                  border: "hover:border-violet-500/50",
                  iconBg: "bg-violet-500/15 text-violet-300",
                },
              ].map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className={`bento-card p-6 sm:p-10 flex flex-col gap-5 sm:gap-6 group cursor-pointer transition-colors ${project.border} relative overflow-hidden ${sectionStyles.services.card}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-60 pointer-events-none`} />
                  <div className="relative z-10 flex flex-col gap-5 h-full">
                    <div className="flex items-center justify-between">
                      <div className={`p-4 rounded-2xl ${project.iconBg} group-hover:scale-110 transition-transform`}>
                        {project.icon}
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">{project.cat}</div>
                      <h3 className="text-2xl font-black tracking-tight text-white">{project.title}</h3>
                      <p className="text-slate-400 font-medium text-sm leading-relaxed">{project.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-full border border-white/10 text-[10px] font-black text-slate-500 uppercase tracking-widest bg-white/8">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={`py-16 sm:py-32 px-4 sm:px-6 relative overflow-hidden ${sectionStyles.faq.gradient}`}>
        <div className="bg-blob bg-sky-500/15 -top-24 -left-24" />
        <div className="bg-blob bg-teal-500/10 bottom-0 -right-24" style={{ animationDelay: "6s" }} />

        <div className="max-w-7xl mx-auto px-2 sm:px-6 grid lg:grid-cols-3 gap-10 sm:gap-12 items-start relative z-10">
          <div className="space-y-4 sm:space-y-6 lg:sticky lg:top-40 text-center lg:text-left text-white">
            <div className="text-xs font-black text-blue-400 uppercase tracking-[0.3em]">Knowledge Base</div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter leading-[0.9]">Core <br className="hidden lg:block" />Queries.</h2>
            <p className="text-base sm:text-lg text-slate-400 font-medium">Beberapa hal yang sering ditanyakan oleh partner kami sebelum memulai kolaborasi.</p>
          </div>
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className={`bento-card p-5 sm:p-8 cursor-pointer group hover:border-blue-500/50 transition-colors shadow-sm ${sectionStyles.faq.card}`}
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              >
                <div className="flex justify-between items-center">
                  <h4 className="text-xl font-bold text-white tracking-tight">{faq.q}</h4>
                  <div className={`p-2 rounded-lg transition-all ${activeFaq === i ? 'bg-blue-400 text-white rotate-180 shadow-lg shadow-blue-500/50' : 'bg-white/10 text-slate-400 group-hover:bg-blue-500/20 group-hover:text-blue-300'}`}>
                    {activeFaq === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </div>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-6 text-slate-400 leading-relaxed font-medium border-t border-white/10 mt-6">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
