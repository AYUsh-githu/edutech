import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/vidya/AppShell";
import { GlassCard, MasteryRing, RippleButton } from "@/components/vidya/ui-bits";
import { Shield, Quote, BookOpen, ArrowRight, Award } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/integrity")({
  head: () => ({ meta: [{ title: "Academic Integrity — VidyaAI" }] }),
  component: IntegrityPage,
});

const tabs = ["Originality Checker", "Citation Helper", "Anti-Cheat Mode"];

function IntegrityPage() {
  const [tab, setTab] = useState(0);
  return (
    <AppShell title="Academic Integrity Suite">
      <div className="space-y-6">
        <div className="reveal flex items-start gap-4 flex-wrap">
          <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-muted-foreground">Your work should reflect your learning. We help you keep it authentic.</p>
            <span className="mt-2 inline-block text-xs px-3 py-1 rounded-full bg-[var(--success)]/15 text-[var(--success)] border border-[var(--success)]/30">
              🛡️ Anti-cheat by design, not by fear
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 reveal">
          {tabs.map((t, i) => (
            <button key={t} onClick={() => setTab(i)}
              className={`text-sm px-4 py-2 rounded-full border transition ${
                tab === i ? "bg-primary text-primary-foreground border-primary" : "bg-white/5 border-border text-muted-foreground hover:border-primary/30"
              }`}>{t}</button>
          ))}
        </div>

        {tab === 0 && (
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6">
            <GlassCard className="reveal">
              <h3 className="font-display font-bold text-lg mb-4">Check your work's originality</h3>
              <textarea className="w-full h-64 bg-white/[0.03] border border-border rounded-xl p-4 text-sm outline-none focus:border-primary/40 resize-none font-mono"
                defaultValue={`Artificial intelligence is reshaping Indian classrooms. From adaptive tutors to multilingual feedback, students now have access to personalised learning paths previously reserved for elite institutions...`} />
              <button className="mt-5 inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-xl px-5 py-3 font-semibold btn-shine">
                Check Originality <ArrowRight className="w-4 h-4" />
              </button>
            </GlassCard>

            <GlassCard glow className="reveal">
              <div className="flex items-center gap-4">
                <MasteryRing value={97} size={120} label="Original" />
                <div>
                  <div className="font-display font-extrabold text-3xl text-[var(--success)]">97.3%</div>
                  <div className="text-sm text-muted-foreground">Original work</div>
                </div>
              </div>
              <div className="mt-5 space-y-2 text-sm">
                <Row l="Academic databases" v="47M sources ✓" />
                <Row l="Web content" v="✓" />
                <Row l="Student submissions" v="✓" />
              </div>
              <div className="mt-5 pt-5 border-t border-border">
                <div className="text-sm font-semibold mb-2">Flagged sections</div>
                <div className="p-3 rounded-xl bg-[var(--warning)]/5 border border-[var(--warning)]/30 text-xs">
                  <div className="text-muted-foreground">Similar to: <span className="text-foreground">"AI in Indian Education" — EduWeekly (2.7% match)</span></div>
                  <div className="mt-2 flex gap-2">
                    <button className="text-[11px] px-2 py-1 rounded-full bg-white/5 border border-border">View Source</button>
                    <button className="text-[11px] px-2 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">Rephrase with AI</button>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        )}

        {tab === 1 && (
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6">
            <GlassCard className="reveal">
              <h3 className="font-display font-bold text-lg mb-4">Generate accurate citations</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {["APA","MLA","Chicago","IEEE","Vancouver"].map((s, i) => (
                  <button key={s} className={`text-xs px-3 py-1.5 rounded-full border ${i === 0 ? "bg-primary/15 border-primary/40 text-primary" : "bg-white/5 border-border text-muted-foreground"}`}>{s}</button>
                ))}
              </div>
              <div className="space-y-3">
                <Field label="Source type" value="Journal Article" />
                <Field label="Title" value="Adaptive AI Tutors in Multilingual Classrooms" />
                <Field label="Authors" value="Sharma, R.; Iyer, M." />
                <Field label="Journal / Year" value="Indian J. of EdTech, 2024" />
              </div>
              <button className="mt-5 inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-xl px-5 py-3 font-semibold">
                Generate Citation <ArrowRight className="w-4 h-4" />
              </button>
            </GlassCard>

            <GlassCard glow className="reveal">
              <div className="text-sm text-muted-foreground mb-2">APA — Reference</div>
              <div className="font-mono text-sm bg-white/[0.03] border border-border rounded-xl p-4">
                Sharma, R., &amp; Iyer, M. (2024). Adaptive AI tutors in multilingual classrooms. <em>Indian Journal of EdTech, 12</em>(3), 45–58.
              </div>
              <div className="mt-3 text-sm text-muted-foreground">In-text</div>
              <div className="font-mono text-sm bg-white/[0.03] border border-border rounded-xl p-3">(Sharma &amp; Iyer, 2024)</div>
              <div className="mt-4 flex gap-2">
                <button className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-border">Copy</button>
                <button className="text-xs px-3 py-1.5 rounded-full bg-primary text-primary-foreground">Add to Bibliography</button>
              </div>

              <div className="mt-6 pt-5 border-t border-border">
                <div className="text-sm font-semibold mb-2">Bibliography (3)</div>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="p-2 rounded-lg bg-white/[0.02]">Patel, A. (2023). Multilingual NLP for Indian education...</div>
                  <div className="p-2 rounded-lg bg-white/[0.02]">Rao, S. (2024). Spaced repetition for Class 12...</div>
                  <div className="p-2 rounded-lg bg-white/[0.02]">Sharma, R. &amp; Iyer, M. (2024). Adaptive AI tutors...</div>
                </div>
              </div>
            </GlassCard>
          </div>
        )}

        {tab === 2 && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { i: BookOpen, t: "Hints, not answers", d: "VidyaAI guides you step by step. You arrive at the answer — not us." },
                { i: Quote, t: "Teach back mode", d: "After learning, the AI asks YOU to explain it back. Real understanding sticks." },
                { i: Award, t: "Struggle is learning", d: "We don't shortcut your growth. Productive friction is by design." },
              ].map((c) => {
                const Icon = c.i;
                return (
                  <GlassCard key={c.t} className="reveal">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-display font-bold text-lg">{c.t}</h4>
                    <p className="text-sm text-muted-foreground mt-2">{c.d}</p>
                  </GlassCard>
                );
              })}
            </div>

            <GlassCard glow className="reveal text-center">
              <Shield className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-display font-bold text-2xl">Integrity Pledge</h3>
              <p className="mt-3 text-muted-foreground max-w-xl mx-auto italic">
                "I commit to authentic learning. VidyaAI helps me understand, not just submit."
              </p>
              <RippleButton
                onClick={() => toast.success("Pledge signed! 🛡️", { description: "Your integrity badge has been added to your dashboard." })}
                className="mt-5 inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-6 py-3 font-semibold hover:bg-primary-glow transition btn-shine">
                Sign Pledge <ArrowRight className="w-4 h-4" />
              </RippleButton>
            </GlassCard>
          </div>
        )}
      </div>
    </AppShell>
  );
}

function Row({ l, v }: { l: string; v: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{l}</span>
      <span className="text-[var(--success)]">{v}</span>
    </div>
  );
}
function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-xs text-muted-foreground">{label}</label>
      <input defaultValue={value} className="mt-1 w-full bg-white/[0.03] border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary/40" />
    </div>
  );
}
