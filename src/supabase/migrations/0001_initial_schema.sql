create extension if not exists pgcrypto;
create type public.app_role as enum ('admin','moderator');
create type public.submission_status as enum ('pending','published','rejected','archived');
create table public.user_roles(user_id uuid primary key references auth.users(id) on delete cascade,role public.app_role not null,created_at timestamptz not null default now());
create table public.project_submissions(id uuid primary key default gen_random_uuid(),title text not null,summary text not null,description text not null,creators text not null,origin text,links jsonb not null default '[]',contact text,image_paths text[] not null default '{}',status public.submission_status not null default 'pending',submitted_at timestamptz not null default now());
create table public.business_submissions(id uuid primary key default gen_random_uuid(),name text not null,description text not null,category text,products_services text,images text[] not null default '{}',public_contact text,status public.submission_status not null default 'pending',submitted_at timestamptz not null default now());
create table public.projects(id uuid primary key default gen_random_uuid(),submission_id uuid unique references public.project_submissions(id),slug text unique not null,title text not null,summary text not null,description text not null,creators text not null,origin text,links jsonb not null default '[]',public_contact text,published boolean not null default true,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.businesses(id uuid primary key default gen_random_uuid(),submission_id uuid unique references public.business_submissions(id),slug text unique not null,name text not null,description text not null,category text,products_services text,images text[] not null default '{}',public_contact text,published boolean not null default true,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.moderation_reviews(id uuid primary key default gen_random_uuid(),submission_type text not null check(submission_type in ('project','business')),submission_id uuid not null,reviewer_id uuid not null references auth.users(id),decision public.submission_status not null check(decision in ('published','rejected')),reason text,reviewed_at timestamptz not null default now());
create table public.audit_log(id bigint generated always as identity primary key,actor_id uuid references auth.users(id),action text not null,entity_type text not null,entity_id text,details jsonb not null default '{}',created_at timestamptz not null default now());
create function public.current_app_role() returns public.app_role language sql stable security definer set search_path=public as $$ select role from public.user_roles where user_id=auth.uid() $$;
create function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$ select coalesce(public.current_app_role()='admin',false) $$;
create function public.is_moderator_or_admin() returns boolean language sql stable security definer set search_path=public as $$ select coalesce(public.current_app_role() in ('admin','moderator'),false) $$;
alter table public.user_roles enable row level security;
alter table public.project_submissions enable row level security;
alter table public.business_submissions enable row level security;
alter table public.projects enable row level security;
alter table public.businesses enable row level security;
alter table public.moderation_reviews enable row level security;
alter table public.audit_log enable row level security;
create policy "admin roles" on public.user_roles for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin project submissions" on public.project_submissions for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "moderator read project submissions" on public.project_submissions for select to authenticated using(public.is_moderator_or_admin());
create policy "admin business submissions" on public.business_submissions for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "moderator read business submissions" on public.business_submissions for select to authenticated using(public.is_moderator_or_admin());
create policy "public read projects" on public.projects for select to anon,authenticated using(published=true);
create policy "admin manage projects" on public.projects for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "public read businesses" on public.businesses for select to anon,authenticated using(published=true);
create policy "admin manage businesses" on public.businesses for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "reviewer history" on public.moderation_reviews for select to authenticated using(reviewer_id=auth.uid() or public.is_admin());
create policy "admin audit" on public.audit_log for select to authenticated using(public.is_admin());
-- No hay INSERT público directo: formularios deben usar Edge Functions con validación, rate limit y control de archivos.
-- No se concede UPDATE a moderadores. Aprobación/rechazo debe ser una RPC/Edge Function protegida,
-- transaccional y que registre moderation_reviews + audit_log.
