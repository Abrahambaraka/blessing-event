-- Realtime : synchroniser les pages publiques quand be_events change
-- (places vendues, votes, statut, etc.)

alter table public.be_events replica identity full;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'be_events'
  ) then
    alter publication supabase_realtime add table public.be_events;
  end if;
end $$;
