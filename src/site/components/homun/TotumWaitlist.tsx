import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Mail, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { joinTotumWaitlist, normalizeEmail } from "@/lib/totum-waitlist";

type FormState = "idle" | "submitting" | "joined" | "already_joined" | "error";

export function TotumWaitlist() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = normalizeEmail(email);
    if (!normalized) {
      setState("error");
      setErrorMessage("Enter a valid email address.");
      return;
    }

    setState("submitting");
    setErrorMessage("");
    try {
      setState(await joinTotumWaitlist(normalized, website));
    } catch {
      setState("error");
      setErrorMessage("We couldn’t save your email. Please try again in a moment.");
    }
  }

  const complete = state === "joined" || state === "already_joined";

  return (
    <section className="border-t border-border bg-surface-1/60 px-4 py-24 sm:px-6 sm:py-28" id="totum-waitlist">
      <div className="panel-surface closing-atmosphere mx-auto grid max-w-6xl gap-10 rounded-3xl p-7 sm:p-10 lg:grid-cols-2 lg:items-center lg:p-14">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-totum">Android · iOS · Foldables</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">Be first to take control from your phone.</h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">Join the Totum waitlist for product updates and early access to the mobile app.</p>
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-foreground"><Smartphone className="size-4 text-brand-totum" /> Android</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-foreground"><Smartphone className="size-4 text-brand-totum" /> iOS</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
          {complete ? (
            <div aria-live="polite" className="flex min-h-48 flex-col items-center justify-center text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand-totum-bright/25 text-brand-totum"><Check className="size-6" /></span>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{state === "joined" ? "You’re on the list." : "You’re already on the list."}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">Thanks for your interest in Totum. Your email has been saved for mobile app updates.</p>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit}>
              <label className="text-sm font-semibold text-foreground" htmlFor="totum-email">Email address</label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <div className="relative min-w-0 flex-1">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    autoComplete="email"
                    className="h-12 w-full rounded-full border border-input bg-background pl-11 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-totum focus:ring-2 focus:ring-brand-totum/20"
                    id="totum-email"
                    maxLength={254}
                    name="email"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    type="email"
                    value={email}
                  />
                </div>
                <Button className="h-12" variant="totum" disabled={state === "submitting"} size="lg" type="submit">
                  {state === "submitting" ? "Joining…" : "Join waitlist"}
                  {state !== "submitting" && <ArrowRight className="size-4" />}
                </Button>
              </div>
              <input aria-hidden="true" autoComplete="off" className="hidden" name="website" onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} value={website} />
              <p aria-live="polite" className={`mt-3 min-h-5 text-xs ${state === "error" ? "text-destructive" : "text-muted-foreground"}`}>
                {state === "error" ? errorMessage : "One email per person. No account required."}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
