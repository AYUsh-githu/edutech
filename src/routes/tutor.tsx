import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/vidya/AppShell";
import { GlassCard, MasteryBar, MasteryRing, AIThinking, TypewriterText } from "@/components/vidya/ui-bits";
import { Sparkles, Send, Mic, CheckCircle2, Lock, ChevronRight, Volume2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useStudent } from "@/context/StudentContext";

export const Route = createFileRoute("/tutor")({
  head: () => ({ meta: [{ title: "AI Tutor — VidyaAI" }] }),
  component: TutorPage,
});

function TutorPage() {
  const { profile } = useStudent();
  const [hintsOpen, setHintsOpen] = useState(2);
  const [mastery, setMastery] = useState(52);
  const [thinking, setThinking] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showCorrect, setShowCorrect] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [prevMastery, setPrevMastery] = useState(52);

  const revealNext = () => {
    setThinking(true);
    setTimeout(() => {
      setHintsOpen((h) => Math.min(4, h + 1));
      setMastery((m) => Math.min(100, m + 7));
      setThinking(false);
      toast("Hint revealed 💡", { description: "Mastery increasing..." });
    }, 700);
  };

  const handleSubmit = () => {
    if (selectedAnswer === 1) {
      setShowCorrect(true);
      setConfetti(true);
      setPrevMastery(mastery);
      setMastery((m) => Math.min(100, m + 9));
      setTimeout(() => setConfetti(false), 2000);
      toast.success("Correct! 🎉", { description: "Mastery jumped +9%" });
    } else if (selectedAnswer !== null) {
      toast.error("Not quite — try again", { description: "Re-read the hint above." });
    }
  };

  return (
    <AppShell title="AI Concept Coach">
      <div className="grid lg:grid-cols-[1.7fr_1fr] gap-6">
        {/* CHAT */}
        <div className="space-y-4">
          <GlassCard className="reveal">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">Physics</span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-border">{profile.language}</span>
              <span className="ml-auto text-xs text-muted-foreground">Electromagnetic Induction</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="text-xs text-muted-foreground">Current Mastery</span>
              <span className="text-sm font-semibold text-primary">{mastery}%</span>
              <div className="flex-1"><MasteryBar value={mastery} color="#FF6B2B" /></div>
            </div>
          </GlassCard>

          <GlassCard className="reveal min-h-[600px] flex flex-col">
            <div className="flex-1 space-y-5 overflow-y-auto">
              <div className="text-center text-xs text-muted-foreground">— New session started · Topic: Electromagnetic Induction —</div>

              <div className="flex justify-end">
                <div className="bg-primary/15 border border-primary/30 rounded-2xl rounded-tr-sm p-3 text-sm max-w-md">
                  What is Faraday's law and how does it work?
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0"><Sparkles className="w-4 h-4 text-primary" /></div>
                <div className="flex-1 space-y-3">
                  <div className="bg-white/5 border border-border rounded-2xl rounded-tl-sm p-4 text-sm">
                    Great question! Let me guide you step by step. 🌟
                  </div>

                  {[
                    { i: 1, t: "First, think about what happens when you move a magnet near a coil — electrons begin to move." },
                    { i: 2, t: "Faraday observed that the NUMBER of magnetic field lines passing through the coil matters." },
                    { i: 3, t: "EMF induced = − dΦ/dt — the rate of change of magnetic flux." },
                    { i: 4, t: "The negative sign (Lenz's law) means induced EMF opposes the change causing it." },
                  ].map((step) => {
                    const open = step.i <= hintsOpen;
                    const next = step.i === hintsOpen + 1;
                    return (
                      <div key={step.i} className={`rounded-xl border p-3.5 transition-all relative overflow-hidden ${
                        open ? "bg-white/5 border-border" : next ? "bg-primary/5 border-dashed border-primary/40" : "bg-white/[0.02] border-border opacity-40"
                      }`}>
                        {open && (
                          <div
                            className="absolute top-0 w-[40%] h-full pointer-events-none"
                            style={{
                              background: "linear-gradient(90deg, transparent, rgba(255,107,43,0.35), transparent)",
                              animation: "sweepReveal 1.4s cubic-bezier(0.16,1,0.3,1) 1",
                            }}
                          />
                        )}
                        <div className="flex items-start gap-2">
                          {open ? <CheckCircle2 className="w-4 h-4 text-[var(--success)] mt-0.5 shrink-0" /> :
                            next ? <ChevronRight className="w-4 h-4 text-primary mt-0.5 shrink-0" /> :
                            <Lock className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />}
                          <div className="flex-1">
                            <div className="text-xs font-semibold uppercase tracking-wider mb-1 text-muted-foreground">Step {step.i}</div>
                            {open ? (
                              <div className="text-sm">{step.t}</div>
                            ) : next ? (
                              <button onClick={revealNext} className="text-sm text-primary font-medium hover:underline">
                                Click to reveal next hint →
                              </button>
                            ) : (
                              <div className="text-sm text-muted-foreground">Unlock after Step {step.i - 1}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {thinking && <AIThinking />}

                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    Do you want me to explain in {profile.language}? 🌐
                    <button className="text-xs px-2.5 py-1 rounded-full border border-primary/40 text-primary hover:bg-primary/10">Yes, switch to {profile.language}</button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <div className="bg-primary/15 border border-primary/30 rounded-2xl rounded-tr-sm p-3 text-sm">
                  Yes, explain in {profile.language}
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0"><Sparkles className="w-4 h-4 text-primary" /></div>
                <div className="flex-1">
                  <div className="bg-white/5 border border-border rounded-2xl rounded-tl-sm p-4 text-sm leading-relaxed">
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30 mr-2">{profile.language}</span>
                    <TypewriterText
                      text="बिल्कुल! 🎉 फैराडे का नियम बताता है कि जब किसी coil से गुज़रने वाला चुंबकीय फ्लक्स (magnetic flux) बदलता है, तो उसमें एक EMF प्रेरित होती है।"
                      speed={20}
                      className="text-sm leading-relaxed"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0"><Sparkles className="w-4 h-4 text-primary" /></div>
                <div className="flex-1">
                  <div className="relative overflow-hidden rounded-2xl rounded-tl-sm border border-primary/40 bg-primary/5 p-4">
                    <div className="text-sm font-semibold mb-2">🧠 Quick Check!</div>
                    <div className="text-sm mb-3">Which of these correctly states Faraday's law?</div>
                    <div className="space-y-2">
                      {[
                        "EMF = magnetic field × current",
                        "Induced EMF equals the rate of change of magnetic flux",
                        "EMF is proportional to coil resistance",
                      ].map((opt, i) => {
                        const isSel = selectedAnswer === i;
                        const isRight = showCorrect && i === 1;
                        return (
                          <button
                            key={i}
                            onClick={() => setSelectedAnswer(i)}
                            className={`w-full text-left text-sm px-3 py-2 rounded-lg border transition ${
                              isRight
                                ? "bg-[var(--success)]/15 border-[var(--success)]/50 text-[var(--success)]"
                                : isSel
                                ? "bg-primary/15 border-primary/50"
                                : "bg-white/5 border-border hover:border-primary/40"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      onClick={handleSubmit}
                      disabled={selectedAnswer === null}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-semibold disabled:opacity-50 btn-shine">
                      Submit Answer <ArrowRight className="w-3 h-3" />
                    </button>

                    {showCorrect && (
                      <div className="mt-3 p-3 rounded-lg bg-[var(--success)]/10 border border-[var(--success)]/30 animate-fade-up">
                        <div className="text-sm font-semibold text-[var(--success)]">✅ Excellent! Perfect answer!</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Mastery updated: {prevMastery}% → {mastery}%
                        </div>
                      </div>
                    )}

                    {confetti && (
                      <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        {Array.from({ length: 18 }).map((_, i) => {
                          const colors = ["#FF6B2B", "#FF8C5A", "#22C55E", "#3B82F6", "#F59E0B"];
                          const left = (i * 37) % 100;
                          return (
                            <span
                              key={i}
                              className="absolute bottom-0 w-1.5 h-1.5 rounded-full"
                              style={{
                                left: `${left}%`,
                                background: colors[i % colors.length],
                                animation: `confetti 1.6s cubic-bezier(0.16,1,0.3,1) ${i * 40}ms 1 forwards`,
                              }}
                            />
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* INPUT */}
            <div className="mt-4 pt-4 border-t border-border">
              <div className="glass p-3 flex items-center gap-2">
                <input className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground" placeholder="Ask a question in any language..." />
                <button className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center" title="Voice input">
                  <Mic className="w-4 h-4 text-muted-foreground" />
                </button>
                <button className="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><Send className="w-3.5 h-3.5 text-primary-foreground" /></button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["Ask for Hint", "Test Me", "Explain Differently", "Show Example"].map((c) => (
                  <span key={c} className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-border hover:border-primary/30 cursor-pointer">{c}</span>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* CONTEXT PANEL */}
        <div className="space-y-4">
          <GlassCard className="reveal">
            <div className="text-xs text-muted-foreground mb-1">Current Topic</div>
            <div className="text-sm">
              <span className="text-muted-foreground">Physics</span>
              <ChevronRight className="inline w-3 h-3 mx-1 text-muted-foreground" />
              <span className="text-muted-foreground">Electromagnetic Induction</span>
              <ChevronRight className="inline w-3 h-3 mx-1 text-muted-foreground" />
              <span className="text-primary font-medium">Faraday's Law</span>
            </div>
          </GlassCard>

          <GlassCard className="reveal text-center">
            <div className="text-xs text-muted-foreground mb-3">Topic Mastery</div>
            <MasteryRing value={mastery} size={140} />
            <div className="text-sm text-muted-foreground mt-3">Topics mastered: 3 / 8</div>
            <div className="mt-4 grid grid-cols-8 gap-1">
              {[1,1,1,2,3,3,3,3].map((s, i) => (
                <div key={i} className="aspect-square rounded-full" style={{
                  background: s === 1 ? "var(--success)" : s === 2 ? "var(--warning)" : "rgba(255,255,255,0.1)"
                }} />
              ))}
            </div>
          </GlassCard>

          <GlassCard className="reveal">
            <div className="text-sm font-semibold mb-3">What to learn next</div>
            <div className="space-y-2">
              {[["Lenz's Law", 38], ["Self Induction", 22], ["Mutual Induction", 12]].map(([t, v]) => (
                <button key={t as string} className="w-full flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-border hover:border-primary/30 transition text-left">
                  <div className="text-sm flex-1">{t}</div>
                  <div className="text-xs text-muted-foreground">{v}%</div>
                  <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="reveal">
            <div className="flex items-center gap-2 mb-3">
              <Volume2 className="w-4 h-4 text-primary" />
              <div className="text-sm font-semibold">Voice Interface</div>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Language</span>
                <span className="px-2 py-1 rounded-md bg-white/5 border border-border">{profile.language}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Speed</span>
                <span className="px-2 py-1 rounded-md bg-white/5 border border-border">Normal</span>
              </div>
              <button className="w-full mt-2 text-xs py-2 rounded-lg bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25">
                🔊 Test Voice
              </button>
              <p className="text-[11px] text-muted-foreground">VidyaAI can read explanations aloud in your language.</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
