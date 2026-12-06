/**
 * The Totum waitlist, without a server of our own.
 *
 * The Lovable version posted to a TanStack server function that inserted into the
 * `totum_waitlist` table of its Supabase (Lovable Cloud) project. This site is static
 * (nginx), so the browser inserts directly through PostgREST with the project's
 * *publishable* key. That key is meant to be public: what protects the table is its
 * row-level security, which allows `anon` an INSERT and nothing else (no SELECT), and
 * checks the email shape. The unique index on lower(email) turns a repeat into 409.
 */
// Defaults are the Lovable Cloud project of the redesign; PUBLIC_TOTUM_WAITLIST_URL and
// PUBLIC_TOTUM_WAITLIST_KEY override them (e.g. after moving the table to your own Supabase).
const URL: string | undefined =
  import.meta.env.PUBLIC_TOTUM_WAITLIST_URL ?? "https://c--b63ba440-e609-4a92-bee1-eddc1fd8caeb-prod.lovable.cloud";
const KEY: string | undefined =
  import.meta.env.PUBLIC_TOTUM_WAITLIST_KEY ?? "sb_publishable_ytGyVY4DOR3snrqTLKoQdg_rY53EQga";

export type WaitlistResult = "joined" | "already_joined";

/** Same normalization the table's policy demands: trimmed, lower case, ≤ 254 chars. */
export function normalizeEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  if (email.length < 3 || email.length > 254) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

export async function joinTotumWaitlist(email: string, website: string): Promise<WaitlistResult> {
  // Honeypot: bots that fill the hidden field get a neutral success, nothing is stored.
  if (website) return "joined";
  if (!URL || !KEY) throw new Error("Waitlist storage is not configured");

  const response = await fetch(`${URL}/rest/v1/totum_waitlist`, {
    method: "POST",
    headers: {
      apikey: KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ email }),
  });

  if (response.ok) return "joined";
  if (response.status === 409) return "already_joined";
  throw new Error(`Waitlist insert failed (${response.status})`);
}
