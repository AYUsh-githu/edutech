import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/vidya/AppShell";
import { GlassCard } from "@/components/vidya/ui-bits";
import { Check, Volume2 } from "lucide-react";
import { useStudent } from "@/context/StudentContext";
import { toast } from "sonner";

export const Route = createFileRoute("/languages")({
  head: () => ({ meta: [{ title: "Language & Voice — VidyaAI" }] }),
  component: LanguagesPage,
});

const LANGS = [
  { name: "Hindi", native: "हिंदी", char: "हि", supported: true },
  { name: "Telugu", native: "తెలుగు", char: "తె", supported: true },
  { name: "Tamil", native: "தமிழ்", char: "த", supported: true },
  { name: "Bengali", native: "বাংলা", char: "ব", supported: true },
  { name: "Marathi", native: "मराठी", char: "म", supported: true },
  { name: "Kannada", native: "ಕನ್ನಡ", char: "ಕ", supported: true },
  { name: "Gujarati", native: "ગુજરાતી", char: "ગ", supported: true },
  { name: "Malayalam", native: "മലയാളം", char: "മ", supported: true },
  { name: "Odia", native: "ଓଡ଼ିଆ", char: "ଓ", supported: true },
  { name: "Punjabi", native: "ਪੰਜਾਬੀ", char: "ਪ", supported: true },
  { name: "Assamese", native: "অসমীয়া", char: "অ", supported: false },
  { name: "Urdu", native: "اردو", char: "ا", supported: false },
];

function LanguagesPage() {
  const { profile, updateProfile } = useStudent();
  const active = profile.language;
  const setActive = (lang: string) => {
    updateProfile({ language: lang });
    toast.success(`Language updated to ${lang}`);
  };

  return (
    <AppShell title="Language & Voice">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="reveal flex items-center gap-3 flex-wrap">
          <p className="text-muted-foreground flex-1">VidyaAI speaks your language — literally.</p>
          <span className="text-xs px-3 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary">Currently: {active} 🇮🇳</span>
        </div>

        <GlassCard className="reveal">
          <h3 className="font-display font-bold text-lg mb-5">Choose your learning language</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {LANGS.map((l) => {
              const isActive = active === l.name;
              return (
                <button
                  key={l.name}
                  disabled={!l.supported}
                  onClick={() => setActive(l.name)}
                  className={`relative p-4 rounded-2xl border text-left transition ${
                    isActive ? "border-primary/50 bg-primary/10 shadow-[0_0_30px_-10px_rgba(255,107,43,0.4)]" :
                    l.supported ? "border-border bg-white/[0.03] hover:border-primary/30" : "border-border bg-white/[0.02] opacity-50"
                  }`}
                >
                  <div className="font-display font-extrabold text-4xl text-center text-gradient-orange mb-2">{l.char}</div>
                  <div className="text-sm font-semibold">{l.name}</div>
                  <div className="text-xs text-muted-foreground">{l.native}</div>
                  <div className={`mt-2 inline-block text-[10px] px-2 py-0.5 rounded-full border ${
                    l.supported ? "bg-[var(--success)]/10 text-[var(--success)] border-[var(--success)]/30" : "bg-white/5 text-muted-foreground border-border"
                  }`}>
                    {l.supported ? "Full support ✓" : "Coming soon"}
                  </div>
                  {isActive && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="reveal">
          <h3 className="font-display font-bold text-lg mb-5">Configure Voice Input & Output</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <ToggleRow label="Voice Input" defaultOn />
              <SelectRow label="Voice Language" value={active} />
              <SelectRow label="Accent" value="Standard" />
              <ToggleRow label="Noise Cancellation" defaultOn />
            </div>
            <div>
              <ToggleRow label="Text-to-Speech Output" defaultOn />
              <SelectRow label="Speed" value="1x" />
              <SelectRow label="Voice Type" value="Priya (Female)" />
              <button className="mt-3 inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-primary/15 border border-primary/30 text-primary">
                <Volume2 className="w-3.5 h-3.5" /> Test Voice
              </button>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">VidyaAI uses on-device AI for private voice processing.</p>
        </GlassCard>

        <GlassCard className="reveal">
          <h3 className="font-display font-bold text-lg mb-5">Content Preferences</h3>
          <div className="space-y-3">
            <ToggleRow label="Show transliteration (Roman script alongside native)" />
            <ToggleRow label="Hinglish mode (concepts in Hindi, technical terms in English)" defaultOn />
            <ToggleRow label="English fallback when topic not translated" defaultOn />
          </div>
        </GlassCard>

        <GlassCard glow className="reveal">
          <div className="text-sm text-muted-foreground mb-2">Live preview — Newton's First Law in {active}</div>
          <div className="text-lg font-display leading-snug">
            {active === "Hindi" && "न्यूटन का पहला नियम कहता है कि कोई वस्तु तब तक अपनी विरामावस्था या एकसमान गति में बनी रहेगी जब तक उस पर कोई बाहरी बल न लगाया जाए।"}
            {active === "Tamil" && "நியூட்டனின் முதல் விதி: ஒரு பொருளின் மீது வெளிப்புற விசை செயல்படாதவரை, அது அதன் ஓய்வு அல்லது சீரான வேக நிலையில் தொடர்ந்து இருக்கும்."}
            {active === "Telugu" && "న్యూటన్ యొక్క మొదటి నియమం: ఒక వస్తువు పై బాహ్య శక్తి పనిచేయనంత వరకు అది తన విశ్రాంతి లేదా ఏకరీతి గమన స్థితిలో ఉంటుంది."}
            {!["Hindi","Tamil","Telugu"].includes(active) && `Newton's First Law: An object remains at rest or in uniform motion unless acted upon by an external force. (sample in ${active})`}
          </div>
          <button className="mt-4 inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-white/5 border border-border hover:border-primary/30">
            <Volume2 className="w-3.5 h-3.5" /> Listen
          </button>
        </GlassCard>
      </div>
    </AppShell>
  );
}

function ToggleRow({ label, defaultOn }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="text-sm">{label}</span>
      <button onClick={() => setOn(!on)} className={`w-11 h-6 rounded-full p-0.5 transition ${on ? "bg-primary" : "bg-white/10"}`}>
        <div className={`w-5 h-5 rounded-full bg-white transition-transform ${on ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}
function SelectRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm px-3 py-1 rounded-md bg-white/5 border border-border">{value}</span>
    </div>
  );
}
