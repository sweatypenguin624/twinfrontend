import React from "react";
import { motion } from "framer-motion";
import {
    Activity,
    ArrowRight,
    Target,
    Zap,
    FlaskConical,
    GitMerge,
    BarChart3,
    BrainCircuit,
    ShieldAlert,
    CheckCircle2,
    Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Shell } from "@/components/layout/Shell";
import { useTranslation } from "react-i18next";

/* ─────────────────────────── */
/*  Reusable scroll-reveal div  */
/* ─────────────────────────── */
function Reveal({
    children,
    delay = 0,
    className = "",
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

const About = () => {
    const { t } = useTranslation();

    return (
        <Shell>
            <div className="max-w-5xl mx-auto px-8 py-16 space-y-32 pb-32">
                
                {/* SECTION 1 — HEADLINE */}
                <div className="space-y-6 text-center md:text-left">
                    <Reveal>
                        <h1 className="text-5xl font-black tracking-tight md:text-7xl leading-tight">
                            {t('about_page.headline.title')}
                        </h1>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed italic border-l-4 border-primary pl-6">
                            {t('about_page.headline.subtitle')}
                        </p>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <Link to="/dashboard">
                            <button className="group inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-3.5 text-sm font-bold text-background hover:opacity-90 transition-all">
                                {t('nav.command_center')}
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </button>
                        </Link>
                    </Reveal>
                </div>

                {/* SECTION 2 — WHAT THIS PLATFORM IS */}
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Visual Side (Left) */}
                    <Reveal className="relative hidden md:block">
                        <div className="aspect-square bg-primary/5 rounded-full blur-3xl absolute inset-0 -z-10" />
                        <div className="p-12 border border-white/10 rounded-3xl bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden group">
                            {/* Schematic Schematic pulse */}
                            <div className="relative">
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                                    className="h-48 w-48 rounded-full border border-primary/10 border-dashed"
                                />
                                <motion.div 
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-4 rounded-full border border-primary/5 border-dashed"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="h-20 w-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-[0_0_40px_rgba(var(--primary),0.1)] transition-all group-hover:bg-primary/20 group-hover:border-primary/40">
                                        <BrainCircuit className="h-10 w-10 text-primary" />
                                    </div>
                                </div>
                                
                                {/* Orbiting data points */}
                                {[0, 120, 240].map((angle, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: i * 2 }}
                                        className="absolute inset-0"
                                    >
                                        <div 
                                            className="h-2 w-2 rounded-full bg-primary/40 absolute"
                                            style={{ 
                                                top: '50%', 
                                                left: '50%', 
                                                transform: `rotate(${angle}deg) translateX(96px)`
                                            }}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                            
                            <div className="mt-8 space-y-1 text-center">
                                <p className="text-[10px] uppercase tracking-[0.3em] text-primary font-black">Digital Twin Schema</p>
                                <p className="text-[8px] text-muted-foreground/40 font-mono">CORE_ENGINE_ACTIVE // FIDELITY_OPTIMIZED</p>
                            </div>

                            {/* Subtle corner accent */}
                            <div className="absolute top-4 right-4 h-4 w-4 border-t border-r border-white/10" />
                            <div className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-white/10" />
                        </div>
                    </Reveal>

                    {/* Text Side (Right) */}
                    <Reveal className="space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">
                                {t('about_page.what_is.title')}
                            </h2>
                            <div className="h-1 w-12 bg-primary rounded-full" />
                        </div>
                        <p className="text-muted-foreground text-xl leading-relaxed font-medium">
                            {t('about_page.what_is.content')}
                        </p>
                        <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40">Engine Mode</span>
                                <span className="text-xs font-bold text-primary italic">Deterministic</span>
                            </div>
                            <div className="h-8 w-px bg-white/5" />
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40">Optimization</span>
                                <span className="text-xs font-bold text-primary italic">Recursive Monte Carlo</span>
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* SECTION 3 — THE PROBLEM */}
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <Reveal className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tight">
                            {t('about_page.problem.title')}
                        </h2>
                        <p className="text-muted-foreground leading-relaxed">
                            {t('about_page.problem.subtitle')}
                        </p>
                        <div className="space-y-4">
                            {(t('about_page.problem.items', { returnObjects: true }) as string[]).map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm font-semibold text-rose-400">
                                    <ShieldAlert className="h-5 w-5 flex-shrink-0" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </Reveal>
                    <Reveal delay={0.2} className="relative hidden md:block">
                         {/* Visual representation of problem - simple boxes */}
                         <div className="aspect-square bg-rose-500/5 rounded-full blur-3xl absolute inset-0 -z-10" />
                         <div className="p-8 border border-white/10 rounded-2xl bg-black/40 backdrop-blur-sm space-y-4">
                            <div className="h-2 w-full bg-rose-500/20 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }} 
                                    whileInView={{ width: "85%" }} 
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    className="h-full bg-rose-500" 
                                />
                            </div>
                            <p className="text-[10px] uppercase tracking-widest text-rose-500/60 font-black">Efficiency Loss Risk</p>
                         </div>
                    </Reveal>
                </div>

                {/* SECTION 4 — THE SOLUTION */}
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <Reveal className="order-2 md:order-1 relative hidden md:block">
                        <div className="aspect-square bg-emerald-500/5 rounded-full blur-3xl absolute inset-0 -z-10" />
                        <div className="p-8 border border-white/10 rounded-2xl bg-black/40 backdrop-blur-sm space-y-4">
                            <div className="flex gap-2">
                                {[1,2,3,4].map(i => (
                                    <motion.div 
                                        key={i}
                                        initial={{ height: 10 }}
                                        whileInView={{ height: [10, 40, 20, 35, 15] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                                        className="w-full bg-emerald-500/40 rounded-t-sm"
                                    />
                                ))}
                            </div>
                            <p className="text-[10px] uppercase tracking-widest text-emerald-500/60 font-black">Optimization Matrix</p>
                        </div>
                    </Reveal>
                    <Reveal className="space-y-6 order-1 md:order-2">
                        <h2 className="text-3xl font-bold tracking-tight">
                            {t('about_page.solution.title')}
                        </h2>
                        <div className="space-y-5">
                            {(t('about_page.solution.items', { returnObjects: true }) as string[]).map((item, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="mt-1 h-6 w-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                    </div>
                                    <p className="text-muted-foreground font-medium">{item}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>

                {/* SECTION 5 — HOW IT WORKS (SCHEMATIC) */}
                <div className="space-y-16">
                    <Reveal className="text-center space-y-4">
                        <h2 className="text-3xl font-bold tracking-tight">{t('about_page.how_it_works.title')}</h2>
                        <p className="text-muted-foreground mx-auto max-w-2xl">
                            {t('about_page.how_it_works.subtitle')}
                        </p>
                    </Reveal>

                    <Reveal className="relative py-12 px-4 md:px-0">
                        {/* THE SCHEMATIC CONTAINER */}
                        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-4 relative max-w-5xl mx-auto">
                            
                            {/* SVG CONNECTIONS (Desktop only) */}
                            <svg className="absolute inset-0 w-full h-full hidden md:block pointer-events-none" style={{ zIndex: -1 }}>
                                {[0, 1, 2].map((i) => (
                                    <React.Fragment key={i}>
                                        {/* Background Path */}
                                        <motion.path
                                            d={`M ${12.5 + i * 25}% 50 L ${37.5 + i * 25}% 50`}
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            className="text-white/5"
                                            fill="none"
                                            markerEnd="url(#arrowhead)"
                                        />
                                        {/* Animated Pulse Path */}
                                        <motion.path
                                            d={`M ${12.5 + i * 25}% 50 L ${37.5 + i * 25}% 50`}
                                            stroke="url(#pulse-gradient)"
                                            strokeWidth="2"
                                            strokeDasharray="10 20"
                                            fill="none"
                                            animate={{ strokeDashoffset: [-60, 0] }}
                                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                        />
                                    </React.Fragment>
                                ))}
                                <defs>
                                    <marker
                                        id="arrowhead"
                                        markerWidth="10"
                                        markerHeight="7"
                                        refX="9"
                                        refY="3.5"
                                        orient="auto"
                                    >
                                        <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" className="text-white/5" />
                                    </marker>
                                    <linearGradient id="pulse-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="transparent" />
                                        <stop offset="50%" stopColor="var(--primary)" />
                                        <stop offset="100%" stopColor="transparent" />
                                    </linearGradient>
                                </defs>
                            </svg>

                            {/* NODES */}
                            {(t('about_page.how_it_works.steps', { returnObjects: true }) as any[]).map((step, i) => {
                                const icons = [BarChart3, BrainCircuit, FlaskConical, Zap, ShieldAlert, Lightbulb];
                                const Icon = icons[i] || Activity;
                                
                                return (
                                    <div key={i} className="flex flex-col items-center gap-6 w-full md:w-[22%] group">
                                        {/* Node Container */}
                                        <div className="relative h-24 w-24 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center shadow-xl group-hover:border-primary/40 transition-all duration-300">
                                            {/* Glow */}
                                            <div className="absolute inset-0 bg-primary/5 rounded-2xl blur-xl group-hover:bg-primary/20 transition-all" />
                                            <Icon className="h-10 w-10 text-primary relative z-10" />
                                            
                                            {/* Step Number Tag */}
                                            <div className="absolute -top-3 -right-3 h-7 w-7 rounded-full bg-secondary border border-border flex items-center justify-center text-[10px] font-black text-primary shadow-lg">
                                                0{i + 1}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="text-center space-y-2">
                                            <h3 className="font-black text-sm uppercase tracking-wider text-foreground">{step.title}</h3>
                                            <p className="text-[10px] text-muted-foreground leading-relaxed max-w-[180px] mx-auto font-medium">
                                                {step.desc}
                                            </p>
                                        </div>

                                        {/* Mobile Arrows */}
                                        {i < 3 && (
                                            <div className="md:hidden flex flex-col items-center py-2 opacity-20">
                                                <ArrowRight className="h-6 w-6 rotate-90 text-primary" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </Reveal>

                    {/* Visual Flow Summary Bar (Modified to look like a console status) */}
                    <Reveal className="pt-8">
                        <div className="max-w-3xl mx-auto rounded-xl border border-white/5 bg-white/[0.02] p-4 flex flex-wrap items-center justify-center gap-4 text-[10px] font-mono text-muted-foreground/40">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="font-bold text-white/20 mr-2">PIPELINE_FLOW:</span>
                            {(t('about_page.how_it_works.visual_flow', { returnObjects: true }) as string[]).map((node, i, arr) => (
                                <div key={node} className="flex items-center gap-4">
                                    <span className="hover:text-primary transition-colors cursor-default">{node}</span>
                                    {i < arr.length - 1 && <div className="h-px w-4 bg-white/10" />}
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>

                {/* SECTION 6 — CORE CAPABILITIES */}
                <div className="space-y-12">
                    <Reveal className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight">{t('about_page.capabilities.title')}</h2>
                    </Reveal>
                    <div className="flex flex-wrap justify-center gap-4">
                        {(t('about_page.capabilities.items', { returnObjects: true }) as string[]).map((cap, i) => (
                            <Reveal key={i} delay={i * 0.05} className="px-6 py-3 border border-white/10 rounded-full bg-white/[0.05] text-sm font-bold flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                                {cap}
                            </Reveal>
                        ))}
                    </div>
                </div>

                {/* SECTION 7 — WHY IT MATTERS */}
                <div className="bg-foreground text-background rounded-[3rem] p-12 md:p-20 space-y-10">
                    <Reveal>
                        <h2 className="text-4xl font-black tracking-tight">{t('about_page.why_matters.title')}</h2>
                    </Reveal>
                    <div className="grid md:grid-cols-2 gap-8">
                         {(t('about_page.why_matters.items', { returnObjects: true }) as string[]).map((item, i) => (
                            <Reveal key={i} delay={i * 0.1} className="flex items-center gap-4 text-xl font-bold">
                                <div className="h-1 w-8 bg-background/20" />
                                {item}
                            </Reveal>
                        ))}
                    </div>
                </div>

                {/* SECTION 8 — FINAL STATEMENT */}
                <Reveal className="text-center py-20 px-6 border-t border-white/5 space-y-12">
                    <blockquote className="text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
                        "{t('about_page.final_statement')}"
                    </blockquote>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed border-t border-white/5 pt-12">
                        {t('about_page.final_impact_message')}
                    </p>
                </Reveal>

            </div>
        </Shell>
    );
};

export default About;
