# Portal Consejo Estudiantil FMAT-UADY

Fundación limpia del portal. No reutiliza el código HTML/CSS/JS anterior.

## Stack
Angular 21 + TypeScript (standalone), Angular SSR, SCSS propio, Supabase (PostgreSQL, Auth, Storage y Edge Functions).

## Requisitos e inicio
Node.js compatible con Angular 21 y npm.
```bash
npm install
npm start
```
Abrir http://localhost:4200.

Configura `src/environments/environment.ts` con la URL y la clave pública de Supabase. Nunca pongas `service_role` en el frontend.

## Estructura
- `src/app/pages`: páginas públicas.
- `src/app/layout`: navegación y pie.
- `src/app/core`: servicios transversales.
- `supabase/migrations`: esquema inicial y RLS.
- `docs`: alcance funcional.

Las rutas `/admin` y `/moderador`, formularios reales y Edge Functions son siguientes etapas; no se presentan como terminados en esta fundación.

## Roles y seguridad
Admin administra todo el contenido y las cuentas de moderación. Moderator únicamente revisa solicitudes de proyectos y emprendimientos, aprobando o rechazando con motivo. La autorización definitiva debe validarse en PostgreSQL/RLS y Edge Functions, no solo en Angular.

Las solicitudes públicas deben entrar por Edge Functions con validación y protección contra abuso. La aprobación debe ser transaccional: cambiar estado, crear ficha pública y registrar auditoría.
