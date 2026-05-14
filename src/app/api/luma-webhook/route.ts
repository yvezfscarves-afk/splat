import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  const payload = (await request.json()) as {
    tour_id?: string;
    metadata?: { tourId?: string };
    capture_id?: string;
    status?: string;
    splat_url?: string;
    result_url?: string;
  };

  const tourId = payload.tour_id ?? payload.metadata?.tourId;
  const splatUrl = payload.splat_url ?? payload.result_url ?? null;

  if (!tourId || !splatUrl) {
    return NextResponse.json(
      { error: "Webhook payload is missing tour ID or splat URL." },
      { status: 400 },
    );
  }

  const supabase = createServerSupabase();
  const { error } = await supabase
    .from("tours")
    .update({
      status: "ready",
      splat_url: splatUrl,
      updated_at: new Date().toISOString(),
    })
    .eq("id", tourId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!process.env.RESEND_API_KEY) {
    console.info("RESEND_API_KEY missing; skipping completion email.");
  }

  return NextResponse.json({ ok: true });
}
