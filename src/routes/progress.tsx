import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/vidya/AppShell";
import { GlassCard, MasteryBar } from "@/components/vidya/ui-bits";
import {
  AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { Sparkles, ChevronDown } from "lucide-react";

export const Route = createFileRoute("/progress")({
  head: () => ({ meta: [{ title: "Progress & Mastery — VidyaAI" }] }),
  component: ProgressPage,
});

const velocityData = Array.from({ length: 30 }, (_, i) => ({
  d: i + 1,
  q: Math.round(20 + Math.sin(i / 3) * 10 + i * 0.6 + (((i * 9301 + 49297) % 233280) / 233280) * 5),
}));
const radarData = [
  { subject: "Physics", today: 78, before: 60 },
  { subject: "Chemistry", today: 61, before: 50 },
  { subject: "Math", today: 89, before: 72 },
  { subject: "Biology", today: 71, before: 65 },
  { subject: "English", today: 80, before: 70 },
];
const subjects = ["Physics","Chemistry","Mathematics","Biology","English"];
const weeks = 12;

function ProgressPage() {
  const [range, setRange] = useState(1); // 0=7D, 1=30D, 2=3M, 3=All
  const ranges = ["7D", "30D", "3M", "All"];

  return (
    <AppShell title="My Progress">
      <div className="space-y-6">
        <div className="reveal flex items-center justify-between flex-wrap gap-3">
          <p className="text-muted-foreground">Your learning journey, mapped in detail.</p>
          <div className="relative flex gap-1 p-1 rounded-full bg-white/5 border border-border">
            {/* Sliding background indicator */}
            <div
              className="absolute top-1 h-[calc(100%-8px)] rounded-full bg-primary transition-all duration-300"
              style={{
                left: `calc(${range} * 25% + 4px)`,
                width: "calc(25% - 8px)",
              }}
            />
            {ranges.map((r, i) => (
              <button
                key={r}
                onClick={() => setRange(i)}
                className={`relative z-10 text-xs px-3 py-1.5 rounded-full transition-colors duration-200 ${
                  i === range ? "text-primary-foreground font-semibold" : "text-muted-foreground"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Heatmap */}
        <GlassCard className="reveal">
          <h3 className="font-display font-bold text-lg mb-4">Topic Mastery Map</h3>
          <div className="flex gap-2 text-[10px] text-muted-foreground">
            <div className="w-20 shrink-0" />
            <div className="flex-1 grid gap-1" style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}>
              {Array.from({ length: weeks }).map((_, i) => <div key={i} className="text-center">W{i + 1}</div>)}
            </div>
          </div>
          <div className="space-y-1 mt-1">
            {subjects.map((s) => (
              <div key={s} className="flex gap-2 items-center">
                <div className="w-20 shrink-0 text-xs text-muted-foreground">{s}</div>
                <div className="flex-1 grid gap-1" style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}>
                  {Array.from({ length: weeks }).map((_, w) => {
                    const intensity = (Math.sin(s.length + w) + 1) / 2;
                    return <div key={w} className="aspect-square rounded-sm" style={{ background: `rgba(255,107,43,${0.08 + intensity * 0.6})` }} title={`${s} - W${w+1}`} />;
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground justify-end">
            Less
            {[0.1, 0.25, 0.4, 0.55, 0.7].map((a) => <div key={a} className="w-3 h-3 rounded-sm" style={{ background: `rgba(255,107,43,${a})` }} />)}
            More
          </div>
        </GlassCard>

        <div className="grid lg:grid-cols-2 gap-6">
          <GlassCard className="reveal">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg">Learning Velocity</h3>
              <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--success)]/15 text-[var(--success)] border border-[var(--success)]/30">+23% vs last month</span>
            </div>
            <div style={{ width: "100%", height: 240 }}>
              <ResponsiveContainer>
                <AreaChart data={velocityData}>
                  <defs>
                    <linearGradient id="vGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF6B2B" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#FF6B2B" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="d" stroke="#52525B" fontSize={10} />
                  <YAxis stroke="#52525B" fontSize={10} />
                  <Tooltip contentStyle={{ background: "#111113", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="q" stroke="#FF6B2B" strokeWidth={2} fill="url(#vGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="reveal">
            <h3 className="font-display font-bold text-lg mb-4">Mastery Growth by Subject</h3>
            <div style={{ width: "100%", height: 240 }}>
              <ResponsiveContainer>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#A1A1AA", fontSize: 11 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} stroke="rgba(255,255,255,0.08)" />
                  <Radar name="1 month ago" dataKey="before" stroke="#52525B" fill="#52525B" fillOpacity={0.2} />
                  <Radar name="Today" dataKey="today" stroke="#FF6B2B" fill="#FF6B2B" fillOpacity={0.4} />
                  <Tooltip contentStyle={{ background: "#111113", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, fontSize: 12 }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        <GlassCard className="reveal">
          <h3 className="font-display font-bold text-lg mb-4">Subject Breakdown</h3>
          <div className="space-y-3">
            <SubjectAccordion name="Physics" total="14h 23min" topics={[
              ["Electromagnetic Induction", 82], ["Newton's Laws", 91], ["Optics", 64], ["Thermodynamics", 48],
            ]} />
            <SubjectAccordion name="Chemistry" total="9h 15min" topics={[
              ["Organic Nomenclature", 45], ["Equilibrium", 70], ["Periodic Properties", 78],
            ]} />
            <SubjectAccordion name="Mathematics" total="18h 02min" topics={[
              ["Integration", 88], ["Vectors", 92], ["Probability", 76],
            ]} />
          </div>
        </GlassCard>

        <GlassCard glow className="reveal">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <h3 className="font-display font-bold text-lg">VidyaAI's insights</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            {[
              "🎯 You master visual concepts faster — more diagrams recommended.",
              "⏰ Your best study time is 6–8 PM based on accuracy data.",
              "📈 You've improved most in Mathematics this month — great work!",
            ].map((t) => (
              <div key={t} className="p-4 rounded-xl bg-white/[0.03] border border-border text-sm">{t}</div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}

function SubjectAccordion({ name, total, topics }: { name: string; total: string; topics: [string, number][] }) {
  const [open, setOpen] = useState(name === "Physics");
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-3 p-4 hover:bg-white/[0.03] transition">
        <span className="font-semibold">{name}</span>
        <span className="text-xs text-muted-foreground ml-auto">{total}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="p-4 pt-0 space-y-3">
          {topics.map(([t, v]) => (
            <div key={t}>
              <div className="flex items-center text-sm mb-1.5">
                <span>{t}</span>
                <span className={`ml-auto text-xs ${v < 50 ? "text-[var(--warning)]" : "text-muted-foreground"}`}>{v}%</span>
                {v < 50 && <button className="ml-3 text-[10px] px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">Revise</button>}
              </div>
              <MasteryBar value={v} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
