-- The lead table behind the website's Reserve Call and Exam guidance forms (app/api/reserve).
-- Already applied to the RPSBSV Supabase project on 2026-12-06. Kept here so it can be recreated,
-- for example in a new project: Supabase dashboard -> SQL Editor -> paste -> Run.
--
-- Until SUPABASE_SECRET_KEY is set, the site writes with NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
-- which is public by design, so that key may add a lead and nothing else. Read leads in the
-- dashboard's Table Editor instead.

create table public.admission_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  parent_name text not null check (char_length(parent_name) between 2 and 80),
  phone_number text not null check (phone_number ~ '^[6-9][0-9]{9}$'),
  students jsonb not null check (jsonb_typeof(students) = 'array' and jsonb_array_length(students) between 1 and 5)
);

comment on table public.admission_requests is 'Callback and exam guidance requests from the website form. Exam guidance requests have an "exam" on each child in students.';

create index admission_requests_created_at_idx on public.admission_requests (created_at desc);

alter table public.admission_requests enable row level security;

-- The website's public key may add a lead and do nothing else
revoke all on public.admission_requests from anon, authenticated;
grant insert on public.admission_requests to anon;

create policy "website can add leads"
  on public.admission_requests
  for insert
  to anon
  with check (true);

-- ---------------------------------------------------------------------------------------------
-- Write limits, applied 2026-12-06 (migration admission_requests_write_limits).
-- The public key can reach this table without going through the website, so the database
-- itself caps what anyone can write:
--   * each request's students list is at most 2 KB
--   * one phone number may send 3 requests per 24 hours   (error "lead_duplicate")
--   * the whole site accepts 100 requests per hour         (error "lead_busy")
-- app/api/reserve/route.ts turns these errors into friendly answers for the parent.

alter table public.admission_requests
  add constraint admission_requests_students_size check (pg_column_size(students) <= 2048);

create index admission_requests_phone_created_idx
  on public.admission_requests (phone_number, created_at desc);

create or replace function public.admission_requests_enforce_limits()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  per_phone int;
  last_hour int;
begin
  -- One insert at a time, so parallel requests can't slip past the counts
  perform pg_advisory_xact_lock(hashtext('admission_requests_limits'));

  select count(*) into per_phone from public.admission_requests
   where phone_number = new.phone_number and created_at > now() - interval '24 hours';
  if per_phone >= 3 then
    raise exception 'lead_duplicate' using errcode = 'P0001', hint = 'This number already sent 3 requests in the last 24 hours';
  end if;

  select count(*) into last_hour from public.admission_requests
   where created_at > now() - interval '1 hour';
  if last_hour >= 100 then
    raise exception 'lead_busy' using errcode = 'P0001', hint = 'More than 100 requests in the last hour';
  end if;

  return new;
end;
$$;

revoke all on function public.admission_requests_enforce_limits() from public, anon, authenticated;

create trigger admission_requests_limits
  before insert on public.admission_requests
  for each row execute function public.admission_requests_enforce_limits();

-- ---------------------------------------------------------------------------------------------
-- Last step, once SUPABASE_SECRET_KEY is set everywhere the site runs (see lib/supabaseServer.ts):
-- take the insert right away from the public key, so the website's API is the only way in.
-- Run this only after the secret key is live, or the form stops saving leads.
--
--   drop policy "website can add leads" on public.admission_requests;
--   revoke insert on public.admission_requests from anon;
