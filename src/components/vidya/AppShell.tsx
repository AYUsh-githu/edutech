import { ReactNode } from "react";
import { AppSidebar } from "./Sidebar";
import { TopHeader } from "./TopHeader";
import { useCursorSpotlight, useReveal } from "@/hooks/use-cursor-spotlight";

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  useCursorSpotlight();
  useReveal();
  return (
    <div className="min-h-screen flex w-full cursor-spotlight relative">
      {/* Ambient orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl animate-drift" />
        <div className="absolute bottom-0 -left-40 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-3xl animate-drift" style={{ animationDelay: "-10s" }} />
      </div>
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopHeader title={title} />
        <main className="flex-1 p-6 lg:p-8 max-w-[1500px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
