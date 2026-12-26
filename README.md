# Akshay & Athira wedding invitation

Standalone Next.js App Router project for the invitation site. It does not include or modify the Frameads Photography main website.

## Run locally

Requires Node.js 20+ and npm.

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. For production, run `npm run build` and `npm start`.

## Coolify / Docker

Build from this directory using the included `Dockerfile`. The image listens on port `3000`; configure the service to expose that port and attach `akshay-athira.frameadsphotography.com`.

## Content and assets

Edit `app/config.ts` to update names, family names, schedule, venue details, map links, invitation copy, and asset paths. Source photos, invitation artwork, and the supplied music were copied into `public/assets/` without changing their originals.

The supplied audio is named `Sita Kalyanam.mp3` and is served locally as `public/assets/music/sita-kalyanam.mp3`.
