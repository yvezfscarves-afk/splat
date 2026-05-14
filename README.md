# SPLAT

SPLAT is an EVOCO product for creating photorealistic Gaussian Splat 3D tours for real estate listings. Agents upload 50-300 property photos or a slow walkthrough video, SPLAT sends the capture to the reconstruction pipeline, and the finished tour can be shared or embedded anywhere.

## Setup

Required environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
LUMA_API_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
```

Supabase also needs a private storage bucket named `splat-source`. Create it in the Supabase dashboard before sending real uploads.

## Local Dev

```bash
npm install
npm run dev
```

## Architecture

```text
Browser
  |
  | multipart upload
  v
Next.js App Router
  |
  +--> Supabase Storage: splat-source/[tour_id]/*
  |
  +--> Supabase DB: tours
  |
  +--> Luma API capture job
          |
          v
      Luma webhook
          |
          v
      tours.status = ready
          |
          v
      SPLAT PlayCanvas viewer
```

The full pipeline notes live in [SPLAT_TOURS_PLAN.md](./SPLAT_TOURS_PLAN.md).
