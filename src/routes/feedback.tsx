import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/vidya/AppShell";
import { GlassCard, MasteryRing, RippleButton } from "@/components/vidya/ui-bits";
import { FileText, Code, MonitorPlay, FlaskConical, Mic, Upload, ArrowRight, Download, Share2, RefreshCw, ChevronDown, Shield } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/feedback")({
  head: () => ({ meta: [{ title: "Feedback Studio — VidyaAI" }] }),
  component: FeedbackPage,
});

const tabs = [
  { id: "essay", label: "Essay", icon: FileText },
  { id: "code", label: "Code", icon: Code },
  { id: "ppt", label: "Presentation", icon: MonitorPlay },
  { id: "lab", label: "Lab Report", icon: FlaskConical },
  { id: "speech", label: "Speech", icon: Mic },
];

function FeedbackPage() {
  const [tab, setTab] = useState("essay");
  return (
    <AppShell title="Feedback Studio">
      <div className="space-y-6">
        <div className="reveal">
          <p className="text-muted-foreground">Get expert AI feedback on any work — essays, code, presentations, lab reports.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id} onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-full border transition ${
                    active ? "bg-primary text-primary-foreground border-primary" : "bg-white/5 border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                  }`}>
                  <Icon className="w-3.5 h-3.5" /> {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6">
          {/* LEFT — submission */}
          <GlassCard className="reveal">
            <h3 className="font-display font-bold text-lg mb-4">Paste your essay or upload a file</h3>
            <textarea
              className="w-full h-64 bg-white/[0.03] border border-border rounded-xl p-4 text-sm outline-none focus:border-primary/40 resize-none placeholder:text-muted-foreground font-mono"
              defaultValue={`The Role of AI in Indian Agriculture\n\nArtificial intelligence is rapidly transforming Indian agriculture by enabling precision farming, weather prediction, and crop disease detection. Smallholder farmers in rural areas now access advisory tools through their smartphones in their native languages...`}
            />
            <div className="mt-3 border border-dashed border-border rounded-xl p-6 text-center text-sm text-muted-foreground hover:border-primary/30 cursor-pointer">
              <Upload className="w-5 h-5 mx-auto mb-2" />
              or drag a .txt, .doc, .pdf file
            </div>

            <div className="mt-5">
              <div className="text-sm font-semibold mb-2">Select your rubric</div>
              <div className="flex flex-wrap gap-2">
                {["CBSE Class 12", "JEE Advanced", "NEET", "Custom Rubric"].map((r, i) => (
                  <button key={r} className={`text-xs px-3 py-1.5 rounded-full border ${i === 0 ? "bg-primary/15 border-primary/40 text-primary" : "bg-white/5 border-border text-muted-foreground"}`}>{r}</button>
                ))}
                <button className="text-xs px-3 py-1.5 rounded-full border border-dashed border-primary/40 text-primary">Let AI detect →</button>
              </div>
            </div>

            <RippleButton
              onClick={() => toast.success("Feedback generated!", { description: "Your essay scored 87/100 — Excellent!" })}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl py-3 font-semibold hover:bg-primary-glow transition btn-shine">
              Get Feedback <ArrowRight className="w-4 h-4" />
            </RippleButton>
          </GlassCard>

          {/* RIGHT — results */}
          <GlassCard glow className="reveal">
            <div className="flex items-center gap-6">
              <MasteryRing value={87} size={120} label="Excellent" />
              <div className="flex-1 grid grid-cols-2 gap-3">
                {[
                  { l: "Content & Accuracy", v: 91 },
                  { l: "Structure & Flow", v: 84 },
                  { l: "Language Quality", v: 88 },
                  { l: "Originality", v: 95, icon: Shield },
                ].map((s) => (
                  <div key={s.l} className="p-3 rounded-xl bg-white/[0.03] border border-border">
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      {s.icon && <s.icon className="w-3 h-3" />}{s.l}
                    </div>
                    <div className="font-display font-bold text-2xl text-[var(--success)] mt-1">{s.v}<span className="text-sm text-muted-foreground">/100</span></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Accordion title="Strengths" color="var(--success)" items={[
                "Strong thesis statement in paragraph 1",
                "Well-cited evidence with proper references",
                "Clear conclusion that restates key points",
              ]} />
              <Accordion title="Areas to Improve" color="var(--warning)" items={[
                "Paragraph 3 lacks a topic sentence — consider adding one",
                "Transition between sections 2 → 3 feels abrupt",
                "Word 'however' used 7 times — vary your transitions",
              ]} />
              <Accordion title="Specific Suggestions" color="var(--info)" items={[]}>
                <div className="space-y-2 text-sm">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-border">
                    <div className="text-xs text-muted-foreground mb-1">Original</div>
                    <div className="line-through text-muted-foreground">"The impact was very large."</div>
                    <div className="text-xs text-muted-foreground mt-2 mb-1">Suggested</div>
                    <div className="text-primary">"The impact was substantial / far-reaching / significant."</div>
                  </div>
                </div>
              </Accordion>
              <Accordion title="Rubric Alignment" color="var(--primary)" items={[]}>
                <div className="space-y-2 text-sm">
                  {[["Thesis & Argument", "var(--success)"], ["Evidence & Citation", "var(--success)"], ["Structure", "var(--warning)"], ["Language", "var(--success)"]].map(([c, col]) => (
                    <div key={c as string} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: col }} /><span>{c}</span></div>
                  ))}
                </div>
              </Accordion>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <button className="text-xs inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/5 border border-border hover:border-primary/30"><Download className="w-3 h-3" /> Download PDF Report</button>
              <button className="text-xs inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/5 border border-border hover:border-primary/30"><Share2 className="w-3 h-3" /> Share</button>
              <button className="text-xs inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-primary text-primary-foreground"><RefreshCw className="w-3 h-3" /> Revise & Resubmit</button>
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}

function Accordion({ title, color, items, children }: { title: string; color: string; items: string[]; children?: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-2 p-3 bg-white/[0.02] hover:bg-white/[0.05] transition">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
        <span className="text-sm font-semibold" style={{ color }}>{title}</span>
        <ChevronDown className={`w-4 h-4 ml-auto text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="p-4 space-y-2 text-sm">
          {items.map((it, i) => <div key={i} className="text-muted-foreground">• {it}</div>)}
          {children}
        </div>
      )}
    </div>
  );
}
