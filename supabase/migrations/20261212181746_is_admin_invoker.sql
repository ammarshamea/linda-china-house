-- is_admin() no longer needs elevated rights: each signed-in user may read only their own admins row.
create policy "users see their own admin row" on public.admins for select to authenticated
  using (user_id = (select auth.uid()));
grant select on public.admins to authenticated;
alter function public.is_admin() security invoker;
