import { ReactNode, useId, useRef } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export function GlassCard({
  children,
  className = "",
  glow = false,
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={`glass glass-hover p-6 relative ${className}`}
      style={
        glow
          ? { boxShadow: "0 0 0 1px rgba(255,107,43,0.2), 0 20px 60px -20px rgba(255,107,43,0.25)" }
          : undefined
      }
    >
      {children}
    </div>
  );
}

export function StatCard({
  icon: Icon,
  label,
  value,
  trend,
  color = "primary",
}: {
  icon: any;
  label: string;
  value: string;
  trend?: { dir: "up" | "down"; text: string };
  color?: "primary" | "success" | "warning" | "info";
}) {
  const colorMap: Record<string, string> = {
    primary: "text-primary bg-primary/10",
    success: "text-[var(--success)] bg-[var(--success)]/10",
    warning: "text-[var(--warning)] bg-[var(--warning)]/10",
    info: "text-[var(--info)] bg-[var(--info)]/10",
  };
  return (
    <GlassCard className="reveal">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs ${trend.dir === "up" ? "text-[var(--success)]" : "text-destructive"}`}>
            {trend.dir === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend.text}
          </div>
        )}
      </div>
      <div className="mt-4 font-display font-bold text-3xl">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </GlassCard>
  );
}

export function MasteryBar({ value, color }: { value: number; color?: string }) {
  const c = color ?? (value >= 75 ? "var(--success)" : value >= 50 ? "var(--warning)" : "var(--destructive)");
  return (
    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden relative">
      <div
        className="h-full rounded-full relative overflow-hidden transition-all duration-1000"
        style={{
          width: `${value}%`,
          background: `linear-gradient(90deg, ${c}, ${c})`,
        }}
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2.5s linear infinite",
          }}
        />
      </div>
    </div>
  );
}

export function MasteryRing({ value, size = 120, label }: { value: number; size?: number; label?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `ringGrad-${uid}`;
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  const angle = (value / 100) * 2 * Math.PI - Math.PI / 2;
  const dotX = size / 2 + r * Math.cos(angle);
  const dotY = size / 2 + r * Math.sin(angle);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={`url(#${gradId})`}
          strokeWidth="8"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />
        {value > 0 && value < 100 && (
          <g className="rotate-0">
            <circle cx={dotX} cy={dotY} r={7} fill="#FF6B2B" opacity="0.3">
              <animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx={dotX} cy={dotY} r={3.5} fill="#FF8C5A" />
          </g>
        )}
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF6B2B" />
            <stop offset="100%" stopColor="#FF8C5A" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <div className="font-display font-bold text-2xl">{value}%</div>
        {label && <div className="text-[10px] text-muted-foreground mt-0.5">{label}</div>}
      </div>
    </div>
  );
}

export function MasteryBadge({ level }: { level: "Beginner" | "Learner" | "Proficient" | "Expert" }) {
  const map = {
    Beginner: "bg-destructive/15 text-destructive border-destructive/30",
    Learner: "bg-[var(--warning)]/15 text-[var(--warning)] border-[var(--warning)]/30",
    Proficient: "bg-[var(--info)]/15 text-[var(--info)] border-[var(--info)]/30",
    Expert: "bg-[var(--success)]/15 text-[var(--success)] border-[var(--success)]/30",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border ${map[level]}`}>{level}</span>
  );
}

export function AIThinking() {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <span className="dot-pulse"><span /><span /><span /></span>
      <span>VidyaAI is thinking...</span>
    </div>
  );
}

export function LangPill({ name, native, active }: { name: string; native: string; active?: boolean }) {
  return (
    <button
      className={`shrink-0 px-4 py-2 rounded-full border text-sm transition ${
        active
          ? "bg-primary/15 border-primary/40 text-primary"
          : "bg-white/5 border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
      }`}
    >
      <span className="font-medium">{name}</span>
      <span className="ml-2 opacity-60">{native}</span>
    </button>
  );
}

export function MagneticButton({
  children,
  className = "",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    el.style.transition = "transform 0.1s linear";
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0, 0)";
    el.style.transition = "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)";
  };

  return (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </button>
  );
}

export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div className="glass p-6 space-y-3">
      <div className="h-4 w-1/3 rounded bg-white/10 animate-pulse" />
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 rounded bg-white/5 animate-pulse"
          style={{ width: `${100 - i * 12}%`, animationDelay: `${i * 100}ms` }}
        />
      ))}
      <div className="h-8 w-24 rounded-full bg-white/10 animate-pulse mt-4" />
    </div>
  );
}
