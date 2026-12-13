-- Ejecutar una vez en Supabase SQL Editor.
create extension if not exists pgcrypto with schema extensions;
create table if not exists public.polluelos (
 id integer primary key check (id between 1 and 9),
 name text not null unique,
 recipient_id integer not null unique references public.polluelos(id) deferrable initially deferred,
 code_hash text not null unique,
 revealed_at timestamptz,
 constraint no_self check (id <> recipient_id)
);
alter table public.polluelos enable row level security;
revoke all on public.polluelos from public, anon, authenticated;
grant select, insert, update, delete on public.polluelos to service_role;
create or replace function public.polluelos_status() returns jsonb
language sql security invoker set search_path = '' as $$
 select coalesce(jsonb_agg(jsonb_build_object('id',id,'name',name,'done',revealed_at is not null) order by id),'[]'::jsonb) from public.polluelos;
$$;
create or replace function public.polluelos_reveal(p_id integer,p_hash text) returns jsonb
language plpgsql security invoker set search_path = '' as $$
declare r integer; n text;
begin
 update public.polluelos set revealed_at=coalesce(revealed_at,now()) where id=p_id and code_hash=p_hash returning recipient_id into r;
 if not found then return null; end if;
 select name into n from public.polluelos where id=r;
 return jsonb_build_object('name',n);
end; $$;
revoke all on function public.polluelos_status() from public, anon, authenticated;
revoke all on function public.polluelos_reveal(integer,text) from public, anon, authenticated;
grant execute on function public.polluelos_status() to service_role;
grant execute on function public.polluelos_reveal(integer,text) to service_role;
