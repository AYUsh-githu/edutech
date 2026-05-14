import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/vidya/AppShell";
import { GlassCard } from "@/components/vidya/ui-bits";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — VidyaAI" }] }),
  component: () => (
    <AppShell title="Settings">
      <GlassCard className="reveal max-w-2xl">
        <h3 className="font-display font-bold text-xl mb-4">Account Settings</h3>
        <p className="text-muted-foreground text-sm">Profile, notifications, privacy and exam preferences live here.</p>
      </GlassCard>
    </AppShell>
  ),
});
