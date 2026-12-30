-- Totum beta list: PROPOSAL, not run yet. It needs the owner's yes.
--
-- Table `totum_waitlist` of the Lovable Cloud project used by src/site/lib/totum-beta.ts.
-- Order: run part 1, publish the site, sign up once from homun.app, then run part 2.
-- Part 1 keeps the form that is online today working.

-- Part 1: the new answers, and one function as the only way in for the new form.
-- It returns nothing whether the address is new or already there, so the public key
-- cannot be used to find out who is on the list.
begin;

alter table public.totum_waitlist
  add column if not exists device text,
  add column if not exists has_mac boolean,
  add column if not exists lang text,
  add column if not exists consent_version text;

create or replace function public.join_totum_beta(
  p_email text, p_device text, p_has_mac boolean, p_lang text, p_consent_version text
) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(p_email));
begin
  -- `is not true` also refuses nulls.
  if (char_length(v_email) between 3 and 254
      and v_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
      and p_device in ('android', 'android-foldable', 'iphone')
      and p_has_mac is not null
      and p_lang in ('en', 'it')
      and p_consent_version ~ '^\d{4}-\d{2}-\d{2}$') is not true then
    raise exception 'invalid request' using errcode = '22023';
  end if;

  insert into public.totum_waitlist (email, device, has_mac, lang, consent_version)
  values (v_email, p_device, p_has_mac, p_lang, p_consent_version)
  on conflict do nothing;
end;
$$;

revoke all on function public.join_totum_beta(text, text, boolean, text, text) from public, anon, authenticated;
grant execute on function public.join_totum_beta(text, text, boolean, text, text) to anon;

commit;

-- Part 2, after the new form is online: the old direct insert goes away, and the public
-- key keeps no right on the table itself. Until then the old 409 answer still exists.
begin;

drop policy "Visitors can join the Totum waitlist" on public.totum_waitlist;
revoke all on public.totum_waitlist from anon, authenticated;

commit;
