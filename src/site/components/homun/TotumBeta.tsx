import { useEffect, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Lang } from "@/data/totum-content";
import { DEVICES, joinTotumBeta, normalizeEmail, type BetaRequest } from "@/lib/totum-beta";

const COPY = {
  en: {
    title: "Try it before the others.",
    text: "We’re looking for people who work with coding agents every day. If there’s a place for you, we’ll write to you with what you need to try Totum.",
    points: ["It’s free.", "We only write about the beta and the release.", "You leave whenever you like, with one email."],
    email: "Your email",
    device: "Your phone",
    devices: { android: "Android", "android-foldable": "Android that folds", iphone: "iPhone" },
    iphone: "The iPhone app isn’t ready yet: we’ll write to you when it is.",
    mac: "Do you have a Mac?",
    yes: "Yes",
    no: "No",
    noMac: "Totum needs a Mac for now. We’ll keep this in mind when we write.",
    consent: "I agree that you keep these answers to write to me about the Totum beta and its release.",
    privacy: "How we handle them",
    privacyHref: "/privacy/#totum-beta-list",
    submit: "Join the beta",
    sending: "Sending…",
    errors: { email: "Write a valid email address.", device: "Choose your phone.", mac: "Tell us whether you have a Mac.", consent: "We need your agreement to write to you.", send: "We couldn’t save your request. Try again in a moment." },
    done: "You’re on the list.",
    doneText: "We’ll write to you when there’s a place, or when Totum comes out. Nothing else to do.",
    preview: "This is a preview: nothing was saved.",
  },
  it: {
    title: "Provalo prima degli altri.",
    text: "Cerchiamo persone che lavorano ogni giorno con agenti di programmazione. Se c’è un posto per te, ti scriviamo con quello che serve per provare Totum.",
    points: ["È gratis.", "Ti scriviamo solo per la beta e per l’uscita.", "Esci quando vuoi, con una email."],
    email: "La tua email",
    device: "Il tuo telefono",
    devices: { android: "Android", "android-foldable": "Android pieghevole", iphone: "iPhone" },
    iphone: "L’app per iPhone non è ancora pronta: ti scriviamo quando lo sarà.",
    mac: "Hai un Mac?",
    yes: "Sì",
    no: "No",
    noMac: "Per ora Totum ha bisogno di un Mac. Ne teniamo conto quando ti scriviamo.",
    consent: "Accetto che conserviate queste risposte per scrivermi della beta di Totum e della sua uscita.",
    privacy: "Come le trattiamo",
    privacyHref: "/it/privacy/#lista-della-beta-di-totum",
    submit: "Iscriviti alla beta",
    sending: "Invio…",
    errors: { email: "Scrivi un indirizzo email valido.", device: "Scegli il tuo telefono.", mac: "Dicci se hai un Mac.", consent: "Per scriverti ci serve il tuo consenso.", send: "Non siamo riusciti a salvare la richiesta. Riprova fra poco." },
    done: "Sei nella lista.",
    doneText: "Ti scriviamo quando c’è un posto, o quando Totum esce. Non devi fare altro.",
    preview: "Questa è un’anteprima: non è stato salvato niente.",
  },
} as const;

type Field = "email" | "device" | "mac" | "consent" | "send";

const CHOICE = "flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-input bg-background px-3 py-2 text-center text-sm font-medium text-foreground transition-colors hover:border-brand-totum has-checked:border-brand-totum has-checked:bg-brand-totum-bright/30 has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2";

export function TotumBeta({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  // Before the page is live the browser would send the form by itself: the button waits,
  // and `method="post"` keeps the answers out of the address in any case.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [email, setEmail] = useState("");
  const [device, setDevice] = useState<BetaRequest["device"] | null>(null);
  const [hasMac, setHasMac] = useState<boolean | null>(null);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "saved" | "preview">("idle");
  const [error, setError] = useState<Field | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = normalizeEmail(email);
    const missing: Field | null = !normalized ? "email" : !device ? "device" : hasMac === null ? "mac" : !consent ? "consent" : null;
    setError(missing);
    if (missing || !normalized || !device || hasMac === null) {
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${missing}"]`)?.focus();
      return;
    }
    setState("sending");
    try {
      setState(await joinTotumBeta({ email: normalized, device, hasMac, lang }, website));
    } catch {
      setState("idle");
      setError("send");
    }
  }

  const problem = (field: Field) => error === field && <p className="mt-2 text-sm text-destructive" id={`totum-${field}-error`}>{copy.errors[field]}</p>;
  const described = (field: Field) => (error === field ? `totum-${field}-error` : undefined);

  return (
    <section className="border-t border-border py-20 sm:py-24" id="totum-beta">
      {/* The anchor of the old page: links already sent around keep working. */}
      <span id="totum-waitlist" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-medium text-brand-totum">Beta</p>
          <h2 className="mt-2 text-balance text-3xl font-semibold text-foreground sm:text-5xl">{copy.title}</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">{copy.text}</p>
          <ul className="mt-6 space-y-2 text-sm text-foreground">
            {copy.points.map((point) => <li className="flex gap-2" key={point}><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-totum" />{point}</li>)}
          </ul>
        </div>
        <div className="panel-surface rounded-3xl p-6 sm:p-8">
          <div aria-live="polite">
            {(state === "saved" || state === "preview") && (
              <div className="py-10 text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-totum-bright text-foreground"><Check className="size-6" /></span>
                <h3 className="mt-5 text-2xl font-semibold text-foreground">{copy.done}</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{state === "preview" ? copy.preview : copy.doneText}</p>
              </div>
            )}
          </div>
          {(state === "idle" || state === "sending") && (
            <form method="post" noValidate onSubmit={submit}>
              <label className="text-sm font-semibold text-foreground" htmlFor="totum-email">{copy.email}</label>
              <input aria-describedby={described("email")} aria-invalid={error === "email"} autoComplete="email" className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground outline-none focus:border-brand-totum focus:ring-2 focus:ring-brand-totum/20" id="totum-email" maxLength={254} name="email" onChange={(event) => setEmail(event.target.value)} type="email" value={email} />
              {problem("email")}

              <fieldset aria-describedby={described("device")} className="mt-6">
                <legend className="text-sm font-semibold text-foreground">{copy.device}</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {DEVICES.map((value) => (
                    <label className={CHOICE} key={value}>
                      <input checked={device === value} className="sr-only" name="device" onChange={() => setDevice(value)} type="radio" value={value} />
                      {copy.devices[value]}
                    </label>
                  ))}
                </div>
                {device === "iphone" && <p className="mt-2 text-sm text-muted-foreground">{copy.iphone}</p>}
                {problem("device")}
              </fieldset>

              <fieldset aria-describedby={described("mac")} className="mt-6">
                <legend className="text-sm font-semibold text-foreground">{copy.mac}</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[true, false].map((value) => (
                    <label className={CHOICE} key={String(value)}>
                      <input checked={hasMac === value} className="sr-only" name="mac" onChange={() => setHasMac(value)} type="radio" value={String(value)} />
                      {value ? copy.yes : copy.no}
                    </label>
                  ))}
                </div>
                {hasMac === false && <p className="mt-2 text-sm text-muted-foreground">{copy.noMac}</p>}
                {problem("mac")}
              </fieldset>

              <label className="mt-6 flex cursor-pointer gap-3 text-sm leading-relaxed text-foreground">
                <input aria-describedby={described("consent")} aria-invalid={error === "consent"} checked={consent} className="mt-0.5 size-5 shrink-0 accent-brand-totum" name="consent" onChange={(event) => setConsent(event.target.checked)} type="checkbox" />
                <span>{copy.consent}</span>
              </label>
              <a className="ml-8 mt-1 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground" href={copy.privacyHref}>{copy.privacy}</a>
              {problem("consent")}

              <input aria-hidden="true" autoComplete="off" className="hidden" name="website" onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} value={website} />
              <Button className="mt-7 h-12 w-full" disabled={!ready || state === "sending"} size="lg" type="submit" variant="totum">{state === "sending" ? copy.sending : copy.submit}</Button>
              <div aria-live="assertive">{problem("send")}</div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
