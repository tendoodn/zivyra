-- Review only. No deployment hook. Supabase Auth owns identities.
begin;
create table public.zivyra_preferences (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  theme text not null check (theme in ('paper','ink'))
);
alter table public.zivyra_preferences enable row level security;
revoke all on public.zivyra_preferences from public, anon, authenticated;
grant select, delete on public.zivyra_preferences to authenticated;
grant insert (theme), update (theme) on public.zivyra_preferences to authenticated;
create policy own_preferences on public.zivyra_preferences
  for all to authenticated
  using ((select auth.uid()) = user_id
    and (select auth.jwt() -> 'is_anonymous') = 'false'::jsonb)
  with check ((select auth.uid()) = user_id
    and (select auth.jwt() -> 'is_anonymous') = 'false'::jsonb);
commit;
