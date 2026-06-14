import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Brain, FileCheck2, CalendarDays, Languages, ShieldCheck,
  Sparkles, Target, Trophy, Heart,
} from "lucide-react";
import { GlassCard, MasteryBar, MagneticButton } from "@/components/vidya/ui-bits";
import { useCursorSpotlight, useReveal, useCountUp } from "@/hooks/use-cursor-spotlight";
import { useStudent } from "@/context/StudentContext";

export const Route = createFileRoute("/")(({
  head: () => ({
    meta: [
      { title: "VidyaAI — AI-Powered Learning Companion for Bharat" },
      { name: "description", content: "Personalised AI tutor, study planner, and rubric-aware feedback for Indian students. Learn in Hindi, Telugu, Tamil, Bengali and more." },
      { property: "og:title", content: "VidyaAI — Learn Smarter in Your Language" },
      { property: "og:description", content: "AI-powered EdTech platform built for every Indian student." },
    ],
  }),
  component: Landing,
}));

const cyclingWords = ["In Your Language.", "At Your Pace.", "With AI Mastery."];

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handler = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setProgress((scrollTop / (scrollHeight - clientHeight)) * 100);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[99999] bg-white/5">
      <div
        className="h-full bg-gradient-to-r from-primary to-primary-glow transition-none"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function Landing() {
  useCursorSpotlight();
  useReveal();
  const { isSignedIn } = useStudent();
  const getStartedPath = isSignedIn ? "/dashboard" : "/signin";
  const [wordIdx, setWordIdx] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setWordIdx((w) => (w + 1) % cyclingWords.length), 2400);
    return () => clearInterval(i);
  }, []);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleCardMouseMove = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) scale(1.02)`;
    el.style.transition = "transform 0.1s linear";
  };
  const handleCardMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)";
    el.style.transition = "transform 0.6s cubic-bezier(0.34,1.56,0.64,1)";
  };

  return (
    <div className="min-h-screen cursor-spotlight grain relative overflow-hidden animate-page-landing">
      <ScrollProgressBar />
      <StarField />
      {/* Floating orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -bottom-40 -left-40 w-[700px] h-[700px] rounded-full bg-primary/15 blur-3xl animate-drift" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-3xl animate-drift" style={{ animationDelay: "-12s" }} />
      </div>

      {/* Nav */}
      <nav className="relative z-20 flex items-center gap-12 px-6 lg:px-12 py-5">
        <Link to="/" className="flex items-center gap-2">
          <span className="relative w-2.5 h-2.5">
            <span className="absolute inset-0 rounded-full bg-primary animate-pulse-glow" />
            <span className="relative block w-2.5 h-2.5 rounded-full bg-primary" />
          </span>
          <span className="font-display font-bold text-2xl">VidyaAI</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-primary transition">Features</a>
          <a href="#how" className="hover:text-primary transition">How It Works</a>
          <a href="#languages" className="hover:text-primary transition">Languages</a>
          <a href="#pricing" className="hover:text-primary transition">Pricing</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative px-6 lg:px-12 pt-12 pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-medium shimmer-border">
              <Sparkles className="w-3 h-3" /> AI-Powered Learning for Bharat
            </div>
            <h1 className="mt-6 font-display font-extrabold text-5xl lg:text-7xl leading-[1.05]">
              Learn Smarter.<br />
              <span key={wordIdx} className="text-gradient-orange inline-block animate-word-flip">
                {cyclingWords[wordIdx]}
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              VidyaAI is your personalised AI tutor, study planner, and feedback coach — available in Hindi, Telugu, Tamil, Bengali, and more. Built for every Indian student.
            </p>
            <div className="mt-8">
              <Link to={getStartedPath} className="inline-block rounded-full">
                <MagneticButton as="div" className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-6 py-3 font-semibold hover:bg-primary-glow transition cursor-pointer btn-shine clay-btn">
                  {isSignedIn ? "Go to Dashboard" : "Start Learning Free"} <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["🎓 50,000+ students", "📚 12 Indian languages", "⭐ 4.9/5 rating"].map((t) => (
                <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-border text-muted-foreground hover-lift clay-badge">{t}</span>
              ))}
            </div>
          </div>

          {/* Hero card */}
          <div ref={cardRef} onMouseMove={handleCardMouseMove} onMouseLeave={handleCardMouseLeave} className="relative reveal" style={{ transformStyle: "preserve-3d" }}>
            <GlassCard glow className="relative" noTilt>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold">AI Concept Coach</div>
                  <div className="text-[11px] text-muted-foreground">Physics · हिंदी</div>
                </div>
                <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-[var(--success)]/15 text-[var(--success)]">Online</span>
              </div>

              <div className="bg-primary/15 border border-primary/30 rounded-2xl rounded-tr-sm p-3 ml-8 mb-3 text-sm">
                Explain photosynthesis in Hindi
              </div>
              <div className="bg-white/5 border border-border rounded-2xl rounded-tl-sm p-4 mr-8">
                <div className="text-sm leading-relaxed">
                  प्रकाश संश्लेषण (Photosynthesis) वह प्रक्रिया है जिसमें पौधे सूर्य के प्रकाश से अपना भोजन बनाते हैं। 🌱
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Hint 1", "Hint 2", "Full Explanation"].map((h) => (
                    <span key={h} className="text-[11px] px-2.5 py-1 rounded-full border border-primary/30 text-primary bg-primary/5">{h}</span>
                  ))}
                </div>
              </div>
            </GlassCard>

            {[
              { t: "✓ Mastery: 78%", pos: "-top-4 -left-4", delay: "0s" },
              { t: "🔔 Study reminder set", pos: "top-4 -right-6", delay: "-2s" },
              { t: "📝 Feedback ready", pos: "-bottom-4 left-10", delay: "-4s" },
              { t: "🌐 Telugu available", pos: "bottom-12 -right-4", delay: "-6s" },
            ].map((b) => (
              <div
                key={b.t}
                className={`absolute ${b.pos} text-xs glass px-3 py-1.5 animate-float`}
                style={{ animationDelay: b.delay }}
              >
                {b.t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative px-6 lg:px-12 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="font-display font-bold text-4xl lg:text-5xl">Everything you need to excel</h2>
            <p className="mt-4 text-muted-foreground text-lg">Five intelligent systems working together for your success</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard
              icon={Brain} title="AI Concept Coach"
              desc="Step-by-step hints that build understanding, not dependence. Track mastery per topic."
              footer={<MasteryBar value={72} />}
              delay="0ms"
            />
            <FeatureCard
              icon={FileCheck2} title="Rubric-Aware Feedback"
              desc="Instant, detailed feedback on essays, code, presentations, and lab reports — aligned to your rubric."
              footer={
                <div className="space-y-2 text-xs">
                  {[["Content", 88], ["Structure", 91], ["Originality", 95]].map(([l, v]) => (
                    <div key={l as string} className="flex items-center gap-2">
                      <span className="w-20 text-muted-foreground">{l}</span>
                      <MasteryBar value={v as number} color="var(--success)" />
                      <span className="w-8 text-right">{v}%</span>
                    </div>
                  ))}
                </div>
              }
              delay="80ms"
            />
            <FeatureCard
              icon={CalendarDays} title="Spaced Repetition Planner"
              desc="Science-backed scheduling. Know exactly what to revise and when. Exam readiness updated daily."
              footer={
                <div className="grid grid-cols-12 gap-1">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div key={i} className="aspect-square rounded-sm" style={{
                      background: `rgba(255,107,43,${0.1 + (Math.sin(i) + 1) * 0.25})`
                    }} />
                  ))}
                </div>
              }
              delay="160ms"
            />
            <FeatureCard
              icon={Languages} title="12 Indian Languages"
              desc="Study in Hindi, Telugu, Tamil, Bengali, Marathi, Kannada, Gujarati, and more. Voice input supported."
              footer={
                <div className="overflow-hidden">
                  <div className="flex gap-2 animate-marquee whitespace-nowrap">
                    {["हिंदी","తెలుగు","தமிழ்","বাংলা","मराठी","ಕನ್ನಡ","ગુજરાતી","हिंदी","తెలుగు","தமிழ்","বাংলা","मराठी"].map((s, i) => (
                      <span key={i} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-border">{s}</span>
                    ))}
                  </div>
                </div>
              }
              delay="240ms"
            />
            <FeatureCard
              icon={ShieldCheck} title="Academic Integrity Suite"
              desc="Originality checker, citation generator, and anti-cheat design baked in from day one."
              footer={
                <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-[var(--success)]/15 text-[var(--success)] border border-[var(--success)]/30">
                  ✓ 98.3% originality
                </span>
              }
              delay="320ms"
            />
            <FeatureCard
              icon={Sparkles} title="Personalised Insights"
              desc="VidyaAI learns how you learn — best study times, weak areas, ideal pace — and adapts continuously."
              footer={<div className="text-xs text-muted-foreground">"You learn 23% faster at 7 PM"</div>}
              delay="400ms"
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="relative px-6 lg:px-12 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="font-display font-bold text-4xl lg:text-5xl">How VidyaAI works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] border-t-2 border-dashed border-primary/40" />
            {[
              { icon: Target, title: "1. Tell us your goal", desc: "Pick your class, exam, and target subjects. VidyaAI maps your syllabus instantly." },
              { icon: Sparkles, title: "2. VidyaAI builds your plan", desc: "An adaptive plan in your language with daily revisions, AI sessions, and tests." },
              { icon: Trophy, title: "3. Learn, get feedback, master", desc: "Practice, get rubric-aware feedback, level up mastery. Track real progress." },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="reveal relative">
                  <GlassCard className="text-center hover:scale-[1.03] transition-transform">
                    <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mb-4 relative z-10">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display font-bold text-xl">{s.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{s.desc}</p>
                  </GlassCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section id="languages" className="relative px-6 lg:px-12 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="font-display font-bold text-4xl lg:text-5xl">Learn in your mother tongue</h2>
            <p className="mt-4 text-muted-foreground">VidyaAI speaks your language — literally.</p>
          </div>
          <div className="overflow-hidden mask-fade py-4">
            <div className="flex gap-3 animate-marquee whitespace-nowrap">
              {[..."Hindi,Telugu,Tamil,Bengali,Marathi,Kannada,Gujarati,Odia,Punjabi,Malayalam,Assamese,Urdu".split(","), ..."Hindi,Telugu,Tamil,Bengali,Marathi,Kannada,Gujarati,Odia,Punjabi,Malayalam,Assamese,Urdu".split(",")].map((l, i) => (
                <span key={i} className="text-sm px-5 py-2.5 rounded-full bg-white/5 border border-border hover:border-primary/40 transition">{l}</span>
              ))}
            </div>
          </div>
          <GlassCard className="mt-12 max-w-3xl mx-auto reveal">
            <div className="text-2xl font-display leading-snug">
              "VidyaAI ने मुझे अपनी मातृभाषा में पढ़ाई करने का आत्मविश्वास दिया। अब Physics आसान लगती है।"
            </div>
            <div className="mt-3 text-sm text-muted-foreground italic">
              "VidyaAI gave me the confidence to study in my mother tongue. Now Physics feels easy."
            </div>
            <div className="mt-4 text-xs text-muted-foreground">— Priya R., Class 12, Lucknow</div>
          </GlassCard>
        </div>
      </section>

      {/* STATS */}
      <section className="relative px-6 lg:px-12 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          <CountStat target={50000} suffix="+" label="Students" />
          <CountStat target={12} label="Languages" />
          <CountStat target={49} label="Avg. Rating" decimal />
          <CountStat target={89} suffix="%" label="Improved Grades" />
        </div>
      </section>

      {/* CTA BANNER */}
      <section id="pricing" className="relative px-6 lg:px-12 py-20">
        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl border border-primary/30 p-12 text-center" style={{
          background: "linear-gradient(135deg, rgba(255,107,43,0.12), rgba(255,107,43,0.03))"
        }}>
          <h2 className="font-display font-bold text-4xl lg:text-5xl">Ready to transform how you learn?</h2>
          <p className="mt-4 text-muted-foreground">Join the AI learning revolution made for Bharat.</p>
          <Link to={getStartedPath} className="inline-block rounded-full mt-8">
            <MagneticButton as="div" className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-8 py-4 font-semibold text-lg hover:bg-primary-glow transition cursor-pointer btn-shine clay-btn">
              {isSignedIn ? "Go to Dashboard" : "Start Free Today"} <ArrowRight className="w-5 h-5" />
            </MagneticButton>
          </Link>
          <div className="mt-4 text-xs text-muted-foreground">No credit card • Works in your language • Loved by students</div>
        </div>
      </section>

      <footer className="relative border-t border-border px-6 lg:px-12 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-display font-bold">VidyaAI</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">About</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            © 2025 VidyaAI. Made with <Heart className="w-3 h-3 text-primary fill-primary" /> for Bharat
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc, footer, delay = "0ms" }: { icon: any; title: string; desc: string; footer: React.ReactNode; delay?: string }) {
  return (
    <GlassCard className="reveal hover-lift" style={{ transitionDelay: delay }} noTilt={false}>
      <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center mb-4 relative">
        <div className="absolute inset-0 rounded-xl bg-primary/20 blur-md" />
        <Icon className="w-5 h-5 text-primary relative" />
      </div>
      <h3 className="font-display font-bold text-xl">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2 mb-5">{desc}</p>
      <div>{footer}</div>
    </GlassCard>
  );
}

function StarField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
      {Array.from({ length: 40 }).map((_, i) => {
        const x = (i * 37 + 13) % 100;
        const y = (i * 53 + 7) % 100;
        const delay = (i * 0.3) % 4;
        const size = i % 3 === 0 ? 2 : 1.5;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-primary/60 animate-pulse"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
              animationDuration: "3s",
            }}
          />
        );
      })}
    </div>
  );
}

function CountStat({ target, label, suffix = "", decimal = false }: { target: number; label: string; suffix?: string; decimal?: boolean }) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const v = useCountUp(started ? target : 0, 1400);
  const display = decimal ? (v / 10).toFixed(1) : v.toLocaleString();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); io.disconnect(); } },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center reveal">
      <div className="font-display font-extrabold text-5xl text-gradient-orange">
        {display}{suffix}
      </div>
      <div className="text-sm text-muted-foreground mt-2">{label}</div>
    </div>
  );
}
