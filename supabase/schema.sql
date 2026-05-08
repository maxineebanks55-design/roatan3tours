create extension if not exists "pgcrypto";

create table if not exists tours (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  location text not null,
  duration text not null,
  price numeric(10,2) not null check (price >= 0),
  image_url text not null,
  created_at timestamptz not null default now()
);

create table if not exists experiencias (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null,
  image_url text not null,
  created_at timestamptz not null default now()
);

create table if not exists servicios_adicionales (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price numeric(10,2) not null check (price >= 0),
  created_at timestamptz not null default now()
);

create table if not exists configuracion (
  id bigint primary key,
  logo_url text not null default '',
  email text not null default 'booking@roatan3stours.com',
  phone text not null default '+504 99226071',
  facebook_url text not null default 'https://facebook.com',
  instagram_url text not null default 'https://instagram.com',
  payments_enabled boolean not null default true,
  paypal_client_id text not null default '',
  receipt_webhook_url text not null default '',
  updated_at timestamptz not null default now()
);

alter table if exists configuracion add column if not exists facebook_url text not null default 'https://facebook.com';
alter table if exists configuracion add column if not exists instagram_url text not null default 'https://instagram.com';
alter table if exists configuracion add column if not exists paypal_client_id text not null default '';
alter table if exists configuracion add column if not exists receipt_webhook_url text not null default '';

create table if not exists admin_credenciales (
  id bigint primary key,
  username text not null unique,
  password_plain text not null,
  updated_at timestamptz not null default now()
);

create table if not exists home_hero (
  id bigint primary key,
  badge_text text not null,
  title_prefix text not null,
  title_highlight text not null,
  title_suffix text not null,
  subtitle text not null,
  primary_cta_label text not null,
  primary_cta_target text not null,
  secondary_cta_label text not null,
  secondary_cta_target text not null,
  background_image_url text not null,
  scroll_text text not null,
  updated_at timestamptz not null default now()
);

create table if not exists home_benefits (
  id bigint primary key,
  items jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists home_steps (
  id bigint primary key,
  title text not null,
  items jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists home_tours_intro (
  id bigint primary key,
  eyebrow text not null,
  title text not null,
  description text not null,
  updated_at timestamptz not null default now()
);

create table if not exists home_testimonials (
  id bigint primary key,
  eyebrow text not null,
  title text not null,
  items jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists home_differentiators (
  id bigint primary key,
  title_prefix text not null,
  title_highlight text not null,
  items jsonb not null default '[]'::jsonb,
  image_one_url text not null,
  image_two_url text not null,
  updated_at timestamptz not null default now()
);

create table if not exists home_newsletter (
  id bigint primary key,
  title text not null,
  description text not null,
  input_placeholder text not null,
  button_label text not null,
  updated_at timestamptz not null default now()
);

create table if not exists home_location (
  id bigint primary key,
  badge text not null,
  title text not null,
  description text not null,
  pickup_points jsonb not null default '[]'::jsonb,
  map_placeholder text not null,
  updated_at timestamptz not null default now()
);

create table if not exists home_categories (
  id bigint primary key,
  eyebrow text not null,
  title text not null,
  items jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists home_sustainability (
  id bigint primary key,
  title_prefix text not null,
  title_highlight text not null,
  description text not null,
  stat_one_value text not null,
  stat_one_label text not null,
  stat_two_value text not null,
  stat_two_label text not null,
  image_url text not null,
  updated_at timestamptz not null default now()
);

create table if not exists home_team (
  id bigint primary key,
  eyebrow text not null,
  title_prefix text not null,
  title_highlight text not null,
  description text not null,
  quote text not null,
  quote_author text not null,
  image_url text not null,
  updated_at timestamptz not null default now()
);

create table if not exists home_cta (
  id bigint primary key,
  eyebrow text not null,
  visual_title_prefix text not null,
  visual_title_highlight text not null,
  title_prefix text not null,
  title_highlight text not null,
  description text not null,
  image_url text not null,
  primary_button_label text not null,
  primary_button_target text not null,
  secondary_button_label text not null,
  secondary_button_target text not null,
  guarantee_text text not null,
  guarantee_highlight text not null,
  updated_at timestamptz not null default now()
);

alter table if exists home_cta add column if not exists visual_title_prefix text not null default 'No compres un tour,';
alter table if exists home_cta add column if not exists visual_title_highlight text not null default 'invierte en un recuerdo.';

alter table tours disable row level security;
alter table experiencias disable row level security;
alter table servicios_adicionales disable row level security;
alter table configuracion disable row level security;
alter table home_hero disable row level security;
alter table home_benefits disable row level security;
alter table home_steps disable row level security;
alter table home_tours_intro disable row level security;
alter table home_testimonials disable row level security;
alter table home_differentiators disable row level security;
alter table home_newsletter disable row level security;
alter table home_location disable row level security;
alter table home_categories disable row level security;
alter table home_sustainability disable row level security;
alter table home_team disable row level security;
alter table home_cta disable row level security;
alter table admin_credenciales enable row level security;

grant usage on schema public to anon, authenticated;
grant all on table tours to anon, authenticated;
grant all on table experiencias to anon, authenticated;
grant all on table servicios_adicionales to anon, authenticated;
grant all on table configuracion to anon, authenticated;
grant all on table home_hero to anon, authenticated;
grant all on table home_benefits to anon, authenticated;
grant all on table home_steps to anon, authenticated;
grant all on table home_tours_intro to anon, authenticated;
grant all on table home_testimonials to anon, authenticated;
grant all on table home_differentiators to anon, authenticated;
grant all on table home_newsletter to anon, authenticated;
grant all on table home_location to anon, authenticated;
grant all on table home_categories to anon, authenticated;
grant all on table home_sustainability to anon, authenticated;
grant all on table home_team to anon, authenticated;
grant all on table home_cta to anon, authenticated;

insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

drop policy if exists "Public read images" on storage.objects;
create policy "Public read images"
on storage.objects
for select
to public
using (bucket_id = 'images');

drop policy if exists "Anon upload images" on storage.objects;
create policy "Anon upload images"
on storage.objects
for insert
to anon, authenticated
with check (bucket_id = 'images');

drop policy if exists "Anon update images" on storage.objects;
create policy "Anon update images"
on storage.objects
for update
to anon, authenticated
using (bucket_id = 'images')
with check (bucket_id = 'images');

drop policy if exists "Anon delete images" on storage.objects;
create policy "Anon delete images"
on storage.objects
for delete
to anon, authenticated
using (bucket_id = 'images');

create or replace function public.admin_login_plain(p_username text, p_password text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from admin_credenciales
    where username = p_username
      and password_plain = p_password
  );
$$;

create or replace function public.admin_change_password_plain(
  p_username text,
  p_current_password text,
  p_new_password text
)
returns boolean
language sql
security definer
set search_path = public
as $$
  with updated as (
    update admin_credenciales
    set password_plain = p_new_password,
        updated_at = now()
    where username = p_username
      and password_plain = p_current_password
    returning 1
  )
  select exists(select 1 from updated);
$$;

grant execute on function public.admin_login_plain(text, text) to anon, authenticated;
grant execute on function public.admin_change_password_plain(text, text, text) to anon, authenticated;

insert into configuracion (id, logo_url, email, phone, facebook_url, instagram_url, payments_enabled, paypal_client_id, receipt_webhook_url)
values (1, '', 'booking@roatan3stours.com', '+504 99226071', 'https://facebook.com', 'https://instagram.com', true, '', '')
on conflict (id) do nothing;

insert into admin_credenciales (id, username, password_plain)
values (1, 'admin', 'maximine123')
on conflict (id) do nothing;

insert into home_hero (
  id,
  badge_text,
  title_prefix,
  title_highlight,
  title_suffix,
  subtitle,
  primary_cta_label,
  primary_cta_target,
  secondary_cta_label,
  secondary_cta_target,
  background_image_url,
  scroll_text
)
values (
  1,
  'EXPERIENCIA 3S • ROATÁN',
  'No es un viaje.',
  'tu próxima gran historia',
  'Es',
  'Explora Roatán con guías locales expertos, servicios premium y momentos que recordarás toda la vida.',
  'Explorar Tours',
  '#tours',
  'Ver Experiencias',
  '/experiencias',
  'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&q=85',
  'DESPLAZA PARA DESCUBRIR'
)
on conflict (id) do nothing;

insert into home_benefits (id, items)
values (
  1,
  $$[
    {"icon":"zap","title":"Reserva Instantánea","description":"Sin esperas. Tu aventura comienza con un clic."},
    {"icon":"shield","title":"Seguridad Garantizada","description":"Pagos protegidos y operadores certificados."},
    {"icon":"star","title":"Calidad 5 Estrellas","description":"Experiencias curadas por expertos locales en Roatán."}
  ]$$::jsonb
)
on conflict (id) do nothing;

insert into home_steps (id, title, items)
values (
  1,
  'Reserva tu aventura en 3 pasos',
  $$[
    {"step":"01","title":"Selecciona tu Tour","description":"Explora nuestro catálogo y elige tu experiencia favorita."},
    {"step":"02","title":"Personaliza","description":"Agrega servicios extra o transporte privado si lo prefieres."},
    {"step":"03","title":"¡Vive Roatán!","description":"Recibe tu confirmación al instante y prepárate para disfrutar."}
  ]$$::jsonb
)
on conflict (id) do nothing;

insert into home_tours_intro (id, eyebrow, title, description)
values (
  1,
  'Nuestro Catálogo',
  'Tours que despiertan sentidos',
  'Seleccionamos cuidadosamente cada ruta para garantizar que vivas la verdadera esencia de la isla.'
)
on conflict (id) do nothing;

insert into home_testimonials (id, eyebrow, title, items)
values (
  1,
  'Testimonios',
  'Lo que dicen nuestros viajeros',
  $$[
    {"name":"Sarah Johnson","text":"El tour de snorkel fue increíble. Vimos tortugas y el guía fue súper amable. ¡100% recomendado!","origin":"USA"},
    {"name":"Carlos Méndez","text":"Excelente puntualidad y el transporte muy cómodo. Roatán 3S Tours es la mejor opción en la isla.","origin":"México"},
    {"name":"Emma Wilson","text":"Reservar fue muy fácil. La atención por WhatsApp fue inmediata y aclararon todas mis dudas.","origin":"Canada"}
  ]$$::jsonb
)
on conflict (id) do nothing;

insert into home_differentiators (id, title_prefix, title_highlight, items, image_one_url, image_two_url)
values (
  1,
  'La diferencia de viajar con',
  'Profesionales',
  $$[
    {"title":"Precios Transparentes","description":"Sin cargos ocultos ni sorpresas de último minuto."},
    {"title":"Guías Locales Certificados","description":"Nativos de la isla que conocen cada rincón secreto."},
    {"title":"Seguridad Primero","description":"Seguro de viaje y protocolos de rescate en todas las actividades."}
  ]$$::jsonb,
  'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1506929199175-6093a427fbe7?auto=format&fit=crop&q=80'
)
on conflict (id) do nothing;

insert into home_newsletter (id, title, description, input_placeholder, button_label)
values (
  1,
  '¿Quieres tips exclusivos de Roatán?',
  'Suscríbete para recibir ofertas relámpago y nuestra guía de "Los 5 lugares secretos de la isla".',
  'Tu correo electrónico',
  'Unirme'
)
on conflict (id) do nothing;

insert into home_location (id, badge, title, description, pickup_points, map_placeholder)
values (
  1,
  'Roatán, Islas de la Bahía',
  'Estamos en el corazón del paraíso',
  'Nuestra oficina operativa se encuentra estratégicamente cerca de los muelles principales. Ofrecemos recojo gratuito en:',
  $$["Mahogany Bay","Town Center","West End","West Bay"]$$::jsonb,
  'Google Maps Interactivo Aquí'
)
on conflict (id) do nothing;

insert into home_categories (id, eyebrow, title, items)
values (
  1,
  'Encuentra tu estilo',
  'Aventuras para todos',
  $$[
    {"title":"Snorkel & Mar","image_url":"https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=400","count_label":"12 Tours"},
    {"title":"Aventura Extrema","image_url":"https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400","count_label":"5 Tours"},
    {"title":"Cultura Local","image_url":"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=400","count_label":"8 Tours"},
    {"title":"Relax total","image_url":"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400","count_label":"10 Tours"}
  ]$$::jsonb
)
on conflict (id) do nothing;

insert into home_sustainability (
  id,
  title_prefix,
  title_highlight,
  description,
  stat_one_value,
  stat_one_label,
  stat_two_value,
  stat_two_label,
  image_url
)
values (
  1,
  'Viaja con propósito, cuida el',
  'Arrecife',
  'En Roatán 3S Tours estamos comprometidos con la preservación del Sistema Arrecifal Mesoamericano. El 5% de tu reserva se destina a programas de limpieza de playas y protección de corales.',
  '100%',
  'Libre de Plástico',
  '+2k',
  'Corales Plantados',
  'https://images.unsplash.com/photo-1546026423-cc4642628f2b?q=80&w=600'
)
on conflict (id) do nothing;

insert into home_team (
  id,
  eyebrow,
  title_prefix,
  title_highlight,
  description,
  quote,
  quote_author,
  image_url
)
values (
  1,
  'Anfitriones Locales',
  'Más que guías, seremos tus',
  'Amigos en la Isla',
  'Nacidos y criados en Roatán, nuestros guías bilingües conocen las historias que no están en los libros y los rincones que no aparecen en GPS. Te garantizamos una inmersión cultural auténtica.',
  'Nuestra misión es que te vayas de Roatán amando esta isla tanto como nosotros.',
  'El Equipo de 3S Tours',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600'
)
on conflict (id) do nothing;

insert into home_cta (
  id,
  eyebrow,
  visual_title_prefix,
  visual_title_highlight,
  title_prefix,
  title_highlight,
  description,
  image_url,
  primary_button_label,
  primary_button_target,
  secondary_button_label,
  secondary_button_target,
  guarantee_text,
  guarantee_highlight
)
values (
  1,
  'Disponibilidad Inmediata',
  'No compres un tour,',
  'invierte en un recuerdo.',
  'Reserva tu espacio en el',
  'paraíso',
  'Nuestros guías están listos para recibirte. Asegura tu fecha hoy y paga de forma segura mediante PayPal.',
  'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80',
  'RESERVAR AHORA',
  '/checkout',
  'Escríbenos por WhatsApp',
  'https://wa.me/50499226071',
  'Cancelación gratuita hasta 24 horas antes del tour.',
  'Seguridad Roatán 3S Tours.'
)
on conflict (id) do nothing;

insert into tours (title, description, location, duration, price, image_url)
values
  ('Snorkel en West Bay', 'Tour guiado con equipo completo en arrecifes cristalinos.', 'West Bay, Roatán', '3 horas', 65, 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80'),
  ('Aventura en Cuatrimoto', 'Ruta panorámica por montaña y costa con guía local.', 'French Harbour', '2.5 horas', 95, 'https://images.unsplash.com/photo-1527866959252-deab85ef7d1b?auto=format&fit=crop&w=1200&q=80'),
  ('Tour de Islas y Manglares', 'Recorrido en lancha por canales naturales y comunidades garífunas.', 'Oak Ridge', '4 horas', 85, 'https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1200&q=80'),
  ('Buceo para Principiantes', 'Primera inmersión certificada con instructor profesional.', 'Sandy Bay', '3 horas', 120, 'https://images.unsplash.com/photo-1682686581413-0a0ec9bb35bb?auto=format&fit=crop&w=1200&q=80'),
  ('Día de Playa VIP', 'Acceso exclusivo, almuerzo premium y bebidas incluidas.', 'Camp Bay', 'Todo el día', 110, 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=80'),
  ('Tour Cultural Garífuna', 'Música, gastronomía y tradición local con anfitriones expertos.', 'Punta Gorda', '5 horas', 70, 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1200&q=80');

insert into servicios_adicionales (name, description, price)
values
  ('Traslado Aeropuerto', 'Transporte privado ida/vuelta.', 35),
  ('Seguro de Viaje', 'Cobertura por actividad y traslados.', 25)
on conflict do nothing;

insert into experiencias (title, description, category, image_url)
values
  ('Atardecer en Catamarán', 'Navegación al atardecer con música y aperitivos.', 'Náutica', 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1200&q=80'),
  ('Encuentro con Fauna Local', 'Visita guiada para conocer especies emblemáticas de la isla.', 'Naturaleza', 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1200&q=80')
on conflict do nothing;
