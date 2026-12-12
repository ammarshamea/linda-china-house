-- Dashboard roles. The "owner" may create dashboard accounts and delete other admins;
-- an "admin" manages the store only. Accounts are created and deleted by the `admins`
-- Edge Function, which checks the caller is the owner (it runs with the service role).
alter table public.admins
  add column role text not null default 'admin' check (role in ('owner', 'admin'));

-- At most one owner.
create unique index admins_single_owner on public.admins (role) where role = 'owner';

create or replace function public.is_owner()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()) and role = 'owner');
$$;

revoke execute on function public.is_owner() from public, anon;
grant execute on function public.is_owner() to authenticated;
