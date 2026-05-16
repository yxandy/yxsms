create table if not exists public.admin_audit_logs (
  id bigint generated always as identity primary key,
  event_type text not null,
  actor text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
