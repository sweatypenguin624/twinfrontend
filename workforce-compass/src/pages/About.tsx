import { motion } from "framer-motion";
import {
    Target,
    Zap,
    FlaskConical,
    GitMerge,
    BarChart3,
    BrainCircuit,
    ArrowRight,
    Activity,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Shell } from "@/components/layout/Shell";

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

/* ──────────────────── */
/*  Capability pill row */
/* ──────────────────── */
const capabilities = [
    { icon: FlaskConical, label: "Monte Carlo Simulation", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
    { icon: BrainCircuit, label: "AI Strategic Copilot", color: "text-violet-400 bg-violet-500/10 border-violet-500/20" },
    { icon: BarChart3, label: "Org Risk Analytics", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    { icon: GitMerge, label: "M&A Modeling", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    { icon: Zap, label: "Predictive Intelligence", color: "text-rose-400 bg-rose-500/10 border-rose-500/20" },
    { icon: Target, label: "Budget Strategy", color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
];

/* ─────────────────── */
/*  Principle card     */
/* ─────────────────── */
function PrincipleBig({ number, title, body }: { number: string; title: string; body: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex gap-8 group"
        >
            {/* Number column */}
            <div className="flex flex-col items-center">
                <span className="text-5xl font-black text-foreground/10 leading-none">{number}</span>
                <div className="mt-3 flex-1 w-px bg-border/30" />
            </div>
            {/* Content */}
            <div className="pb-14 pt-1">
                <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">{body}</p>
            </div>
        </motion.div>
    );
}

/* ═══════════════════════════════ */
/*  About page                     */
/* ═══════════════════════════════ */
const About = () => {
    return (
        <Shell>
            <div className="max-w-5xl mx-auto px-8 py-16 space-y-28 pb-28">

                {/* ── HERO HEADER ────────────────────────────────────── */}
                <div className="space-y-6">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground/60">
                            About the Platform
                        </p>
                    </Reveal>
                    <Reveal delay={0.05}>
                        <h1 className="text-4xl font-black tracking-tight md:text-5xl leading-tight">
                            Built for leaders who{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                                can't afford to guess.
                            </span>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="text-muted-foreground max-w-xl leading-relaxed">
                            WorkforceIQ is the world's first enterprise-grade Synthetic Digital Twin Engine for organizations.
                            We give CHROs, CFOs, and strategy executives a deterministic simulation platform to model
                            every major people decision before it's made.
                        </p>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <Link to="/dashboard">
                            <button className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-bold text-background hover:opacity-90 transition-all">
                                Open Command Center
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </button>
                        </Link>
                    </Reveal>
                </div>

                {/* ── CAPABILITY PILLS ───────────────────────────────── */}
                <div className="space-y-6">
                    <Reveal>
                        <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground/60">What's inside</h2>
                    </Reveal>
                    <div className="flex flex-wrap gap-3">
                        {capabilities.map((c, i) => (
                            <motion.div
                                key={c.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.07, duration: 0.4 }}
                                className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold ${c.color}`}
                            >
                                <c.icon className="h-3.5 w-3.5" />
                                {c.label}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ── PRINCIPLES ─────────────────────────────────────── */}
                <div className="space-y-2">
                    <Reveal className="mb-10">
                        <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground/60 mb-8">
                            Our Principles
                        </h2>
                    </Reveal>
                    <PrincipleBig
                        number="01"
                        title="Decisions should be deterministic, not intuitive."
                        body="Every organizational outcome is the result of a chain of structural decisions. WorkforceIQ makes those chains visible, quantifiable, and testable before they become irreversible."
                    />
                    <PrincipleBig
                        number="02"
                        title="Risk is measurable if you model it right."
                        body="Bus factor, attrition cascades, revenue exposure — these aren't unknowable. They're modeling problems. We've built the engine to surface them in seconds, not quarters."
                    />
                    <PrincipleBig
                        number="03"
                        title="AI should recommend, not replace judgment."
                        body="Our Strategic Copilot generates natural-language recommendations grounded in your actual org graph. It informs decisions — the judgment stays with you."
                    />
                </div>

                {/* ── STAT STRIP ─────────────────────────────────────── */}
                <Reveal>
                    <div className="rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm divide-y divide-border/30 md:divide-y-0 md:divide-x md:flex overflow-hidden">
                        {[
                            { value: "35+", label: "Scenario variables" },
                            { value: "12 mo", label: "Forward projection" },
                            { value: "< 2s", label: "Simulation latency" },
                            { value: "100%", label: "Deterministic" },
                        ].map((s) => (
                            <div key={s.label} className="flex-1 px-8 py-7 flex flex-col gap-1 items-center text-center">
                                <span className="text-2xl font-black text-foreground">{s.value}</span>
                                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </Reveal>

                {/* ── FINAL CTA ──────────────────────────────────────── */}
                <Reveal>
                    <div className="rounded-3xl border border-border/40 bg-card/20 p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-2 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-2.5 mb-3">
                                <div className="h-9 w-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                                    <Activity className="h-4 w-4 text-primary" />
                                </div>
                                <span className="font-black text-lg">WorkforceIQ</span>
                            </div>
                            <p className="text-sm text-muted-foreground max-w-sm">
                                The decision intelligence suite enterprise strategy teams trust.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 justify-center">
                            <Link to="/dashboard">
                                <button className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-bold text-background hover:opacity-90 transition-all">
                                    Get Started
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </button>
                            </Link>
                            <Link to="/">
                                <button className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-border/80 transition-all">
                                    Back to Home
                                </button>
                            </Link>
                        </div>
                    </div>
                </Reveal>

            </div>
        </Shell>
    );
};

export default About;
