This is the Prakash Explores travel portfolio built with Next.js.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Admin access

The admin dashboard is available at `/admin/login`. Configure its credentials
as server-only environment variables; never commit them to source control:

- `ADMIN_USERNAME`: a private admin username.
- `ADMIN_PASSWORD`: a unique password with at least 16 characters.
- `ADMIN_SESSION_SECRET`: a random secret with at least 32 characters.

For local development, copy `.env.example` to `.env.local`, then set a private
username and a unique password. Generate the session secret with
`node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`.
For production, set the same variables in your hosting provider's private
environment settings. Restart the app after changing them.
Admin sessions use an HTTP-only, signed cookie and expire after eight hours.

The dashboard edits homepage text, story cards and photos, destinations,
gallery items, Instagram Reels, pilgrimage progress, and the Instagram profile
link. Saved content is stored in `data/site-content.json`; uploaded JPEG, PNG,
and WebP files (up to 8 MB each) are stored in `data/uploads/` and served
through a validated image route.

This local-file storage requires a persistent Node.js server with writable
project files. It is not suitable for serverless hosting or platforms with
ephemeral filesystems. Back up `data/site-content.json` and `data/uploads/`
regularly. The dashboard's **Save changes** button publishes text and image
selection changes to all matching pages.
