-- 1) Create customer_intel table with RLS for multi-tenant storage
create table if not exists public.customer_intel (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  reason text not null,
  date_added timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.customer_intel enable row level security;

-- Policies
create policy if not exists "Users can read their intel"
  on public.customer_intel for select
  using (auth.uid() = user_id);

create policy if not exists "Users can insert their intel"
  on public.customer_intel for insert
  with check (auth.uid() = user_id);

create policy if not exists "Users can update their intel"
  on public.customer_intel for update
  using (auth.uid() = user_id);

create policy if not exists "Users can delete their intel"
  on public.customer_intel for delete
  using (auth.uid() = user_id);

-- Timestamp trigger for updated_at
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger customer_intel_set_updated_at
before update on public.customer_intel
for each row execute function public.update_updated_at_column();

-- Helpful indexes
create index if not exists idx_customer_intel_user on public.customer_intel(user_id);
create index if not exists idx_customer_intel_user_name on public.customer_intel(user_id, name);
