# Roatan 3S Tours Platform

Proyecto web para Tour Operador y Agencia de Viajes con React + TypeScript + Vite, UI en Tailwind CSS, animaciones con Framer Motion y capa de datos compatible con Supabase.

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- React Router
- Framer Motion
- Supabase (`@supabase/supabase-js`)
- Context API + LocalStorage (carrito y fallback local de CMS)

## Funcionalidades incluidas

- `MainLayout` con header sticky/glass + botones flotantes (WhatsApp/FB/IG).
- Navegación de páginas con transición suave (`fade/slide`) usando Framer Motion.
- Home con estructura AIDA.
- Páginas: Agencia (con enlace afiliado), Experiencias, About, Checkout.
- Carrito persistente en LocalStorage (Tours + Servicios adicionales).
- Checkout con pago directo PayPal SDK (Client ID) y switch para habilitar/deshabilitar pagos.
- Panel admin responsive con CRUD de Tours, Experiencias y Servicios.
- Login administrativo en texto plano (fase actual): `admin / maximine123`.
- Notificación de recibos por correo (cliente/admin) vía Google Apps Script (opcional).

## Supabase

1. Copia `.env.example` a `.env` y completa:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

2. Ejecuta el script SQL en tu proyecto Supabase:
   - `supabase/schema.sql`

Si no configuras Supabase, la app funciona con persistencia local como fallback para demo/desarrollo.

## Pago directo con PayPal

1. En el panel admin, pestaña **Configuración**, completa `PayPal Client ID`.
2. Guarda cambios y ve a `Checkout`.
3. El cliente podrá pagar directamente en la web con botones de PayPal (sin redirección manual por URL).

## Recibos por email con Google Apps Script (opcional)

1. Usa el script: `scripts/google-apps-script/receipts.gs`.
2. Crea un proyecto en Google Apps Script, pega el código y despliega como **Web App** (acceso: `Anyone`).
3. Copia la URL de la Web App y pégala en `URL Web App de Google Apps Script` en el panel admin.
4. Después de pago aprobado en checkout, se enviará recibo al cliente y notificación al admin.

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
