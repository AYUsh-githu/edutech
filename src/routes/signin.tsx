import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowRight, ArrowLeft, Sparkles, CheckCircle2, BookOpen, Target, Globe } from "lucide-react";
import { useStudent, StudentProfile } from "@/context/StudentContext";
import { useCursorSpotlight } from "@/hooks/use-cursor-spotlight";
import { MagneticButton } from "@/components/vidya/ui-bits";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/signin")({
  head: () => ({ meta: [{ title: "Welcome to VidyaAI — Get Started" }] }),
  component: SignInPage,
});

const CLASSES = ["Class 9", "Class 10", "Class 11", "Class 12"];
const STREAMS = ["Science (PCM)", "Science (PCB)", "Commerce", "Humanities"];
const STREAM_EXAM_MAP: Record<string, string[]> = {
  "Science (PCM)": ["JEE Mains", "JEE Advanced", "Board Exams"],
  "Science (PCB)": ["NEET", "Board Exams"],
  "Commerce": ["UPSC", "Board Exams"],
  "Humanities": ["UPSC", "Board Exams"],
};
function getExamsForStream(stream: string): string[] {
  return STREAM_EXAM_MAP[stream] ?? ["Board Exams"];
}
const LANGUAGES = [
  { name: "Hindi", char: "हि" },
  { name: "Telugu", char: "తె" },
  { name: "English", char: "En" },
];

function SignInPage() {
  useCursorSpotlight();
  const { saveProfile, isSignedIn } = useStudent();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [animDir, setAnimDir] = useState<"forward" | "back">("forward");

  // Form state
  const [form, setForm] = useState<Omit<StudentProfile, "signedIn">>({
    name: "",
    email: "",
    class: "Class 11",
    stream: "Science (PCM)",
    targetExam: "JEE Mains",
    examDate: (() => {
      const d = new Date();
      d.setFullYear(d.getFullYear() + 1);
      return d.toISOString().split("T")[0];
    })(),
    language: "Hindi",
    studyHoursPerDay: 4,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  // Reset targetExam when stream changes and current exam is no longer valid
  useEffect(() => {
    const validExams = getExamsForStream(form.stream);
    if (!validExams.includes(form.targetExam)) {
      setForm((f) => ({ ...f, targetExam: validExams[0] }));
    }
  }, [form.stream]);

  // If already signed in, redirect
  useEffect(() => {
    if (isSignedIn) navigate({ to: "/dashboard" });
  }, [isSignedIn, navigate]);

  const update = (field: string, value: string | number) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
  };

  const validate = (s: number): boolean => {
    const errs: Record<string, string> = {};
    if (s === 0 && !form.name.trim()) errs.name = "Please enter your name";
    if (s === 0 && form.name.trim().length < 2) errs.name = "Name must be at least 2 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const goNext = () => {
    if (!validate(step)) return;
    setAnimDir("forward");
    if (step < 2) setStep((s) => s + 1);
    else handleComplete();
  };

  const goBack = () => {
    setAnimDir("back");
    setStep((s) => s - 1);
  };

  const handleComplete = () => {
    setDone(true);
    setTimeout(() => {
      saveProfile({ ...form, signedIn: true });
      navigate({ to: "/dashboard" });
    }, 1800);
  };

  const firstName = form.name.trim().split(" ")[0] || "there";

  const steps = [
    { title: "Welcome! What's your name?", icon: Sparkles, sub: "Let's personalize your learning experience" },
    { title: "Tell us about your studies", icon: BookOpen, sub: "So we can align content to your curriculum" },
    { title: "Set your learning goals", icon: Target, sub: "We'll build your personalised plan right away" },
  ];

  if (done) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center cursor-spotlight grain">
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-primary/15 blur-3xl animate-drift" />
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-indigo-500/8 blur-3xl animate-drift" style={{ animationDelay: "-8s" }} />
        </div>
        <div className="text-center space-y-4 animate-fade-up">
          <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mx-auto"
            style={{ animation: "pulse-glow 1s ease-in-out infinite" }}>
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-display font-extrabold text-4xl">Namaste, {firstName}! 🎉</h2>
          <p className="text-muted-foreground text-lg">Setting up your personalised dashboard...</p>
          <div className="flex justify-center gap-1 pt-2">
            {[0,1,2].map((i) => (
              <span key={i} className="w-2 h-2 rounded-full bg-primary"
                style={{ animation: `blink 1.2s ${i * 0.2}s infinite` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 cursor-spotlight grain overflow-hidden animate-page-landing">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -bottom-60 -left-40 w-[700px] h-[700px] rounded-full bg-primary/12 blur-3xl animate-drift" />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-indigo-500/8 blur-3xl animate-drift" style={{ animationDelay: "-10s" }} />
      </div>

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mb-8">
        <span className="relative w-2.5 h-2.5">
          <span className="absolute inset-0 rounded-full bg-primary animate-pulse-glow" />
          <span className="relative block w-2.5 h-2.5 rounded-full bg-primary" />
        </span>
        <span className="font-display font-bold text-2xl">VidyaAI</span>
      </Link>

      {/* Card */}
      <div className="w-full max-w-lg">
        {/* Progress bar */}
        <div className="flex gap-2 mb-6">
          {steps.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full overflow-hidden bg-white/10">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: i <= step ? "100%" : "0%" }}
              />
            </div>
          ))}
        </div>

        {/* Step header */}
        <div className="mb-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/15 mb-3">
            {(() => { const Icon = steps[step].icon; return <Icon className="w-5 h-5 text-primary" />; })()}
          </div>
          <h2 className="font-display font-extrabold text-3xl">{steps[step].title}</h2>
          <p className="text-muted-foreground mt-1 text-sm">{steps[step].sub}</p>
        </div>

        {/* Form card */}
        <div
          key={step}
          className="glass p-8 space-y-5"
          style={{ animation: "fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both" }}
        >
          {/* STEP 0 — Name & Email */}
          {step === 0 && (
            <>
              <div>
                <label className="text-sm font-medium block mb-1.5">
                  Your full name <span className="text-destructive">*</span>
                </label>
                <input
                  autoFocus
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && goNext()}
                  placeholder="e.g. Aryan Sharma"
                  className={`w-full bg-white/[0.03] border rounded-xl px-4 py-3 text-base outline-none transition ${
                    errors.name ? "border-destructive" : "border-border"
                  }`}
                />
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="text-sm font-medium block mb-1.5">
                  Email <span className="text-muted-foreground text-xs">(optional)</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && goNext()}
                  placeholder="aryan@example.com"
                  className="w-full bg-white/[0.03] border border-border rounded-xl px-4 py-3 text-base outline-none"
                />
              </div>
              {form.name.trim().length >= 2 && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[var(--success)]/10 border border-[var(--success)]/30 animate-fade-up">
                  <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                  <span className="text-sm text-[var(--success)]">
                    Great to meet you, {form.name.trim().split(" ")[0]}! 👋
                  </span>
                </div>
              )}
            </>
          )}

          {/* STEP 1 — Class & Stream */}
          {step === 1 && (
            <>
              <div>
                <label className="text-sm font-medium block mb-2">Your current class</label>
                <div className="grid grid-cols-2 gap-2">
                  {CLASSES.map((c) => (
                    <button
                      key={c}
                      onClick={() => update("class", c)}
                      className={`py-2.5 px-3 rounded-xl border text-sm transition ${
                        form.class === c
                          ? "bg-primary text-primary-foreground border-primary font-semibold"
                          : "bg-white/[0.03] border-border text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Stream / Specialisation</label>
                <div className="space-y-2">
                  {STREAMS.map((s) => (
                    <button
                      key={s}
                      onClick={() => update("stream", s)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition ${
                        form.stream === s
                          ? "bg-primary/15 border-primary/50 text-primary"
                          : "bg-white/[0.03] border-border text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      {s}
                      {form.stream === s && <CheckCircle2 className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* STEP 2 — Goals */}
          {step === 2 && (
            <>
              <div>
                <label className="text-sm font-medium block mb-2">Target exam</label>
                <div className="grid grid-cols-2 gap-2">
                  {getExamsForStream(form.stream).map((e) => (
                    <button
                      key={e}
                      onClick={() => update("targetExam", e)}
                      className={`py-2.5 px-3 rounded-xl border text-sm transition ${
                        form.targetExam === e
                          ? "bg-primary text-primary-foreground border-primary font-semibold"
                          : "bg-white/[0.03] border-border text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium block mb-1.5">Exam date</label>
                <input
                  type="date"
                  value={form.examDate}
                  onChange={(e) => update("examDate", e.target.value)}
                  className="w-full bg-white/[0.03] border border-border rounded-xl px-4 py-3 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">
                  Preferred language <Globe className="w-3.5 h-3.5 inline ml-1 text-muted-foreground" />
                </label>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.name}
                      onClick={() => update("language", l.name)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm transition ${
                        form.language === l.name
                          ? "bg-primary/15 border-primary/50 text-primary"
                          : "bg-white/[0.03] border-border text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      <span className="font-display font-bold text-xs">{l.char}</span>
                      {l.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium block mb-1.5">
                  Daily study goal: <span className="text-primary font-bold">{form.studyHoursPerDay}h / day</span>
                </label>
                <input
                  type="range" min={1} max={8} value={form.studyHoursPerDay}
                  onChange={(e) => update("studyHoursPerDay", Number(e.target.value))}
                  className="w-full accent-[var(--primary)]"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>1h</span><span>8h</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mt-5">
          <button
            onClick={goBack}
            disabled={step === 0}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition disabled:opacity-0 disabled:pointer-events-none"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <MagneticButton
            onClick={goNext}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-6 py-3 font-semibold hover:bg-primary-glow transition btn-shine"
          >
            {step < 2 ? (
              <><span>Continue</span> <ArrowRight className="w-4 h-4" /></>
            ) : (
              <><Sparkles className="w-4 h-4" /><span>Start Learning!</span></>
            )}
          </MagneticButton>
        </div>

        {/* Step counter */}
        <p className="text-center text-xs text-muted-foreground mt-4">
          Step {step + 1} of {steps.length}
        </p>
      </div>
    </div>
  );
}
