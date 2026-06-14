import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/vidya/AppShell";
import { GlassCard, MasteryRing, MasteryBar, StatCard } from "@/components/vidya/ui-bits";
import { Flame, BookOpen, Clock, Target, Sparkles, Send, Trophy, Star, Globe, Lock, Award } from "lucide-react";
import { useStudent, getFirstName, daysUntilExam } from "@/context/StudentContext";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — VidyaAI" }] }),
  component: Dashboard,
});

function TopicItem({ title, subj, mastery, btn, color }: { title: string; subj: string; mastery: number; btn: string; color: string }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      className="rounded-xl bg-white/[0.03] border border-border hover:border-primary/30 transition-all duration-300 cursor-pointer group overflow-hidden"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-center gap-4 p-4">
        <div className="w-1 h-12 rounded-full shrink-0" style={{ background: color }} />
        <div className="flex-1 min-w-0">
          <div className="font-medium truncate">{title}</div>
          <div className="text-xs text-muted-foreground mt-0.5">{subj} · Mastery {mastery}%</div>
          <div className="mt-2 max-w-xs"><MasteryBar value={mastery} /></div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); }}
          className="text-xs px-3 py-2 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary-glow transition shrink-0 btn-shine"
        >
          {btn}
        </button>
      </div>
      {expanded && (
        <div className="px-4 pb-4 pt-0 border-t border-border animate-fade-up">
          <div className="grid grid-cols-3 gap-3 mt-3 text-xs text-center">
            <div className="p-2 rounded-lg bg-white/[0.03]">
              <div className="text-muted-foreground">Est. Time</div>
              <div className="font-semibold mt-0.5">30 min</div>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03]">
              <div className="text-muted-foreground">Difficulty</div>
              <div className="font-semibold mt-0.5 text-[var(--warning)]">Medium</div>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03]">
              <div className="text-muted-foreground">Last studied</div>
              <div className="font-semibold mt-0.5">3 days ago</div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3 italic">
            VidyaAI recommends: Focus on practice problems for this topic to boost your mastery above 70%.
          </p>
        </div>
      )}
    </div>
  );
}

function Dashboard() {
  const { profile } = useStudent();
  const firstName = getFirstName(profile.name);
  const examDays = daysUntilExam(profile.examDate);

  // Time-based greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const greetingEmoji = hour < 12 ? "☀️" : hour < 17 ? "🌤️" : "🌙";

  return (
    <AppShell title="Dashboard">
      <div className="space-y-6">
        <div className="reveal">
          <h2 className="font-display font-bold text-2xl lg:text-3xl">
            {greeting}, {firstName}! {greetingEmoji}
          </h2>
          <p className="text-muted-foreground mt-1">You have 3 topics to revise today. Let's keep the streak alive.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={Target} label="Mastery Score" value="74%" trend={{ dir: "up", text: "+6%" }} color="primary" />
          <StatCard icon={Flame} label="Study Streak" value="7 days" trend={{ dir: "up", text: "Best!" }} color="warning" />
          <StatCard icon={BookOpen} label="Topics Covered" value="42 / 68" color="success" />
          <StatCard icon={Clock} label="Next Exam" value={`${examDays} days`} color="warning" />
        </div>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6">
          <GlassCard className="reveal">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="w-4 h-4 text-primary" />
              <h3 className="font-display font-bold text-lg">Today's Learning Plan</h3>
              <span className="ml-auto text-xs text-muted-foreground">Based on spaced repetition</span>
            </div>
            <div className="space-y-3">
              {[
                { title: "Organic Chemistry — Nomenclature", subj: "Chemistry", mastery: 45, btn: "Start Revision", color: "var(--destructive)" },
                { title: "Integration by Parts", subj: "Mathematics", mastery: 68, btn: "Practice", color: "var(--warning)" },
                { title: "Electromagnetic Induction", subj: "Physics", mastery: 82, btn: "Quick Test", color: "var(--success)" },
              ].map((t) => (
                <TopicItem key={t.title} {...t} />
              ))}
            </div>
          </GlassCard>

          <GlassCard glow className="reveal">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="font-display font-bold">Ask your AI Tutor</h3>
            </div>
            <div className="glass p-3 flex items-center gap-2">
              <input className="bg-transparent text-sm flex-1 outline-none placeholder:text-muted-foreground" placeholder="Type your question in any language..." />
              <button className="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><Send className="w-3.5 h-3.5 text-primary-foreground" /></button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Explain this concept", "Give me a hint", "Test my understanding"].map((c) => (
                <span key={c} className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-border hover:border-primary/30 cursor-pointer">{c}</span>
              ))}
            </div>
            <div className="mt-5 pt-5 border-t border-border space-y-2">
              <div className="text-xs text-muted-foreground mb-1">Recent questions</div>
              {["What is Lenz's law?", "Solve ∫x·e^x dx step by step"].map((q) => (
                <div key={q} className="text-sm p-2 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer truncate">{q}</div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <GlassCard className="reveal">
            <h3 className="font-display font-bold text-lg mb-5">Subject Mastery Overview</h3>
            <div className="space-y-4">
              {[
                ["Physics", 78], ["Chemistry", 61], ["Mathematics", 89], ["Biology", 71], ["English", 80],
              ].map(([s, v]) => (
                <div key={s as string}>
                  <div className="flex items-center text-sm mb-2">
                    <span className="font-medium">{s}</span>
                    <span className="ml-auto text-muted-foreground">{v}%</span>
                  </div>
                  <MasteryBar value={v as number} color="#FF6B2B" />
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="reveal">
            <h3 className="font-display font-bold text-lg mb-5">Today's Schedule</h3>
            <div className="space-y-3">
              {[
                { time: "4:00 PM", title: "Organic Chemistry", type: "AI session", color: "var(--primary)", current: true },
                { time: "6:00 PM", title: "Math Practice", type: "Self-study", color: "var(--info)" },
                { time: "8:00 PM", title: "Review Session", type: "Test", color: "var(--success)" },
              ].map((s) => (
                <div key={s.time} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border-l-2" style={{ borderColor: s.color }}>
                  <div className="text-sm font-mono text-muted-foreground w-16">{s.time}</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{s.title}</div>
                    <div className="text-xs text-muted-foreground">{s.type}</div>
                  </div>
                  {s.current && <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <GlassCard className="reveal">
            <h3 className="font-display font-bold text-lg mb-5">Your Latest AI Feedback</h3>
            <div className="space-y-3">
              {[
                { t: "Essay: The Role of AI in Society", s: 87 },
                { t: "Physics Lab Report", s: 91 },
              ].map((f) => (
                <div key={f.t} className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02]">
                  <MasteryRing value={f.s} size={64} />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{f.t}</div>
                    <button className="text-xs text-primary hover:underline mt-1">View Full Feedback →</button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="reveal">
            <h3 className="font-display font-bold text-lg mb-5">Achievements</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { i: Flame, t: "7-Day Streak", earned: true },
                { i: Star, t: "First Perfect Score", earned: true },
                { i: Globe, t: "Multilingual Scholar", earned: true },
                { i: Trophy, t: "Top Performer", earned: false },
                { i: Award, t: "Mastery Maven", earned: false },
                { i: Target, t: "Exam Ready", earned: false },
              ].map((b) => {
                const Icon = b.earned ? b.i : Lock;
                return (
                  <div key={b.t} className={`p-3 rounded-xl border flex items-center gap-2.5 ${b.earned ? "bg-primary/5 border-primary/30" : "bg-white/[0.02] border-border opacity-50"}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${b.earned ? "bg-primary/20 text-primary" : "bg-white/5 text-muted-foreground"}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-medium">{b.t}</div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
