Contexto del Proyecto:
Desarrollar una plataforma web para un Tour Operador y Agencia de Viajes con integración de marketing estratégico (AIDA) y panel administrativo dinámico.

Stack Tecnológico Requerido:

Frontend: React con TypeScript y Vite.

Estilos: Tailwind CSS para un diseño moderno y responsivo.

Base de Datos/Auth: Supabase.

Estado & Persistencia: React Context/Redux + LocalStorage para el carrito.

Animaciones: Framer Motion (para transiciones suaves entre vistas).

🎨 Identidad Visual y UI/UX
Paleta de Colores: Verde, Azul y Naranja (basado en logo). Aplicar con equilibrio y profesionalismo.

Diseño: Estética moderna, efectos de vidrio (glassmorphism), y transiciones fluidas entre páginas.

Componentes Clave:

Header dinámico (sticky/glass effect).

Botones de redes sociales flotantes (WhatsApp/FB/IG) con diseño responsive.

Cards de tours adaptables (Grid flexible).

🛠️ Estructura de Navegación
Home (Sección Tours): Implementar estructura AIDA (Atención, Interés, Deseo, Acción).

Agencia de Viajes: Página interna con integración estratégica del enlace de afiliado: [https://www.evotravelagent.com/maxscott](https://www.evotravelagent.com/maxscott).

Experiencias: Galería y catálogo de actividades.

About: Diseño narrativo moderno.

Checkout: Página de pago integrada con PayPal (URL dinámica desde Admin).

⚙️ Funcionalidades Core
Sistema de Carrito: Persistencia en LocalStorage para evitar pérdida de datos al recargar. Debe incluir Tours y Servicios Adicionales.

Panel Administrativo (CMS):

Gestión CRUD de Tours, Experiencias y Servicios Adicionales en Supabase.

Configuración de Logo, Correo (booking@roatan3stours.com) y Teléfono (+504 99226071).

Control de interruptor para habilitar/deshabilitar módulo de pagos.

Login administrativo (User/Pass en texto plano para esta fase).

📝 Instrucciones Específicas para el Agente:
Layout: Crea un MainLayout que gestione el header dinámico y los botones flotantes.

Routing: Configura las rutas para que cada cambio de vista tenga una transición de "Fade" o "Slide" suave usando Framer Motion.

Database: Diseña el esquema de tablas en Supabase para tours (mínimo 6 iniciales), servicios_adicionales y configuracion.

Responsive: Asegura que el panel administrativo sea 100% funcional en dispositivos móviles.



datos de supabase

:



postgresql://postgres:[YOUR-PASSWORD]@db.uviqxpresyzrryfpsiqh.supabase.co:5432/postgres

contraseña:U&fig%xEA7FfGAk


https://uviqxpresyzrryfpsiqh.supabase.co

anon  key :eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV2aXF4cHJlc3l6cnJ5ZnBzaXFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNTk3NTcsImV4cCI6MjA5MzgzNTc1N30.FGvf-e4zQ7hVAinBcYBuuyHIXbAjPHQNSwx5JWeBFKk


secret role: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV2aXF4cHJlc3l6cnJ5ZnBzaXFoIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODI1OTc1NywiZXhwIjoyMDkzODM1NzU3fQ.pFEUONRQ5-XjWHkIesnx5Jgt7Xxjrt04gf7YBH-Q8_8