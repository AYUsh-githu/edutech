import { createFileRoute } from "@tanstack/react-router";
import { useId } from "react";
import { AppShell } from "@/components/vidya/AppShell";
import { GlassCard, MasteryBar } from "@/components/vidya/ui-bits";
import { Calendar as CalIcon, Clock, ArrowRight, Lightbulb, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useStudent, daysUntilExam } from "@/context/StudentContext";

const weekSchedule: Record<string, Array<[string, string]>> = {
  Mon: [["Physics 45m", "var(--primary)"], ["Chem 30m", "var(--info)"]],
  Tue: [["Math 60m", "var(--primary)"], ["Physics 20m", "var(--info)"]],
  Wed: [["Mock Test", "var(--success)"], ["Review 30m", "var(--info)"]],
  Thu: [["Chemistry 45m", "var(--primary)"], ["English 20m", "#a855f7"]],
  Fri: [["Math 30m", "var(--primary)"], ["Biology 25m", "var(--success)"]],
  Sat: [["Video 20m", "#a855f7"], ["Self Study", "var(--info)"]],
  Sun: [["Mock Review", "var(--success)"]],
};

export const Route = createFileRoute("/planner")({
  head: () => ({ meta: [{ title: "Study Planner — VidyaAI" }] }),
  component: PlannerPage,
});

function PlannerPage() {
  const { profile } = useStudent();
  const examDays = daysUntilExam(profile.examDate);

  const today = new Date();
  const month = today.getMonth();
  const year = today.getFullYear();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <AppShell title="Study Planner">
      <div className="space-y-6">
        <div className="reveal flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="text-muted-foreground">Powered by spaced repetition science.</p>
          </div>
          <GlassCard className="!p-4 flex items-center gap-3">
            <Clock className="w-5 h-5 text-primary" />
            <div>
              <div className="text-xs text-muted-foreground">{profile.targetExam} Countdown</div>
              <div className="font-display font-bold text-2xl text-primary">{examDays} days remaining</div>
            </div>
          </GlassCard>
        </div>

        {/* Readiness */}
        <GlassCard glow className="reveal">
          <div className="grid lg:grid-cols-[auto_1fr] gap-8 items-center">
            <ReadinessGauge value={67} />
            <div>
              <h3 className="font-display font-bold text-xl mb-1">Exam Readiness</h3>
              <p className="text-sm text-muted-foreground mb-5">You need to revise 8 more topics before your exam.</p>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { l: "Fully Mastered", v: "24/42", c: "var(--success)" },
                  { l: "Need Revision", v: "12", c: "var(--warning)" },
                  { l: "Not Covered", v: "6", c: "var(--destructive)" },
                ].map((m) => (
                  <div key={m.l} className="p-3 rounded-xl bg-white/[0.03] border-l-2" style={{ borderColor: m.c }}>
                    <div className="text-xs text-muted-foreground">{m.l}</div>
                    <div className="font-display font-bold text-2xl" style={{ color: m.c }}>{m.v}</div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => toast.loading("Generating your optimal study plan...", { duration: 2000 })}
                className="mt-5 inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-primary-glow transition btn-shine">
                Generate Optimal Plan <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Calendar */}
        <GlassCard className="reveal">
          <div className="flex items-center gap-2 mb-4">
            <CalIcon className="w-4 h-4 text-primary" />
            <h3 className="font-display font-bold text-lg">{today.toLocaleString("default", { month: "long", year: "numeric" })}</h3>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((d, i) => <div key={i} className="text-xs text-center text-muted-foreground py-1">{d}</div>)}
            {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
            {days.map((d) => {
              const intensity = (d * 17) % 100;
              const isToday = d === today.getDate();
              const isFuture = d > today.getDate();
              return (
                <div key={d}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs relative ${
                    isToday ? "ring-2 ring-primary" : isFuture ? "border border-dashed border-primary/20" : ""
                  }`}
                  style={{ background: isFuture ? "transparent" : `rgba(255,107,43,${0.05 + intensity / 400})` }}
                >
                  {d}
                  {!isFuture && intensity > 60 && <span className="absolute bottom-0.5 right-0.5 w-1 h-1 rounded-full bg-[var(--success)]" />}
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Weekly */}
        <GlassCard className="reveal">
          <h3 className="font-display font-bold text-lg mb-4">This Week</h3>
          <div className="grid grid-cols-7 gap-2">
            {Object.entries(weekSchedule).map(([day, sessions]) => (
              <div key={day} className="space-y-2">
                <div className="text-xs text-muted-foreground text-center">{day}</div>
                {sessions.map(([label, color], j) => (
                  <div key={j} className="text-[10px] px-2 py-1.5 rounded-md border-l-2 bg-white/[0.03]" style={{ borderColor: color }}>
                    {label}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="reveal">
          <h3 className="font-display font-bold text-lg mb-4">Due for Review Today</h3>
          <div className="space-y-3">
            {[
              { t: "Organic Chemistry — Aldehydes", subj: "Chemistry", days: 5, conf: "Low 😟", time: 25, urg: "var(--destructive)" },
              { t: "Vectors — Cross Product", subj: "Math", days: 3, conf: "Medium 😐", time: 20, urg: "var(--warning)" },
              { t: "Newton's Third Law", subj: "Physics", days: 4, conf: "Medium 😐", time: 15, urg: "var(--warning)" },
              { t: "Optics — Refraction", subj: "Physics", days: 7, conf: "Low 😟", time: 30, urg: "var(--destructive)" },
              { t: "Cell Division — Meiosis", subj: "Biology", days: 2, conf: "High 🙂", time: 10, urg: "var(--success)" },
            ].map((c) => (
              <div key={c.t} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border-l-2" style={{ borderColor: c.urg }}>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{c.t}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {c.subj} · Last studied {c.days}d ago · Confidence: {c.conf}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground hidden sm:block">{c.time} min</div>
                <div className="flex gap-2">
                  <button className="text-xs px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-semibold btn-shine">Start Now</button>
                  <button className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-border text-muted-foreground hidden sm:inline">Snooze</button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="reveal">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <h3 className="font-display font-bold text-lg">VidyaAI suggests for this week</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            {[
              "Focus on Organic Chemistry — your exam has 30% weightage but mastery is only 45%",
              "You're strongest in Math — maintain with 20-min daily reviews",
              "Schedule a mock test 3 days before your exam for max confidence",
            ].map((s) => (
              <div key={s} className="p-4 rounded-xl bg-white/[0.03] border border-border">
                <Lightbulb className="w-4 h-4 text-primary mb-2" />
                <div className="text-sm">{s}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}

function ReadinessGauge({ value }: { value: number }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `gauge-${uid}`;
  const r = 80;
  const c = Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative" style={{ width: 200, height: 130 }}>
      <svg width={200} height={130} viewBox="0 0 200 120">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>
        </defs>
        <path d={`M 20 100 A ${r} ${r} 0 0 1 180 100`} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" strokeLinecap="round" />
        <path d={`M 20 100 A ${r} ${r} 0 0 1 180 100`} fill="none" stroke={`url(#${gradId})`} strokeWidth="14" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
      <div className="absolute inset-x-0 bottom-2 text-center">
        <div className="text-xs text-muted-foreground">Exam Readiness</div>
        <div className="font-display font-extrabold text-3xl text-gradient-orange">{value}%</div>
      </div>
    </div>
  );
}
