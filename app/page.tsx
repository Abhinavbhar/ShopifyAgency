"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ─── TYPES ───────────────────────────────────────────────────
interface BenefitItem {
  icon: string;
  title: string;
  desc: string;
}

interface ProcessStep {
  number: string;
  title: string;
  desc: string;
}

interface FAQItem {
  q: string;
  a: string;
}

// ─── HOOK: Intersection Observer ─────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── HOOK: Animated counter ──────────────────────────────────
function useCounter(target: number, duration = 1800, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      setVal(Math.round(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return val;
}

// ─── SVG ICONS ───────────────────────────────────────────────
const IconRocket = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.37 14.63a2 2 0 1 1-2.83-2.83l6.59-6.59a11 11 0 0 1 2.12 13.42z"/><path d="m5.8 15.6-3.2 2.8 2.4.8.8 2.4 2.8-3.2"/><path d="M12.46 18.28a5 5 0 0 0 3.54-3.54"/>
  </svg>
);
const IconMobile = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
  </svg>
);
const IconPalette = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><line x1="2" y1="12" x2="22" y2="12"/>
  </svg>
);
const IconTrend = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
  </svg>
);
const IconShield = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>
  </svg>
);
const IconCheck = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IconChevron = ({ open }: { open: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}>
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

// ─── DATA ────────────────────────────────────────────────────
const benefits: BenefitItem[] = [
  { icon: "rocket", title: "Faster Load Times", desc: "Strip bloat and unnecessary scripts. Mobile-first performance baked in from day one." },
  { icon: "mobile", title: "Better Mobile Experience", desc: "Designed mobile-first, not reluctantly adapted from desktop layouts." },
  { icon: "palette", title: "Unique Brand Experience", desc: "No more looking like every other Shopify store on the feed." },
  { icon: "trend", title: "Higher Conversion Rates", desc: "Streamlined layouts, frictionless flow, and interactions that actually close sales." },
  { icon: "shield", title: "Zero Payment Risk", desc: "Checkout, payments, and orders remain fully Shopify-hosted. Nothing risky changes." },
];

const steps: ProcessStep[] = [
  { number: "01", title: "Free Audit", desc: "I analyze your store's speed, UX, and conversion leaks — no strings attached." },
  { number: "02", title: "Strategy", desc: "We decide exactly what to improve and what to leave alone. No wasted effort." },
  { number: "03", title: "Build", desc: "Custom frontend designed, built, and tested for your brand and audience." },
  { number: "04", title: "Launch", desc: "Goes live on your same Shopify backend. Zero downtime, zero disruption." },
];

const faqs: FAQItem[] = [
  { q: 'Why not just use a better Shopify theme?', a: 'Themes are built for everyone — meaning they optimize for no one. A custom frontend is built specifically for your customers, your brand, and your conversion goals. The performance and flexibility difference is dramatic.' },
  { q: 'Is this safe for my store?', a: 'Completely. Shopify stays as your backend — products, orders, payments, admin — all untouched. I only build the layer your customers see. Your business operations don\'t change at all.' },
  { q: 'Will this actually improve my sales?', a: 'Speed and UX are the two biggest conversion levers you have. Every second of load time shaved off directly impacts bounce rate and purchase completion. I focus on measurable outcomes, not buzzwords.' },
  { q: 'Can my team still manage products?', a: 'Nothing changes in your Shopify admin. Your team adds products, edits inventory, and manages orders exactly the same way they always have.' },
  { q: 'How long does it take?', a: 'Most projects take 2–4 weeks from audit to launch, depending on scope. We\'ll nail down the timeline during the free audit so there are no surprises.' },
];

const included = [
  "Custom Shopify frontend (desktop + mobile)",
  "Speed & performance optimization",
  "SEO-friendly structure & markup",
  "Clean, scalable UI components",
  "Full Shopify API integration",
  "Secure checkout redirect to Shopify",
  "Deployment + technical documentation",
];

// ─── COMPONENTS ──────────────────────────────────────────────

// Animated gradient orb background
function Orb({ style }: { style: React.CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        borderRadius: "50%",
        filter: "blur(100px)",
        pointerEvents: "none",
        opacity: 0.35,
        ...style,
      }}
    />
  );
}

// Speed meter ring in hero
function SpeedRing() {
  const { ref, inView } = useInView(0.3);
  const score = useCounter(94, 2200, inView);
  const circumference = 2 * Math.PI * 54;
  const progress = inView ? (score / 100) * circumference : 0;

  return (
    <div ref={ref} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48 }}>
      {/* Ring */}
      <div style={{ position: "relative", width: 160, height: 160 }}>
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="80" cy="80" r="54" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
          <circle
            cx="80" cy="80" r="54" fill="none"
            stroke="url(#ringGrad)" strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(0.16, 1, 0.3, 1)" }}
          />
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 38, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{score}</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: 2, marginTop: 4 }}>Score</span>
        </div>
      </div>

      {/* Labels */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {[
          { label: "Load Time", val: "0.8s", sub: "was 4.2s" },
          { label: "Core Web Vitals", val: "Pass", sub: "all metrics" },
          { label: "Mobile Score", val: "96", sub: "up from 41" },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(20px)", transition: `opacity 0.6s ease ${0.3 + i * 0.15}s, transform 0.6s ease ${0.3 + i * 0.15}s` }}>
            <div style={{ width: 3, height: 36, borderRadius: 2, background: "linear-gradient(180deg, #00e5ff, #7c3aed)" }} />
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, fontWeight: 600, color: "#fff" }}>{item.val}</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{item.sub}</span>
              </div>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: 1.5 }}>{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Floating sticky CTA bar
function FloatingCTA({ visible }: { visible: boolean }) {
  return (
    <div style={{
      position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
      zIndex: 100,
      opacity: visible ? 1 : 0,
      transform: `translateX(-50%) translateY(${visible ? 0 : 30}px)`,
      transition: "opacity 0.4s ease, transform 0.4s ease",
      pointerEvents: visible ? "auto" : "none",
    }}>
      <div style={{
        background: "rgba(10,10,15,0.85)", backdropFilter: "blur(24px)",
        border: "1px solid rgba(0,229,255,0.2)", borderRadius: 50,
        padding: "14px 32px 14px 24px", display: "flex", alignItems: "center", gap: 18,
        boxShadow: "0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,229,255,0.08)",
      }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#00e5ff", boxShadow: "0 0 10px #00e5ff" }} />
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>
          Your store might be losing sales right now.
        </span>
        <button onClick={() => document.getElementById("audit-form")?.scrollIntoView({ behavior: "smooth" })}
          style={{ background: "linear-gradient(135deg, #00e5ff, #7c3aed)", border: "none", borderRadius: 24, padding: "10px 22px", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", letterSpacing: 0.3 }}>
          Get Free Audit →
        </button>
      </div>
    </div>
  );
}

// Section reveal wrapper
function Reveal({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const { ref, inView } = useInView(0.12);
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

// ─── MAIN PAGE ───────────────────────────────────────────────
export default function Page() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [showFloatingCTA, setShowFloatingCTA] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // Show floating CTA after scrolling past hero
  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current) {
        setShowFloatingCTA(window.scrollY > heroRef.current.offsetHeight * 0.7);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToAudit = useCallback(() => {
    document.getElementById("audit-form")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div style={{ background: "#0a0a0f", color: "#fff", fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet" />

      {/* ── NAV ──────────────────────────────────────────── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(10,10,15,0.7)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #00e5ff, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "#fff" }}>SwiftStore</span>
        </div>
        <button onClick={scrollToAudit} style={{ background: "transparent", border: "1px solid rgba(0,229,255,0.4)", borderRadius: 24, padding: "9px 22px", color: "#00e5ff", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer", letterSpacing: 0.3 }}>
          Free Audit
        </button>
      </nav>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section ref={heroRef} style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", textAlign: "center", overflow: "hidden" }}>
        {/* Background orbs */}
        <Orb style={{ width: 600, height: 600, background: "#00e5ff", top: "-200px", left: "-150px" }} />
        <Orb style={{ width: 500, height: 500, background: "#7c3aed", bottom: "-100px", right: "-100px" }} />
        <Orb style={{ width: 300, height: 300, background: "#06b6d4", top: "40%", left: "60%" }} />

        {/* Noise overlay */}
        <div
  style={{
    position: "absolute",
    inset: 0,
    opacity: 0.03,
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
    backgroundSize: "256px 256px",
    pointerEvents: "none",
  }}
/>


        {/* Badge */}
        <div style={{ position: "relative", zIndex: 1, display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.2)", borderRadius: 40, padding: "8px 18px", marginBottom: 32 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00e5ff", boxShadow: "0 0 8px #00e5ff" }} />
          <span style={{ fontSize: 13, fontWeight: 500, color: "#00e5ff", letterSpacing: 0.5 }}>Shopify Performance Specialists</span>
        </div>

        {/* Headline */}
        <h1 style={{ position: "relative", zIndex: 1, fontFamily: "'Playfair Display', serif", fontSize: "clamp(42px, 7vw, 74px)", fontWeight: 800, lineHeight: 1.08, color: "#fff", maxWidth: 820, margin: "0 auto 20px" }}>
          Turn Your Slow Shopify Store Into a{" "}
          <span style={{ background: "linear-gradient(135deg, #00e5ff 0%, #7c3aed 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Lightning-Fast
          </span>{" "}
          Storefront
        </h1>

        {/* Sub */}
        <p style={{ position: "relative", zIndex: 1, fontSize: 18, color: "rgba(255,255,255,0.5)", maxWidth: 600, margin: "0 auto 48px", lineHeight: 1.6, fontWeight: 400 }}>
          Custom frontends that load faster, look premium, and convert more visitors — without touching your checkout or backend.
        </p>

        {/* Hero CTA */}
        <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 80 }}>
          <button onClick={scrollToAudit} style={{ background: "linear-gradient(135deg, #00e5ff, #7c3aed)", border: "none", borderRadius: 32, padding: "16px 36px", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 30px rgba(0,229,255,0.3)", letterSpacing: 0.3 }}>
            Get a Free Speed & Conversion Audit →
          </button>
          <button onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 32, padding: "16px 28px", color: "rgba(255,255,255,0.7)", fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500, cursor: "pointer" }}>
            See How It Works
          </button>
        </div>

        {/* Speed ring proof */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <SpeedRing />
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────── */}
      <section style={{ padding: "32px 24px", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 2, fontWeight: 500 }}>Trusted by</span>
          {["Modern D2C", "Ad-Scale Brands", "Performance Teams", "Growth Founders"].map((b, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 6, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }} />
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>{b}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── THE PROBLEM ──────────────────────────────────── */}
      <section style={{ padding: "120px 24px", position: "relative" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Reveal>
            <span style={{ display: "inline-block", fontSize: 12, color: "#00e5ff", textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, marginBottom: 16 }}>The Problem</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, lineHeight: 1.15, color: "#fff", maxWidth: 680, marginBottom: 48 }}>
              Your Shopify Store Isn't Broken.<br />
              <span style={{ color: "rgba(255,255,255,0.35)" }}>But It's Holding You Back.</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {[
              { text: "Slow on mobile — especially on ads traffic", bad: true },
              { text: "Heavy with apps that bloat load times", bad: true },
              { text: "Hard to customize without breaking things", bad: true },
              { text: "Stuck with generic, forgettable layouts", bad: true },
            ].map((item, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "24px", display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "#ef4444", fontSize: 16 }}>✕</span>
                  </div>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.5, margin: 0 }}>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div style={{ marginTop: 40, padding: "20px 28px", background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: 14, display: "inline-flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 20 }}>⚡</span>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", margin: 0 }}>
                Every extra second of load time <strong style={{ color: "#fff" }}>costs you sales</strong> — especially from paid ads. And no, installing another app won't fix that.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── THE SOLUTION (How It Works) ──────────────────── */}
      <section id="how-it-works" style={{ padding: "120px 24px", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", pointerEvents: "none", overflow: "hidden" }}>
          <Orb style={{ width: 400, height: 400, background: "#7c3aed", top: "20%", opacity: 0.15 }} />
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <Reveal>
            <span style={{ display: "inline-block", fontSize: 12, color: "#00e5ff", textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, marginBottom: 16 }}>The Solution</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, lineHeight: 1.15, color: "#fff", marginBottom: 16 }}>
              A Custom Frontend<br />Built On Top of Shopify
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.45)", maxWidth: 560, marginBottom: 64, lineHeight: 1.6 }}>
              I don't replace Shopify. I upgrade what your customers actually see — while everything behind the scenes stays exactly the same.
            </p>
          </Reveal>

          {/* Architecture diagram */}
          <Reveal delay={0.2}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              {[
                { label: "Custom Frontend", sub: "Speed · Design · UX", highlight: true },
                { label: "Shopify Backend", sub: "Products · Orders · Payments", highlight: false },
                { label: "Shopify Checkout", sub: "Secure · Trusted · Unchanged", highlight: false },
                { label: "Your Admin", sub: "Same dashboard · No changes", highlight: false },
              ].map((item, i) => (
                <div key={i} style={{
                  background: item.highlight ? "linear-gradient(135deg, rgba(0,229,255,0.12), rgba(124,58,237,0.12))" : "rgba(255,255,255,0.03)",
                  border: item.highlight ? "1px solid rgba(0,229,255,0.3)" : "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 16, padding: "28px 22px", textAlign: "center",
                  position: "relative",
                }}>
                  {item.highlight && <div style={{ position: "absolute", top: -1, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, #00e5ff, #7c3aed)", fontSize: 10, fontWeight: 600, color: "#fff", padding: "3px 14px", borderRadius: "0 0 8px 8px", textTransform: "uppercase", letterSpacing: 1.5 }}>What I Build</div>}
                  <div style={{ fontSize: 22, marginBottom: 10 }}>{["🚀", "📦", "🔒", "⚙️"][i]}</div>
                  <div style={{ fontWeight: 600, fontSize: 15, color: "#fff", marginBottom: 4 }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{item.sub}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── BENEFITS ─────────────────────────────────────── */}
      <section style={{ padding: "120px 24px", background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.015) 50%, transparent)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Reveal>
            <span style={{ display: "inline-block", fontSize: 12, color: "#00e5ff", textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, marginBottom: 16 }}>Why Custom</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, lineHeight: 1.15, color: "#fff", marginBottom: 64 }}>
              Why Custom Frontends<br />Convert Better
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {benefits.map((b, i) => {
              const icons: Record<string, React.ReactNode> = { rocket: <IconRocket />, mobile: <IconMobile />, palette: <IconPalette />, trend: <IconTrend />, shield: <IconShield /> };
              return (
                <Reveal key={i} delay={0.08 * i}>
                  <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "32px 28px", height: "100%", display: "flex", flexDirection: "column", transition: "border-color 0.3s ease, background 0.3s ease", cursor: "default" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,229,255,0.3)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(0,229,255,0.04)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)"; }}
                  >
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15))", border: "1px solid rgba(0,229,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "#00e5ff", marginBottom: 20 }}>
                      {icons[b.icon]}
                    </div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 10 }}>{b.title}</h3>
                    <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, margin: 0, flex: 1 }}>{b.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHO THIS IS FOR ──────────────────────────────── */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <Reveal>
            <span style={{ display: "inline-block", fontSize: 12, color: "#00e5ff", textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, marginBottom: 16 }}>Ideal Client</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#fff", marginBottom: 48 }}>
              This Is Perfect For You If…
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { text: "You're already selling on Shopify", good: true },
              { text: "You run ads or plan to scale", good: true },
              { text: "Mobile traffic is a big chunk of your visits", good: true },
              { text: "Your site feels slow or limited", good: true },
              { text: "You want a premium, branded experience", good: true },
              { text: "Brand-new or hobby store", good: false },
            ].map((item, i) => (
              <Reveal key={i} delay={0.07 * i}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, background: item.good ? "rgba(34,197,94,0.06)" : "rgba(239,68,68,0.06)", border: `1px solid ${item.good ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)"}`, borderRadius: 12, padding: "16px 20px" }}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: item.good ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: item.good ? "#22c55e" : "#ef4444", flexShrink: 0 }}>
                    {item.good ? <IconCheck /> : <IconX />}
                  </div>
                  <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{item.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ──────────────────────────────── */}
      <section style={{ padding: "100px 24px", background: "linear-gradient(180deg, transparent, rgba(124,58,237,0.04) 50%, transparent)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <Reveal>
              <span style={{ display: "inline-block", fontSize: 12, color: "#00e5ff", textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, marginBottom: 16 }}>Deliverables</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#fff", marginBottom: 20, lineHeight: 1.2 }}>
                What's Included<br /><span style={{ color: "rgba(255,255,255,0.35)" }}>in Every Project</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, marginBottom: 0 }}>
                No plugins. No bloated themes. Just a fast, focused storefront built to convert.
              </p>
            </Reveal>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {included.map((item, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "16px 20px" }}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: "linear-gradient(135deg, rgba(0,229,255,0.2), rgba(124,58,237,0.2))", display: "flex", alignItems: "center", justifyContent: "center", color: "#00e5ff", flexShrink: 0 }}>
                    <IconCheck />
                  </div>
                  <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────── */}
      <section style={{ padding: "120px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Reveal>
            <span style={{ display: "inline-block", fontSize: 12, color: "#00e5ff", textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, marginBottom: 16 }}>How It Works</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, color: "#fff", marginBottom: 64 }}>
              Simple. Low-Risk.<br /><span style={{ color: "rgba(255,255,255,0.35)" }}>No Disruption.</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, position: "relative" }}>
            {/* Connector line */}
            <div style={{ position: "absolute", top: 48, left: "12.5%", right: "12.5%", height: 2, background: "linear-gradient(90deg, #00e5ff, #7c3aed, rgba(255,255,255,0.1))", borderRadius: 1, zIndex: 0 }} />

            {steps.map((s, i) => (
              <Reveal key={i} delay={0.12 * i}>
                <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
                  <div style={{ width: 80, height: 80, borderRadius: "50%", background: i === 0 ? "linear-gradient(135deg, #00e5ff, #7c3aed)" : "rgba(255,255,255,0.05)", border: i !== 0 ? "2px solid rgba(255,255,255,0.1)" : "none", margin: "0 auto 24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 20, fontWeight: 700, color: "#fff" }}>{s.number}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, margin: 0, padding: 8 }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────── */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <span style={{ display: "inline-block", fontSize: 12, color: "#00e5ff", textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, marginBottom: 16 }}>Pricing</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#fff", marginBottom: 24 }}>
              Transparent & Project-Based
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: "48px 40px" }}>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, margin: "0 0 28px" }}>
                Every project is scoped to your specific needs. Pricing depends on the number of pages, design complexity, and performance goals — no hidden fees, no surprise invoices.
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap", marginBottom: 32 }}>
                {[
                  { label: "Pages", val: "Custom" },
                  { label: "Timeline", val: "2–4 wks" },
                  { label: "Support", val: "Included" },
                ].map((item, i) => (
                  <div key={i} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 700, color: "#fff" }}>{item.val}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: 1.5, marginTop: 4 }}>{item.label}</div>
                  </div>
                ))}
              </div>
              <button onClick={scrollToAudit} style={{ background: "linear-gradient(135deg, #00e5ff, #7c3aed)", border: "none", borderRadius: 28, padding: "14px 32px", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 24px rgba(0,229,255,0.25)" }}>
                Start With a Free Audit →
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section style={{ padding: "100px 24px", background: "linear-gradient(180deg, transparent, rgba(0,229,255,0.03) 50%, transparent)" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <Reveal>
            <span style={{ display: "inline-block", fontSize: 12, color: "#00e5ff", textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, marginBottom: 16 }}>Questions</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#fff", marginBottom: 48 }}>
              Frequently Asked
            </h2>
          </Reveal>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={0.06 * i}>
                <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${faqOpen === i ? "rgba(0,229,255,0.25)" : "rgba(255,255,255,0.07)"}`, borderRadius: 16, overflow: "hidden", transition: "border-color 0.3s ease" }}>
                  <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ width: "100%", background: "none", border: "none", padding: "22px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left", gap: 16 }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#fff" }}>{faq.q}</span>
                    <span style={{ color: "rgba(255,255,255,0.4)", flexShrink: 0 }}><IconChevron open={faqOpen === i} /></span>
                  </button>
                  <div style={{ overflow: "hidden", maxHeight: faqOpen === i ? 200 : 0, transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1)" }}>
                    <p style={{ padding: "0 24px 22px", fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, margin: 0 }}>{faq.a}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section id="audit-form" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
        <Orb style={{ width: 500, height: 500, background: "#00e5ff", top: "-150px", left: "50%", transform: "translateX(-50%)", opacity: 0.18 }} />
        <Orb style={{ width: 300, height: 300, background: "#7c3aed", bottom: "-80px", right: "-60px", opacity: 0.2 }} />

        <div style={{ maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 1, textAlign: "center" }}>
          <Reveal>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.2)", borderRadius: 40, padding: "8px 18px", marginBottom: 24 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00e5ff", boxShadow: "0 0 8px #00e5ff" }} />
              <span style={{ fontSize: 13, fontWeight: 500, color: "#00e5ff" }}>Free — No Obligations</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: 16 }}>
              Want to See What's<br />Slowing Your Store Down?
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.45)", maxWidth: 520, margin: "0 auto 48px", lineHeight: 1.6 }}>
              I'll review your store and show you exactly what's hurting performance, what's costing conversions, and whether a custom frontend is worth it. No pressure. No sales tricks.
            </p>
          </Reveal>

          {/* Email form */}
          <Reveal delay={0.2}>
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: "40px 36px" }}>
              <EmailForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer style={{ padding: "40px 24px", borderTop: "1px solid rgba(255,255,255,0.06)", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "linear-gradient(135deg, #00e5ff, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: "#fff" }}>SwiftStore</span>
        </div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.25)", margin: 0 }}>© 2025 SwiftStore. All rights reserved. Built for brands that refuse to be slow.</p>
      </footer>

      {/* Floating CTA */}
      <FloatingCTA visible={showFloatingCTA} />
    </div>
  );
}

// ─── EMAIL FORM ──────────────────────────────────────────────
function EmailForm() {
  const [email, setEmail] = useState("");
  const [url, setUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && url) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg, #00e5ff, #7c3aed)", margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IconCheck />
        </div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#fff", marginBottom: 8 }}>You're on the list!</h3>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", margin: 0 }}>I'll reach out within 24 hours with your personalized speed & conversion audit.</p>
      </div>
    );
  }

  return (
    <div>
      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 24, textAlign: "center" }}>
        Drop your store URL and email — I'll send back a full breakdown within 24 hours.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          type="url" placeholder="https://yourstore.com"
          value={url} onChange={e => setUrl(e.target.value)}
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "14px 18px", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: "none", transition: "border-color 0.2s" }}
          onFocus={e => (e.target as HTMLInputElement).style.borderColor = "rgba(0,229,255,0.4)"}
          onBlur={e => (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.12)"}
        />
        <input
          type="email" placeholder="you@email.com"
          value={email} onChange={e => setEmail(e.target.value)}
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "14px 18px", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: "none", transition: "border-color 0.2s" }}
          onFocus={e => (e.target as HTMLInputElement).style.borderColor = "rgba(0,229,255,0.4)"}
          onBlur={e => (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.12)"}
        />
        <button onClick={handleSubmit} style={{ background: "linear-gradient(135deg, #00e5ff, #7c3aed)", border: "none", borderRadius: 12, padding: "15px", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 24px rgba(0,229,255,0.25)", marginTop: 4 }}>
          Get My Free Audit →
        </button>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", textAlign: "center", margin: "8px 0 0" }}>
          No spam. No commitment. Just honest, actionable feedback on your store.
        </p>
      </div>
    </div>
  );
}