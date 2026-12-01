-- Chạy trong Supabase SQL Editor. Dùng service role chỉ ở Edge Function, tuyệt đối không đưa vào frontend.
create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  phone text not null check (phone ~ '^[0-9+ .()\-]{9,16}$'),
  project text not null,
  budget text,
  purpose text,
  message text,
  source text,
  medium text,
  campaign text,
  landing_page text,
  referrer text,
  consent boolean not null default false check (consent = true),
  status text not null default 'new' check (status in ('new','contacted','qualified','appointment','won','lost')),
  note text
);
create index if not exists leads_created_at_idx on public.leads(created_at desc);
create index if not exists leads_phone_idx on public.leads(phone);
create index if not exists leads_project_idx on public.leads(project);

create table if not exists public.app_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
alter table public.app_admins enable row level security;

-- Chỉ tài khoản được thêm vào app_admins mới đọc/cập nhật lead.
drop policy if exists "admins can read leads" on public.leads;
create policy "admins can read leads" on public.leads for select to authenticated
using (exists (select 1 from public.app_admins a where a.user_id = auth.uid()));

drop policy if exists "admins can update leads" on public.leads;
create policy "admins can update leads" on public.leads for update to authenticated
using (exists (select 1 from public.app_admins a where a.user_id = auth.uid()))
with check (exists (select 1 from public.app_admins a where a.user_id = auth.uid()));

-- Không cấp quyền truy cập bảng app_admins cho người dùng thông thường.
drop policy if exists "admins can read own admin row" on public.app_admins;
create policy "admins can read own admin row" on public.app_admins for select to authenticated
using (user_id = auth.uid());

revoke all on public.leads from anon, authenticated;
grant select, update on public.leads to authenticated;
revoke all on public.app_admins from anon, authenticated;
grant select on public.app_admins to authenticated;

-- Sau khi tạo tài khoản trong Authentication > Users, chạy lệnh dưới đây
-- và thay EMAIL bằng email quản trị thực tế:
-- insert into public.app_admins(user_id)
-- select id from auth.users where email = 'EMAIL_QUAN_TRI_CUA_BAN'
-- on conflict (user_id) do nothing;
