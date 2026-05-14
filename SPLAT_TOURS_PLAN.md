# SPLAT Tours Plan

## Capture Flow

1. Agent submits address, contact email, optional listing URL, and source media.
2. Next.js API creates a tour UUID and stores source files in Supabase Storage under `splat-source/[tour_id]/`.
3. The `tours` row is inserted with `queued`, `awaiting_api_key`, or `processing` status.
4. When `LUMA_API_KEY` is configured, the Luma client starts a capture job with the uploaded source file references.
5. The viewer page polls `/api/tours/[id]` every 30 seconds until the tour is ready.
6. Luma webhook marks the tour `ready` and stores the returned splat URL.
7. The tour renders in the PlayCanvas Gaussian Splat viewer and can be shared or embedded.

## Production Notes

- Keep `splat-source` private. Public delivery should happen through signed URLs or a generated viewer asset URL.
- Add webhook signature verification once Luma provides the final webhook signing scheme.
- Add Resend email delivery after `RESEND_API_KEY` and sender domain are configured.
- Checkout is stubbed for the $49 per-tour SKU and can be connected to the upload CTA after pricing is finalized.
