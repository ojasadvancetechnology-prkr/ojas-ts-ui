create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  company text not null default '' check (char_length(company) <= 160),
  email text not null check (char_length(email) <= 254),
  phone text not null default '' check (char_length(phone) <= 50),
  subject text not null check (char_length(subject) between 1 and 160),
  message text not null default '' check (char_length(message) <= 5000),
  created_at timestamptz not null default now()
);

alter table public.contact_enquiries enable row level security;
revoke all on table public.contact_enquiries from anon, authenticated;
grant select, insert, update, delete on table public.contact_enquiries to service_role;

-- Apply the optional-message rule when the table already exists.
alter table public.contact_enquiries
  alter column message set default '',
  drop constraint if exists contact_enquiries_message_check;

alter table public.contact_enquiries
  add constraint contact_enquiries_message_check check (char_length(message) <= 5000);
