import { Bell, Search, ChevronDown, Menu, Home, Bot, FileText, Calendar, Globe, Shield, BarChart3, Settings, Flame, Sparkles, LogOut } from "lucide-react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useStudent, getFirstName } from "@/context/StudentContext";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: Home },
  { to: "/tutor", label: "AI Tutor", icon: Bot },
  { to: "/feedback", label: "Feedback Studio", icon: FileText },
  { to: "/planner", label: "Study Planner", icon: Calendar },
  { to: "/languages", label: "Language Settings", icon: Globe },
  { to: "/integrity", label: "Integrity Suite", icon: Shield },
  { to: "/progress", label: "My Progress", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function TopHeader({ title }: { title: string }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { profile, avatarInitial, clearProfile } = useStudent();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="flex items-center gap-3 px-4 lg:px-6 py-4">
        {/* Mobile menu */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button className="glass w-10 h-10 flex items-center justify-center hover:border-primary/30 transition" aria-label="Open menu">
                <Menu className="w-4 h-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] bg-background/95 backdrop-blur-xl border-border p-0">
              <div className="px-6 py-6">
                <Link to="/" className="flex items-center gap-2">
                  <span className="relative w-2.5 h-2.5">
                    <span className="absolute inset-0 rounded-full bg-primary animate-pulse-glow" />
                    <span className="relative block w-2.5 h-2.5 rounded-full bg-primary" />
                  </span>
                  <span className="font-display font-bold text-xl tracking-tight">VidyaAI</span>
                </Link>
              </div>
              <div className="px-4 pb-4">
                <div className="glass p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {avatarInitial}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">
                      Namaste, {getFirstName(profile.name)} 👋
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {profile.class} · {profile.stream.split(" ")[0]}
                    </div>
                  </div>
                </div>
              </div>
              <nav className="px-3 space-y-1">
                {navItems.map((it) => {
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
              <div className="p-4 mt-4">
                <div className="glass px-3 py-2.5 flex items-center gap-2 text-sm">
                  <Flame className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">Today's Streak:</span>
                  <span className="text-primary font-semibold ml-auto">7 days 🔥</span>
                </div>
              </div>
              <div className="p-4">
                <button
                  onClick={() => { clearProfile(); navigate({ to: "/signin" }); }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-white/5 transition"
                >
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <h1 className="font-display font-bold text-xl lg:text-2xl tracking-tight truncate">{title}</h1>

        <div className="hidden md:flex flex-1 max-w-md mx-auto">
          <div className="glass flex items-center gap-2 px-4 py-2 w-full">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              className="bg-transparent outline-none text-sm flex-1 placeholder:text-muted-foreground"
              placeholder="Search topics, subjects..."
            />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2 lg:gap-3">
          <button className="glass px-3 py-1.5 text-xs flex items-center gap-1.5 hover:border-primary/30 transition">
            🇮🇳 <span className="font-semibold">{profile.language.slice(0, 3)}</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          <button className="bell-hover glass relative w-10 h-10 flex items-center justify-center hover:border-primary/30 transition">
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-destructive animate-pulse" />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-bold text-sm cursor-pointer hover:ring-2 hover:ring-primary/60 hover:ring-offset-2 hover:ring-offset-background transition-all duration-200">
            {avatarInitial}
          </div>
        </div>
      </div>
    </header>
  );
}
