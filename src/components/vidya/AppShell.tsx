import { ReactNode, useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AppSidebar } from "./Sidebar";
import { TopHeader } from "./TopHeader";
import { useCursorSpotlight, useReveal } from "@/hooks/use-cursor-spotlight";
import { useStudent } from "@/context/StudentContext";

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  useCursorSpotlight();
  useReveal();
  const navigate = useNavigate();
  const { isSignedIn } = useStudent();

  // Route guard — redirect to /signin if not signed in
  useEffect(() => {
    if (!isSignedIn) {
      navigate({ to: "/signin" });
    }
  }, [isSignedIn, navigate]);

  // Don't render content while redirecting
  if (!isSignedIn) return null;

  return (
    <div className="min-h-screen flex w-full cursor-spotlight grain relative">
      {/* Ambient gradient mesh */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -bottom-60 -left-60 w-[700px] h-[700px] rounded-full blur-3xl animate-drift"
          style={{ background: "radial-gradient(circle, rgba(255,107,43,0.12) 0%, rgba(255,107,43,0.04) 50%, transparent 70%)" }}
        />
        <div className="absolute -top-60 -right-60 w-[600px] h-[600px] rounded-full blur-3xl animate-drift"
          style={{ background: "radial-gradient(circle, rgba(79,70,229,0.08) 0%, rgba(79,70,229,0.03) 50%, transparent 70%)", animationDelay: "-10s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full blur-3xl animate-drift opacity-30"
          style={{ background: "radial-gradient(ellipse, rgba(255,107,43,0.04) 0%, transparent 70%)", animationDelay: "-5s" }}
        />
      </div>
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopHeader title={title} />
        <main key={title} className="flex-1 p-6 lg:p-8 max-w-[1500px] w-full mx-auto animate-page-landing">
          {children}
        </main>
      </div>
    </div>
  );
}
