# Prakash Explores

A Next.js travel portfolio and admin dashboard. Public content is rendered from
Supabase Postgres; public photos are served from Supabase Storage. The dashboard
remains available at `/admin/login`.

Use Node.js 22.18 or newer (22.x), or Node.js 24 or newer.

## Local development

1. Copy `.env.example` to `.env.local`.
2. Set the Supabase URL, public anon key, server-only service-role key, admin
   username, a unique password of at least 16 characters, and a random session
   secret of at least 32 characters.
3. Apply [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL
   Editor. The script creates the content/rate-limit tables and the public-read,
   admin-write image bucket.
4. If this is the existing local installation, run
   `npm run migrate:data:dry-run`, then `npm run migrate:data`.
5. Run `npm run dev`.

Generate an admin session secret with:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are public
configuration values. The Supabase service-role key, admin password, and
session secret are private server environment variables and must never use the
`NEXT_PUBLIC_` prefix.

## Migrate existing local content

Back up `data/site-content.json` and the complete `data/uploads/` directory
before migration. These paths are Git-ignored and will not be included in a
deployment.

After configuring `.env.local` and applying the Supabase schema, validate the
local files without writing to Supabase:

```bash
npm run migrate:data:dry-run
```

Then run the migration once:

```bash
npm run migrate:data
```

The migration validates the existing content and image signatures, uploads all
local images (including unreferenced files), converts existing upload paths to
Supabase public URLs, inserts the singleton content record, and verifies the
saved content. It refuses to overwrite an existing content record. If a run
fails after uploading images, it is safe to retry while the content record has
not yet been created.

## Production checks

```bash
npm run lint
npm run build
```

## Deploy to Vercel (manual)

1. Create the Supabase project, run `supabase/schema.sql`, and migrate the local
   content before switching the live site.
2. In Vercel, import this Git repository as a Next.js project.
3. Add these variables in **Project Settings → Environment Variables** for the
   appropriate Preview and Production environments:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
   - `ADMIN_SESSION_SECRET`
4. Rotate any admin password or session secret that has ever appeared in a
   committed environment template. Use newly generated production values.
5. Configure login rate limiting on `/api/admin/login` at the Vercel edge if
   available; the app also applies a Supabase-backed five-attempt/15-minute
   limit.
6. Run a Vercel Preview deployment and verify public pages, `/admin/login`,
   content editing/saving, uploads, and removals before promoting it to
   Production.
7. Deploy only when explicitly authorized. Vercel detects Next.js and runs the
   configured `npm run build` command; do not enable static export because the
   site requires server rendering and authenticated API routes.
