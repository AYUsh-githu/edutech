import { Bell, Search, ChevronDown } from "lucide-react";

export function TopHeader({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="flex items-center gap-4 px-6 py-4">
        <h1 className="font-display font-bold text-2xl tracking-tight">{title}</h1>
        <div className="hidden md:flex flex-1 max-w-md mx-auto">
          <div className="glass flex items-center gap-2 px-4 py-2 w-full">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              className="bg-transparent outline-none text-sm flex-1 placeholder:text-muted-foreground"
              placeholder="Search topics, subjects..."
            />
          </div>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <button className="glass px-3 py-1.5 text-xs flex items-center gap-1.5 hover:border-primary/30 transition">
            🇮🇳 <span className="font-semibold">हिं</span> <ChevronDown className="w-3 h-3" />
          </button>
          <button className="glass relative w-10 h-10 flex items-center justify-center hover:border-primary/30 transition">
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-destructive" />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-bold text-sm">
            A
          </div>
        </div>
      </div>
    </header>
  );
}
