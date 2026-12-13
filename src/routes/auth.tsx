import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { HardHat, Lock, Navigation, Play, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell, BigButton } from "@/components/pulse/shell";
import { supabase } from "@/integrations/supabase/client";
import { startDemoSession } from "@/lib/demo-session";
import { useGhost } from "@/lib/ghost-demo";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "PulseRoute — Driver Sign In | Apex Move Dynamics" },
      {
        name: "description",
        content:
          "Watch the PulseRoute courier-to-dispatch walkthrough, explore as Marcus Vance, or sign in with Apex Move Dynamics staff credentials.",
      },
      { property: "og:title", content: "PulseRoute — Driver Sign In" },
      {
        property: "og:description",
        content: "Secure sign-in for Apex Move Dynamics couriers and dispatch supervisors.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignIn,
});

function SignIn() {
  const navigate = useNavigate();
  const { start, running } = useGhost();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<"demo" | "password" | null>(null);

  /** Local-only demo courier session — no network auth call, so it can never fail. */
  function signInDemo() {
    setBusy("demo");
    startDemoSession();
    toast.success("Signed in as demo courier (Marcus Vance)");
    navigate({ to: "/manifest", replace: true });
    setBusy(null);
  }



  async function signInPassword(event: React.FormEvent) {
    event.preventDefault();
    setBusy("password");
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      navigate({ to: "/shift-start" });
    } catch {
      toast.error("Those credentials didn't match.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <AppShell className="flex flex-col">
      <div className="safe-top flex flex-1 flex-col justify-center gap-6 px-5 pb-10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-[0_10px_30px_-10px_var(--primary)]">
            <Navigation className="h-6 w-6 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">PulseRoute</h1>
            <p className="text-xs font-medium text-muted-foreground">Apex Move Dynamics</p>
          </div>
        </div>

        <section aria-labelledby="explore-title" className="space-y-4 rounded-xl border border-border bg-card p-4">
          <div>
            <h2 id="explore-title" className="text-lg font-bold">Explore PulseRoute</h2>
            <p className="mt-1 text-sm text-muted-foreground">Watch the experience or try it yourself. No account needed.</p>
          </div>
          <div className="space-y-2">
            <BigButton onClick={start} disabled={busy !== null || running} className="text-sm">
              <Play className="h-5 w-5 shrink-0" strokeWidth={2.5} />
              Run Full Experience Demo
            </BigButton>
            <p className="text-xs leading-relaxed text-muted-foreground">Watch the courier-to-dispatch walkthrough automatically.</p>
          </div>
          <div className="space-y-2">
            <BigButton tone="ghost" onClick={signInDemo} disabled={busy !== null} className="text-sm">
              <HardHat className="h-5 w-5 shrink-0" strokeWidth={2.5} />
              {busy === "demo" ? "Opening demo session…" : "Explore as Marcus Vance"}
            </BigButton>
            <p className="text-xs leading-relaxed text-muted-foreground">Try the courier experience yourself.</p>
          </div>
        </section>

        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-[color:var(--success,#10B981)]" />
            Manifest data is locked to signed-in staff
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Customer addresses, phone numbers, gate codes and proof-of-service files are only
            readable once you sign in.
          </p>
        </div>

        <form onSubmit={signInPassword} className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Apex staff credentials
          </div>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@apexmove.internal"
            className="h-13 w-full rounded-xl border border-border bg-card px-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            className="h-13 w-full rounded-xl border border-border bg-card px-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={busy !== null}
            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-border bg-secondary text-sm font-semibold text-foreground disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            {busy === "password" ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </AppShell>
  );
}
