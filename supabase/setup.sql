-- Jalankan SATU KALI di Supabase: SQL Editor > New query > tempel seluruh isi berkas ini > Run.
-- Aman dijalankan ulang.

-- 1. Dokumen admin (draf, terbit, pengguna, catatan, akun pemilik) berbentuk JSON.
create table if not exists public.cms_docs (
  name text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Penghitung percobaan masuk (pembatas laju).
create table if not exists public.cms_counters (
  key text primary key,
  n integer not null default 0,
  until timestamptz not null
);

-- 3. Hanya server (kunci service role) yang boleh membaca dan menulis tabel.
--    RLS dinyalakan tanpa kebijakan, jadi kunci publik (anon) tidak bisa menyentuhnya.
alter table public.cms_docs enable row level security;
alter table public.cms_counters enable row level security;

-- 4. Fungsi penghitung atomik: naik satu, atau mulai dari 1 bila masa berlaku habis.
create or replace function public.cms_bump(k text, win integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  result integer;
begin
  insert into public.cms_counters as c (key, n, until)
  values (k, 1, now() + make_interval(secs => win))
  on conflict (key) do update
    set n = case when c.until < now() then 1 else c.n + 1 end,
        until = case when c.until < now() then now() + make_interval(secs => win) else c.until end
  returning n into result;
  return result;
end;
$$;
revoke all on function public.cms_bump(text, integer) from public, anon, authenticated;

-- 5. Tempat foto dan PDF unggahan. Publik untuk dibaca (situs menampilkannya), tulis hanya lewat server.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cms', 'cms', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif','image/gif','application/pdf'])
on conflict (id) do update
  set public = true,
      file_size_limit = 5242880,
      allowed_mime_types = array['image/jpeg','image/png','image/webp','image/avif','image/gif','application/pdf'];

-- 6. Tempat video unggahan (langsung dari browser admin). Publik untuk dibaca; maksimal 50 MB per berkas (batas paket gratis).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 52428800, array['video/mp4','video/webm'])
on conflict (id) do update
  set public = true,
      file_size_limit = 52428800,
      allowed_mime_types = array['video/mp4','video/webm'];

-- 7. Izin untuk role server (service_role). Proyek Supabase baru tidak lagi memberi izin otomatis pada tabel buatan SQL,
--    sehingga tanpa ini muncul galat "permission denied for table cms_docs". Kunci publik (anon) tetap tidak punya izin.
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.cms_docs to service_role;
grant select, insert, update, delete on table public.cms_counters to service_role;
grant execute on function public.cms_bump(text, integer) to service_role;
