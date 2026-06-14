import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/vidya/AppShell";
import { GlassCard, MagneticButton } from "@/components/vidya/ui-bits";
import { User, Calendar as CalIcon, Bell, ShieldAlert, Save } from "lucide-react";
import { toast } from "sonner";
import { useStudent } from "@/context/StudentContext";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — VidyaAI" }] }),
  component: SettingsPage,
});

const exams = ["JEE Mains", "JEE Advanced", "NEET", "UPSC", "Board Exams"] as const;

function SettingsPage() {
  const { profile, updateProfile, avatarInitial } = useStudent();
  const [name, setName] = useState<string>(profile.name);
  const [email, setEmail] = useState<string>(profile.email);
  const [studentClass, setStudentClass] = useState<string>(profile.class);
  const [stream, setStream] = useState<string>(profile.stream);
  const [exam, setExam] = useState<string>(profile.targetExam);
  const [examDate, setExamDate] = useState<string>(profile.examDate);
  const [hours, setHours] = useState<number>(profile.studyHoursPerDay);

  const [notifs, setNotifs] = useState({
    study: true,
    countdown: true,
    weekly: true,
    badges: true,
    email: false,
  });
  const [shareData, setShareData] = useState(true);

  const handleSave = () => {
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    updateProfile({
      name,
      email,
      class: studentClass,
      stream,
      targetExam: exam,
      examDate,
      studyHoursPerDay: hours,
    });
    toast.success("Settings saved!", {
      description: "Your preferences have been updated.",
    });
  };

  return (
    <AppShell title="Settings">
      <div className="space-y-6 max-w-3xl">
        {/* PROFILE */}
        <GlassCard className="reveal">
          <div className="flex items-center gap-2 mb-5">
            <User className="w-4 h-4 text-primary" />
            <h3 className="font-display font-bold text-lg">Profile</h3>
          </div>
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-bold text-2xl">
              {avatarInitial}
            </div>
            <button className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-border hover:border-primary/30">
              Change Photo
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <div className="text-xs text-muted-foreground mb-1.5">Name</div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/[0.03] border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary/40"
              />
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1.5">Email</div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/[0.03] border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary/40"
              />
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1.5">Class</div>
              <select
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full bg-white/[0.03] border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary/40"
              >
                {["Class 9", "Class 10", "Class 11", "Class 12", "Drop year"].map((o) => (
                  <option key={o} value={o} className="bg-background">
                    {o}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1.5">Stream</div>
              <select
                value={stream}
                onChange={(e) => setStream(e.target.value)}
                className="w-full bg-white/[0.03] border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary/40"
              >
                {["Science (PCM)", "Science (PCB)", "Commerce", "Humanities"].map((o) => (
                  <option key={o} value={o} className="bg-background">
                    {o}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </GlassCard>

        {/* EXAM CONFIG */}
        <GlassCard className="reveal">
          <div className="flex items-center gap-2 mb-5">
            <CalIcon className="w-4 h-4 text-primary" />
            <h3 className="font-display font-bold text-lg">Exam Configuration</h3>
          </div>
          <div className="text-xs text-muted-foreground mb-2">Target exam</div>
          <div className="flex flex-wrap gap-2 mb-5">
            {exams.map((e) => (
              <button
                key={e}
                onClick={() => setExam(e)}
                className={`text-xs px-3 py-1.5 rounded-full border transition ${
                  exam === e
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-white/5 border-border text-muted-foreground hover:border-primary/30"
                }`}
              >
                {e}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-3 mb-5">
            <div>
              <div className="text-xs text-muted-foreground mb-1.5">Exam date</div>
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full bg-white/[0.03] border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary/40"
              />
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1.5">Daily study goal</div>
              <div className="glass px-3 py-2.5 flex items-center gap-3">
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="flex-1 accent-[var(--primary)]"
                />
                <span className="text-sm font-semibold text-primary w-20 text-right">
                  {hours} h / day
                </span>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* NOTIFICATIONS */}
        <GlassCard className="reveal">
          <div className="flex items-center gap-2 mb-5">
            <Bell className="w-4 h-4 text-primary" />
            <h3 className="font-display font-bold text-lg">Notifications</h3>
          </div>
          <div className="space-y-1">
            <ToggleRow
              label="Study reminders"
              value={notifs.study}
              onChange={(v) => setNotifs({ ...notifs, study: v })}
            />
            <ToggleRow
              label="Exam countdown alerts"
              value={notifs.countdown}
              onChange={(v) => setNotifs({ ...notifs, countdown: v })}
            />
            <ToggleRow
              label="Weekly progress report"
              value={notifs.weekly}
              onChange={(v) => setNotifs({ ...notifs, weekly: v })}
            />
            <ToggleRow
              label="Achievement badges"
              value={notifs.badges}
              onChange={(v) => setNotifs({ ...notifs, badges: v })}
            />
            <ToggleRow
              label="Email notifications"
              value={notifs.email}
              onChange={(v) => setNotifs({ ...notifs, email: v })}
            />
          </div>
        </GlassCard>

        {/* PRIVACY */}
        <GlassCard className="reveal">
          <div className="flex items-center gap-2 mb-5">
            <ShieldAlert className="w-4 h-4 text-primary" />
            <h3 className="font-display font-bold text-lg">Privacy & Data</h3>
          </div>
          <ToggleRow
            label="Share anonymous learning data for AI improvement"
            value={shareData}
            onChange={setShareData}
          />
          <button
            onClick={() =>
              toast.error("Are you sure?", { description: "This will permanently delete your data." })
            }
            className="mt-4 text-sm text-destructive hover:underline"
          >
            Delete all my data
          </button>
        </GlassCard>

        <MagneticButton
          onClick={handleSave}
          className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl py-3.5 font-semibold hover:bg-primary-glow transition btn-shine"
        >
          <Save className="w-4 h-4" /> Save Changes
        </MagneticButton>
      </div>
    </AppShell>
  );
}

function ToggleRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="w-full flex items-center justify-between py-3 border-b border-border last:border-0 text-left"
    >
      <span className="text-sm">{label}</span>
      <span className={`relative w-10 h-6 rounded-full transition ${value ? "bg-primary" : "bg-white/10"}`}>
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${
            value ? "left-[18px]" : "left-0.5"
          }`}
        />
      </span>
    </button>
  );
}
