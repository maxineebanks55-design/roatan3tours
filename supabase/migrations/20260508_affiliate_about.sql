-- ============================================================
-- MIGRACIÓN: affiliate_url en configuracion + tabla about_content
-- Ejecutar en el SQL Editor de Supabase
-- ============================================================

-- 1. Agregar columna affiliate_url a la tabla configuracion
alter table if exists configuracion
  add column if not exists affiliate_url text not null default 'https://www.evotravelagent.com/maxscott';

-- Actualizar el registro existente si la columna ya estaba vacía
update configuracion
  set affiliate_url = 'https://www.evotravelagent.com/maxscott'
  where affiliate_url = '';

-- ============================================================
-- 2. Tabla about_content (singleton id=1)
-- ============================================================
create table if not exists about_content (
  id                  integer primary key default 1,
  label               text    not null default 'Our Core',
  title               text    not null default 'Connecting travelers with authentic experiences.',
  title_highlight     text    not null default 'authentic experiences.',
  description         text    not null default 'Roatan 3S Tours was born with a clear purpose: to redefine the way you discover Honduras. We design a flawless travel narrative from the first click to the final booking.',
  pillar_one_title    text    not null default 'Local Hospitality',
  pillar_one_desc     text    not null default 'We bring you closer to the true essence of Roatan with passionate guides and unforgettable destinations.',
  pillar_two_title    text    not null default 'Modern Platform',
  pillar_two_desc     text    not null default 'Backed by agile technology, we offer a fast, flexible, and highly intuitive digital experience.',
  pillar_three_title  text    not null default 'Strategic Approach',
  pillar_three_desc   text    not null default 'Every step is optimized for conversion, ensuring a seamless and frictionless booking process.',
  constraint about_content_single_row check (id = 1)
);

-- Seed inicial
insert into about_content (id)
  values (1)
  on conflict (id) do nothing;

-- Permisos (sin RLS para acceso simple)
alter table about_content disable row level security;
grant all on table about_content to anon, authenticated;
