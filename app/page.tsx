"use client";

import { TrendingUp, Users, Code, Mail, Globe } from "lucide-react";
import Image from "next/image";

/* ==========================================
   FREELANCE PORTFOLIO - GROWTH & TECH
   Structure preserved from Northhike Design System
   ========================================== */

// Animated Growth Chart SVG
const GrowthChart = () => (
  <svg
    viewBox="0 0 120 40"
    className="w-full h-full"
    preserveAspectRatio="none"
  >
    <defs>
      <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#10B981" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#06B6D4" />
      </linearGradient>
    </defs>

    {/* Area fill */}
    <path
      d="M0 40 L0 35 Q15 32 30 28 T60 18 T90 10 T120 4 L120 40 Z"
      fill="url(#chartGradient)"
      className="animate-[fadeIn_1s_ease-out]"
    />

    {/* Main line */}
    <path
      d="M0 35 Q15 32 30 28 T60 18 T90 10 T120 4"
      fill="none"
      stroke="url(#lineGradient)"
      strokeWidth="2"
      strokeLinecap="round"
      className="animate-[drawLine_2s_ease-out_forwards]"
      style={{
        strokeDasharray: 200,
        strokeDashoffset: 200,
      }}
    />

    {/* Glowing dot at the end */}
    <circle cx="120" cy="4" r="3" fill="#06B6D4">
      <animate attributeName="opacity" values="0;1" dur="2s" fill="freeze" />
    </circle>
    <circle cx="120" cy="4" r="6" fill="#06B6D4" opacity="0.3" className="animate-ping" />
  </svg>
);

// Header Section -> HERO with Modern Animated Design
const HeaderSection = () => (
  <section
    aria-label="Introduction"
    className="relative overflow-hidden rounded-[32px] h-full bg-[#030014]"
  >
    {/* Animated Mesh Gradient Background - contained within rounded corners */}
    <div className="absolute inset-0 rounded-[32px] overflow-hidden">
      {/* Main gradient orbs - positioned inside to avoid corner artifacts */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600 rounded-full filter blur-[100px] opacity-50 animate-blob" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500 rounded-full filter blur-[100px] opacity-50 animate-blob animation-delay-2000" />
      <div className="absolute bottom-10 left-1/4 w-72 h-72 bg-pink-500 rounded-full filter blur-[100px] opacity-40 animate-blob animation-delay-4000" />
      <div className="absolute bottom-10 right-1/4 w-56 h-56 bg-blue-600 rounded-full filter blur-[100px] opacity-40 animate-blob animation-delay-3000" />
    </div>

    {/* Noise texture overlay - contained */}
    <div className="absolute inset-0 rounded-[32px] overflow-hidden opacity-20 mix-blend-overlay pointer-events-none"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }}
    />

    {/* Animated grid lines - contained */}
    <div className="absolute inset-0 rounded-[32px] overflow-hidden bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black_20%,transparent_100%)] pointer-events-none" />

    {/* Content - All centered */}
    <div className="relative z-10 h-full p-6 md:p-8 flex flex-col items-center justify-center gap-6">

      {/* Status badge - Top center */}
      <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 backdrop-blur-xl rounded-full border border-white/10">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-emerald-400 text-xs font-medium">Disponible pour missions</span>
      </div>

      {/* Main content - Centered */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">

        {/* Profile with glow effect */}
        <div className="relative group shrink-0">
          {/* Glow ring */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 rounded-3xl blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 animate-gradient-xy" />

          {/* Photo container */}
          <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden ring-2 ring-white/20">
            <Image
              src="/profile.jpg"
              alt="Photo de profil"
              width={112}
              height={112}
              className="w-full h-full object-cover"
              priority
            />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-2 -right-2 px-2 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white text-[10px] font-bold shadow-lg shadow-purple-500/25">
            Growth Hacker
          </div>
        </div>

        {/* Text content */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[0.95]">
            <span className="text-white">J&apos;accélère</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 animate-gradient-x">
              votre croissance
            </span>
          </h1>

          <p className="text-white/50 text-xs md:text-sm mt-3 max-w-sm">
            Expert en acquisition, conversion et développement Web3.
          </p>

          {/* Skill tags */}
          <div className="flex flex-wrap gap-1.5 mt-3 justify-center md:justify-start">
            {["SEO/SEA", "Analytics", "Web3", "DeFi", "React"].map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 text-[10px] font-medium text-white/70 bg-white/5 rounded-full border border-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Growth metrics card */}
        <div className="hidden lg:block shrink-0">
          <div className="px-4 py-3 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 w-[160px]">
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">+247%</div>
            <span className="text-white/40 text-[9px] uppercase tracking-wider">croissance moyenne</span>
            <div className="h-8 mt-2">
              <GrowthChart />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom stats - Centered */}
      <div className="flex items-center justify-center gap-6 md:gap-8 pt-4 border-t border-white/5 w-full max-w-lg">
        {[
          { value: "50+", label: "Clients" },
          { value: "8 ans", label: "Expérience" },
          { value: "2M+", label: "Leads" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-white font-bold text-base md:text-lg">{stat.value}</div>
            <div className="text-white/30 text-[9px] md:text-[10px] uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
        <div className="flex items-center gap-1 text-white/30 text-[10px]">
          <Globe className="w-3 h-3" />
          <span>Paris</span>
        </div>
      </div>
    </div>
  </section>
);

// Dev Section -> FULLSTACK & MOBILE SHOWCASE
const DevShowcase = () => (
  <section
    aria-label="Développement Web & Mobile"
    className="relative bg-[#0F172A] overflow-hidden rounded-[32px] h-full"
  >
    {/* Background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/10" />

    {/* Grid pattern */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px]" />

    {/* Content */}
    <div className="relative z-10 h-full p-5 flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-blue-400" />
          <span className="text-white text-xs font-semibold">Fullstack Dev</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        </div>
      </div>

      {/* Code Editor Mock */}
      <div className="flex-1 bg-[#1E293B] rounded-xl p-3 font-mono text-[10px] overflow-hidden">
        <div className="text-slate-500 mb-1">{`// App.tsx`}</div>
        <div><span className="text-purple-400">const</span> <span className="text-blue-300">App</span> <span className="text-white">=</span> <span className="text-purple-400">()</span> <span className="text-purple-400">=&gt;</span> <span className="text-yellow-300">{"{"}</span></div>
        <div className="pl-3"><span className="text-purple-400">return</span> <span className="text-white">(</span></div>
        <div className="pl-6"><span className="text-emerald-400">&lt;Stack.Navigator&gt;</span></div>
        <div className="pl-9"><span className="text-emerald-400">&lt;Screen</span> <span className="text-blue-300">name</span><span className="text-white">=</span><span className="text-orange-300">&quot;Home&quot;</span> <span className="text-emerald-400">/&gt;</span></div>
        <div className="pl-9"><span className="text-emerald-400">&lt;Screen</span> <span className="text-blue-300">name</span><span className="text-white">=</span><span className="text-orange-300">&quot;Profile&quot;</span> <span className="text-emerald-400">/&gt;</span></div>
        <div className="pl-6"><span className="text-emerald-400">&lt;/Stack.Navigator&gt;</span></div>
        <div className="pl-3"><span className="text-white">)</span></div>
        <div><span className="text-yellow-300">{"}"}</span></div>
      </div>

      {/* Tech Stack */}
      <div className="mt-4 flex flex-wrap gap-1.5 justify-center">
        {["React", "Next.js", "Node", "React Native", "TypeScript"].map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-[9px] font-medium bg-white/5 text-white/70 rounded-md border border-white/10"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Floating phone indicator */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 px-2.5 py-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full">
        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" />
        </svg>
        <span className="text-white text-[9px] font-bold">iOS & Android</span>
      </div>
    </div>
  </section>
);

// Color Palette -> SKILL PILLS (Expertise Areas)
const SkillPalette = () => {
  const domains = [
    { name: "RÉFÉRENCEMENT IA", bg: "bg-blue-100", textColor: "text-blue-900", label: "SEO/SEA/GEO" },
    { name: "AUTOMATISATION", bg: "bg-slate-800", textColor: "text-white", label: "Agent IA / n8n" },
    { name: "BLOCKCHAIN", bg: "bg-purple-100", textColor: "text-purple-900", label: "Solidity / Web3" },
  ];

  return (
    <section
      aria-label="Domaines d'expertise"
      className="flex overflow-hidden h-32 rounded-[24px] border border-gray-100"
    >
      {domains.map((domain) => (
        <div
          key={domain.name}
          className={`flex-1 ${domain.bg} flex flex-col items-center justify-center gap-2 p-2 text-center transition-all hover:flex-[1.5] duration-300 cursor-default`}
        >
          <span className={`${domain.textColor} text-[10px] font-bold tracking-wider opacity-60`}>
            {domain.name}
          </span>
          <span
            className={`${domain.textColor} text-xs md:text-sm font-bold -rotate-90 md:rotate-0 whitespace-nowrap`}
          >
            {domain.label}
          </span>
        </div>
      ))}
    </section>
  );
};

// Typography Showcase -> TECH STACK LIST
const StackShowcase = () => (
  <section
    aria-label="Tech Stack"
    className="bg-white p-6 md:p-8 rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-center h-full"
  >
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
        <Code size={24} />
      </div>
      <h3 className="text-slate-800 text-lg font-bold">Tech Stack</h3>
    </div>

    <div className="flex flex-wrap gap-2">
      {["Next.js", "TypeScript", "Tailwind", "Solidity", "Hardhat", "Google Ads", "GA4"].map((tech) => (
        <span key={tech} className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full font-medium border border-gray-100">
          {tech}
        </span>
      ))}
    </div>
  </section>
);

// Mountain Stats Card -> PERFORMANCE METRICS
const StatsCard = () => {
  const stats = [
    { icon: TrendingUp, label: "ROAS", value: "x4.5" },
    { icon: Users, label: "Leads/Mo", value: "+850" },
    { icon: Code, label: "Contracts", value: "20+" },
  ];

  return (
    <section
      aria-label="Key Performance Indicators"
      className="relative overflow-hidden h-full rounded-[32px] bg-slate-900 text-white"
    >
      {/* Background Abstract Tech Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80')`,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-xs font-medium text-white/80 mb-4">
            <Globe size={12} />
            <span>Impact Global</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold leading-tight">
            Data-Driven <br />
            <span className="text-blue-400">Performance</span>
          </h3>
        </div>

        <div className="flex justify-between items-end gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className="flex-1">
              <div className="flex items-center gap-1 text-gray-400 text-[10px] uppercase tracking-wider mb-1">
                <stat.icon className="w-3 h-3" />
                <span>{stat.label}</span>
              </div>
              <div className="text-white text-xl md:text-2xl font-bold">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Referral Card -> CONTACT / CTA
const ContactCard = () => (
  <section
    aria-label="Contact Section"
    className="bg-white p-6 md:p-8 flex flex-col gap-4 rounded-[32px] shadow-sm border border-gray-100 h-full"
  >
    <div className="flex-1">
      <h2 className="text-slate-800 text-2xl font-semibold mb-2">
        Let&apos;s work together
      </h2>
      <p className="text-slate-500 text-sm leading-relaxed">
        Besoin d&apos;un expert pour votre croissance ou votre projet Web3 ?
      </p>
    </div>

    {/* Social Proof / Avatars */}
    <div className="flex items-center gap-3 py-4">
      <div className="flex -space-x-3">
        {[1, 2, 3].map((_, i) => (
          <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden relative">
            <Image
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`}
              alt="Client"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        ))}
      </div>
      <div className="text-xs text-slate-400 font-medium">
        +50 projets livrés
      </div>
    </div>

    <button
      className="w-full bg-slate-900 text-white py-4 px-6 font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:bg-blue-600 hover:scale-[1.02] focus:outline-none rounded-2xl shadow-lg mt-auto"
      type="button"
    >
      <Mail className="w-4 h-4" />
      Me Contacter
    </button>
  </section>
);

// Main Page Component
export default function Home() {
  return (
    <main className="h-screen bg-primary-background p-4 md:p-6 font-sans overflow-hidden">
      <div className="w-full h-full">
        {/* Bento Grid Layout - Full screen without scroll */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-full">

          {/* Row 1 */}
          <div className="md:col-span-2 min-h-0">
            <HeaderSection />
          </div>
          <div className="md:col-span-1 min-h-0">
            <DevShowcase />
          </div>

          {/* Row 2 */}
          <div className="md:col-span-1 flex flex-col gap-4 min-h-0">
            <SkillPalette />
            <StackShowcase />
          </div>
          <div className="md:col-span-1 min-h-0">
            <StatsCard />
          </div>
          <div className="md:col-span-1 min-h-0">
            <ContactCard />
          </div>
        </div>
      </div>
    </main>
  );
}
