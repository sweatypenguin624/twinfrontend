import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, FlaskConical, GitCompareArrows, BrainCircuit, Zap, BarChart3, ShieldCheck } from "lucide-react";

/* ────────────────────────────────────────────────── */
/*  Character-by-character stagger for the big title  */
/* ────────────────────────────────────────────────── */
function AnimatedTitle({ text, className }: { text: string; className?: string }) {
    const chars = text.split("");
    return (
        <span className={className} aria-label={text}>
            {chars.map((char, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                        duration: 0.6,
                        delay: 0.3 + i * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                    style={{ whiteSpace: char === " " ? "pre" : "normal" }}
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </span>
    );
}

/* ─────────────────── */
/*  Scroll-reveal card  */
/* ─────────────────── */
function FeatureCard({
    icon: Icon,
    title,
    desc,
    index,
    accent,
}: {
    icon: React.ElementType;
    title: string;
    desc: string;
    index: number;
    accent: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: index * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300"
        >
            <div className={`h-12 w-12 rounded-xl flex items-center justify-center border ${accent}`}>
                <Icon className="h-5 w-5" />
            </div>
            <div className="space-y-2">
                <h3 className="text-base font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-white/50">{desc}</p>
            </div>
        </motion.div>
    );
}

/* ───────────────── */
/*  Stat counter row */
/* ───────────────── */
function Stat({ value, label, index }: { value: string; label: string; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex flex-col items-center gap-1"
        >
            <span className="text-4xl font-black text-white">{value}</span>
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold">{label}</span>
        </motion.div>
    );
}

/* ═══════════════════════════════════════ */
/*  Main landing page component            */
/* ═══════════════════════════════════════ */
export function LandingPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef });

    // subtle parallax on the hero text as user scrolls
    const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -80]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    const features = [
        {
            icon: FlaskConical,
            title: "Scenario Simulation",
            desc: "Run deterministic Monte Carlo simulations to stress-test your workforce structure against volatility, attrition, and budget shocks.",
            accent: "border-blue-500/30 bg-blue-500/10 text-blue-400",
        },
        {
            icon: GitCompareArrows,
            title: "Strategy Comparison",
            desc: "Compare HR strategies side-by-side with quantified profit delta, stability impact, and attrition sensitivity at each decision node.",
            accent: "border-violet-500/30 bg-violet-500/10 text-violet-400",
        },
        {
            icon: BrainCircuit,
            title: "AI Copilot",
            desc: "Get natural-language strategic recommendations from our AI copilot, trained on organizational decision intelligence.",
            accent: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
        },
        {
            icon: BarChart3,
            title: "Org Analytics",
            desc: "Surface structural fragility, bus-factor risk rankings, and revenue exposure maps across your entire org graph in real time.",
            accent: "border-amber-500/30 bg-amber-500/10 text-amber-400",
        },
        {
            icon: Zap,
            title: "Predictive Intelligence",
            desc: "12-month forward projections for attrition, revenue impact, and workforce stability using live org graph data.",
            accent: "border-rose-500/30 bg-rose-500/10 text-rose-400",
        },
        {
            icon: ShieldCheck,
            title: "M&A Modeling",
            desc: "Simulate organizational mergers, identify role redundancies, and predict synergy execution risk before signing.",
            accent: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
        },
    ];

    const stats = [
        { value: "35+", label: "Scenario variables" },
        { value: "12mo", label: "Forward projection" },
        { value: "< 2s", label: "Simulation latency" },
        { value: "100%", label: "Deterministic" },
    ];

    return (
        <div ref={containerRef} className="relative bg-black text-white overflow-x-hidden">

            {/* ─── HERO ─── */}
            <section className="relative flex min-h-screen flex-col items-center justify-center px-6 overflow-hidden">
                {/* Background glow */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[120px]" />
                </div>

                {/* Subtle grid */}
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />

                <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 flex flex-col items-center text-center gap-8">
                    {/* Eyebrow */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 backdrop-blur-sm"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                        Workforce Decision Intelligence
                    </motion.div>

                    {/* Big animated name */}
                    <h1 className="text-6xl font-black tracking-tight md:text-8xl lg:text-[9rem] leading-none">
                        <AnimatedTitle text="Workforce Digital Twin" />
                    </h1>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.0 }}
                        className="max-w-lg text-base text-white/50 leading-relaxed md:text-lg"
                    >
                        Simulate. Compare. Decide with clarity.
                        <br />
                        The enterprise-grade AI suite for strategic workforce decisions.
                    </motion.p>

                    {/* CTA row */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.2 }}
                        className="flex items-center gap-4 flex-wrap justify-center"
                    >
                        <Link to="/dashboard">
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.97 }}
                                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-8 py-3.5 text-sm font-bold text-black transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                            >
                                Launch Command Center
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </motion.button>
                        </Link>
                        <Link to="/about">
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10"
                            >
                                Learn more
                            </motion.button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Scroll cue */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-10 flex flex-col items-center gap-2 text-white/30"
                >
                    <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">Scroll to explore</span>
                    <motion.div
                        animate={{ y: [0, 6, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <ArrowDown className="h-4 w-4" />
                    </motion.div>
                </motion.div>
            </section>

            {/* ─── DIVIDER: "What it does" ─── */}
            <section className="relative py-24 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto max-w-2xl space-y-4"
                >
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30">The Platform</p>
                    <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                        Every tool your org needs to{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
                            de-risk decisions
                        </span>
                    </h2>
                    <p className="text-sm text-white/50 leading-relaxed">
                        Workforce Digital Twin gives enterprise leaders a real-time simulation engine, AI-powered recommendations,
                        and deep org analytics — all in one decision suite.
                    </p>
                </motion.div>
            </section>

            {/* ─── FEATURES GRID ─── */}
            <section className="pb-24 px-6">
                <div className="mx-auto max-w-5xl grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((f, i) => (
                        <FeatureCard key={f.title} {...f} index={i} />
                    ))}
                </div>
            </section>

            {/* ─── STATS STRIP ─── */}
            <section className="border-y border-white/[0.06] py-16 px-6">
                <div className="mx-auto max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-10">
                    {stats.map((s, i) => (
                        <Stat key={s.label} {...s} index={i} />
                    ))}
                </div>
            </section>

            {/* ─── CTA FOOTER ─── */}
            <section className="py-32 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto max-w-xl space-y-6"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                        Ready to lead with clarity?
                    </h2>
                    <p className="text-sm text-white/50 leading-relaxed">
                        Join forward-thinking organizations using Workforce Digital Twin to model, predict, and de-risk every major people decision.
                    </p>
                    <Link to="/dashboard">
                        <motion.button
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            className="group inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-sm font-bold text-black transition-all hover:shadow-[0_0_60px_rgba(255,255,255,0.15)]"
                        >
                            Open Command Center
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </motion.button>
                    </Link>
                </motion.div>
            </section>

        </div>
    );
}
