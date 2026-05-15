import { Link, useRouterState } from "@tanstack/react-router";
import {
  Home, Bot, FileText, Calendar, Globe, Shield, BarChart3, Settings, Flame, Sparkles,
} from "lucide-react";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: Home },
  { to: "/tutor", label: "AI Tutor", icon: Bot },
  { to: "/feedback", label: "Feedback Studio", icon: FileText },
  { to: "/planner", label: "Study Planner", icon: Calendar },
  { to: "/languages", label: "Language Settings", icon: Globe },
  { to: "/integrity", label: "Integrity Suite", icon: Shield },
  { to: "/progress", label: "My Progress", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="hidden lg:flex w-[240px] shrink-0 flex-col border-r border-border bg-background/60 backdrop-blur-xl sticky top-0 h-screen z-30">
      <div className="px-6 py-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="relative flex items-center justify-center w-2.5 h-2.5">
            <span className="absolute inset-0 rounded-full bg-primary animate-pulse-glow" />
            <span className="relative w-2.5 h-2.5 rounded-full bg-primary" />
          </span>
          <span className="font-display font-bold text-xl tracking-tight">VidyaAI</span>
        </Link>
      </div>

      <div className="px-4 pb-4">
        <div className="glass p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-bold">
            A
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium truncate">Namaste, Aryan 👋</div>
            <div className="text-xs text-muted-foreground truncate">Class 11 · Science</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto scrollbar-none">
        {items.map((it) => {
          const active = path === it.to;
          const Icon = it.icon;
          return (
            <Link
              key={it.to}
              to={it.to}
              className={`nav-sweep group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                active
                  ? "bg-primary/10 text-primary border-l-2 border-primary"
                  : "border-l-2 border-transparent text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{it.label}</span>
              {active && <Sparkles className="w-3 h-3 ml-auto opacity-60" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4">
        <div className="glass px-3 py-2.5 flex items-center gap-2 text-sm">
          <Flame className="w-4 h-4 text-primary" />
          <span className="text-muted-foreground">Today's Streak:</span>
          <span className="text-primary font-semibold ml-auto">7 days</span>
        </div>
      </div>
    </aside>
  );
}
