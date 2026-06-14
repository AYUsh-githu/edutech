import { ReactNode, useEffect, useId, useRef, useState } from "react";
import { TrendingUp, TrendingDown, Sparkles } from "lucide-react";

export function GlassCard({
  children,
  className = "",
  glow = false,
  noTilt = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  noTilt?: boolean;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Single-direction tilt: always leans forward (top tilts back, bottom lifts toward viewer).
  // No cursor-tracking — consistent, clean, one direction only.
  const handleMouseEnter = () => {
    if (noTilt) return;
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(900px) rotateX(4deg) translateZ(10px) translateY(-3px)";
    el.style.transition =
      "transform 0.35s cubic-bezier(0.34,1.56,0.64,1)";
    const shine = el.querySelector(".card-shine") as HTMLElement;
    if (shine) {
      shine.style.opacity = "1";
      // Shine fixed at top-centre — matches the forward-lean direction
      shine.style.backgroundImage =
        "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(255,255,255,0.07) 0%, transparent 70%)";
    }
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(900px) rotateX(0deg) translateZ(0) translateY(0)";
    el.style.transition =
      "transform 0.55s cubic-bezier(0.34,1.56,0.64,1)";
    const shine = el.querySelector(".card-shine") as HTMLElement;
    if (shine) shine.style.opacity = "0";
  };

  return (
    <div
      ref={ref}
      className={`glass glass-hover p-6 relative overflow-hidden ${className}`}
      style={{
        ...style,
        transformStyle: "preserve-3d",
        ...(glow
          ? {
              boxShadow:
                "0 0 0 1px rgba(255,107,43,0.2), 0 20px 60px -20px rgba(255,107,43,0.25)",
            }
          : {}),
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top-edge shine overlay — appears on hover */}
      <div
        className="card-shine pointer-events-none absolute inset-0 transition-opacity duration-300 rounded-[20px]"
        style={{ opacity: 0 }}
      />
      <div className="pointer-events-none absolute top-0 inset-x-4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-full" />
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
    <GlassCard className="reveal hover-lift">
      <div className="flex items-start justify-between">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorMap[color]}`}
        >
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-xs ${
              trend.dir === "up"
                ? "text-[var(--success)]"
                : "text-destructive"
            }`}
          >
            {trend.dir === "up" ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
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
  const c =
    color ??
    (value >= 75
      ? "var(--success)"
      : value >= 50
      ? "var(--warning)"
      : "var(--destructive)");
  const ref = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="w-full h-2 rounded-full bg-white/5 overflow-hidden relative"
    >
      <div
        className="h-full rounded-full relative overflow-hidden"
        style={{
          width: animated ? `${value}%` : "0%",
          background: `linear-gradient(90deg, ${c}, ${c})`,
          transition: "width 1s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2.5s linear infinite",
          }}
        />
        <div className="absolute right-0 top-0 h-full w-4 rounded-full"
          style={{ background: `radial-gradient(ellipse, ${c}, transparent)`, opacity: 0.6 }} />
      </div>
    </div>
  );
}

export function MasteryRing({
  value,
  size = 120,
  label,
}: {
  value: number;
  size?: number;
  label?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `ringGrad-${uid}`;
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const displayValue = animated ? value : 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (displayValue / 100) * c;
  const angle = (displayValue / 100) * 2 * Math.PI;
  const dotX = size / 2 + r * Math.cos(angle);
  const dotY = size / 2 + r * Math.sin(angle);

  return (
    <div
      ref={ref}
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90 ring-glow">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="8"
          fill="none"
        />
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
          style={{
            transition: "stroke-dashoffset 1s cubic-bezier(0.16,1,0.3,1)",
          }}
        />
        {displayValue > 0 && displayValue < 100 && (
          <g>
            <circle cx={dotX} cy={dotY} r={7} fill="#FF6B2B" opacity="0.3">
              <animate
                attributeName="r"
                values="6;10;6"
                dur="2s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.4;0.1;0.4"
                dur="2s"
                repeatCount="indefinite"
              />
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
        {label && (
          <div className="text-[10px] text-muted-foreground mt-0.5">
            {label}
          </div>
        )}
      </div>
    </div>
  );
}

export function MasteryBadge({
  level,
}: {
  level: "Beginner" | "Learner" | "Proficient" | "Expert";
}) {
  const map = {
    Beginner: "bg-destructive/15 text-destructive border-destructive/30",
    Learner:
      "bg-[var(--warning)]/15 text-[var(--warning)] border-[var(--warning)]/30",
    Proficient:
      "bg-[var(--info)]/15 text-[var(--info)] border-[var(--info)]/30",
    Expert:
      "bg-[var(--success)]/15 text-[var(--success)] border-[var(--success)]/30",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border ${map[level]}`}>
      {level}
    </span>
  );
}

export function AIThinking() {
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground p-3 rounded-xl bg-white/[0.03] border border-border max-w-[160px]">
      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
        <Sparkles className="w-3 h-3 text-primary animate-pulse" />
      </div>
      <span className="dot-pulse"><span /><span /><span /></span>
    </div>
  );
}

export function LangPill({
  name,
  native,
  active,
}: {
  name: string;
  native: string;
  active?: boolean;
}) {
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

// ─── MagneticButton ──────────────────────────────────────────────────────────
// On hover: lifts cleanly upward. On leave: springs back with bounce easing.
// No cursor-tracking — the button no longer chases the mouse.
export function MagneticButton({
  children,
  className = "",
  onClick,
  as: Tag = "button",
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  as?: "button" | "div";
}) {
  const ref = useRef<HTMLElement>(null);

  const handleMouseEnter = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translateY(-6px)";
    el.style.transition = "transform 0.28s cubic-bezier(0.34,1.56,0.64,1)";
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translateY(0px)";
    el.style.transition = "transform 0.45s cubic-bezier(0.34,1.56,0.64,1)";
  };

  return (
    <Tag
      ref={ref as any}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function RippleButton({
  children,
  className = "",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.25);
      transform: translate(-50%, -50%);
      left: ${e.clientX - rect.left}px;
      top: ${e.clientY - rect.top}px;
      pointer-events: none;
      animation: ripple-expand 0.6s cubic-bezier(0.16,1,0.3,1) forwards;
    `;
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
    onClick?.();
  };

  return (
    <button ref={ref} onClick={handleClick} className={`ripple-btn ${className}`}>
      {children}
    </button>
  );
}

export function TypewriterText({
  text,
  speed = 18,
  className = "",
}: {
  text: string;
  speed?: number;
  className?: string;
}) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        setDone(true);
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <span className={className}>
      {displayed}
      {!done && (
        <span className="inline-block w-0.5 h-[1em] bg-primary ml-0.5 animate-pulse align-middle" />
      )}
    </span>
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
          style={{
            width: `${100 - i * 12}%`,
            animationDelay: `${i * 100}ms`,
          }}
        />
      ))}
      <div className="h-8 w-24 rounded-full bg-white/10 animate-pulse mt-4" />
    </div>
  );
}
