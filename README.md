# Nexo SaaS MVP

Un MVP SaaS simple con autenticación, dashboard y admin básico.

## Stack

- Next.js 13 (App Router)
- TypeScript
- Prisma + PostgreSQL
- NextAuth.js (Auth.js v4)
- bcryptjs para hash de passwords
- Zod para validaciones
- Tailwind CSS

## Características

- Registro y login con email/password
- Recuperación de contraseña por email (mock en dev)
- Dashboard protegido
- Página de cuenta para editar nombre
- Admin: listar usuarios (solo rol ADMIN)
- Rate limiting básico en endpoints de auth
- Middleware para proteger rutas

## Instalación y Configuración

### Prerrequisitos

- Node.js 18+
- PostgreSQL (local o en la nube)

### Pasos

1. Clona el repo:
   ```bash
   git clone <repo-url>
   cd nexo
   ```

2. Instala dependencias:
   ```bash
   npm install
   ```

3. Configura la base de datos:
   - Crea una base de datos PostgreSQL
   - Actualiza `DATABASE_URL` en `.env` con tu conexión

4. Configura variables de entorno:
   - Copia `.env` y ajusta:
     ```
     DATABASE_URL="postgresql://user:password@localhost:5432/nexo_db"
     NEXTAUTH_SECRET="tu-secreto-aqui"
     NEXTAUTH_URL="http://localhost:3000"
     ```

5. Ejecuta migraciones de Prisma:
   ```bash
   npm run db:migrate
   ```

6. Genera cliente de Prisma:
   ```bash
   npm run db:generate
   ```

7. Corre el servidor de desarrollo:
   ```bash
   npm run dev
   ```

8. Abre [http://localhost:3000](http://localhost:3000)

## Uso

- Regístrate en `/auth/register`
- Inicia sesión en `/auth/login`
- Accede al dashboard en `/dashboard`
- Edita tu nombre en `/account`
- Si eres ADMIN, ve a `/admin/users` para listar usuarios

## Desarrollo

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run start` - Servidor de producción
- `npm run lint` - Linting
- `npm run db:studio` - Prisma Studio para explorar DB

## Notas

- Emails se simulan en consola (ver `lib/email.ts`)
- Rate limiting es in-memory (usar Redis en prod)
- Primer usuario registrado se puede hacer ADMIN manualmente en DB

## Próximos pasos

- Integrar proveedor de email real (SendGrid, Resend)
- Agregar Redis para rate limiting
- Implementar más features de admin
- Tests automatizados
