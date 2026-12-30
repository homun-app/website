-- Totum beta list: PROPOSAL, not run yet. It needs the owner's yes.
--
-- Table `totum_waitlist` of the Lovable Cloud project used by src/site/lib/totum-beta.ts.
-- Order: run part 1, publish the site, sign up once from homun.app, then run part 2.
-- Part 1 keeps the form that is online today working.

-- Part 1: the new answers, and an insert rule that asks for all of them.
begin;

alter table public.totum_waitlist
  add column if not exists device text,
  add column if not exists has_mac boolean,
  add column if not exists lang text,
  add column if not exists consent_version text;

create policy "Visitors can join the Totum beta"
  on public.totum_waitlist
  for insert
  to anon
  with check (
    email = lower(btrim(email))
    and char_length(email) between 3 and 254
    and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    and device in ('android', 'android-foldable', 'iphone')
    and has_mac is not null
    and lang in ('en', 'it')
    and consent_version ~ '^\d{4}-\d{2}-\d{2}$'
  );

commit;

-- Part 2, after the new form is online: no more rows without consent, and the public key
-- keeps only the right to insert these columns (today row-level security alone stops it
-- from reading, changing or deleting rows).
begin;

drop policy "Visitors can join the Totum waitlist" on public.totum_waitlist;
revoke all on public.totum_waitlist from anon, authenticated;
grant insert (email, device, has_mac, lang, consent_version) on public.totum_waitlist to anon;

commit;
