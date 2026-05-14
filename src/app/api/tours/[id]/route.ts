import { NextResponse } from "next/server";
import { LumaClient } from "@/lib/luma";
import { createServerSupabase } from "@/lib/supabase";
import type { Tour } from "@/lib/types";

type RouteContext = {
  params: Promise<{ id: string }>;
};

function demoTour(id: string): Tour {
  return {
    id,
    status: "awaiting_api_key",
    agent_email: "agent@example.com",
    agent_name: "Demo Agent",
    address: "Demo Property",
    listing_url: null,
    source_paths: [],
    splat_url: null,
    created_at: new Date().toISOString(),
  };
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;

  try {
    const supabase = createServerSupabase();
    const { data: tour, error } = await supabase
      .from("tours")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !tour) {
      return NextResponse.json({ error: "Tour not found." }, { status: 404 });
    }

    let currentTour = tour;

    if (
      tour.luma_capture_id &&
      process.env.LUMA_API_KEY &&
      ["queued", "processing"].includes(tour.status)
    ) {
      const capture = await new LumaClient().getCapture(tour.luma_capture_id);
      const nextStatus = capture.status === "ready" ? "ready" : capture.status;
      const { data: updated } = await supabase
        .from("tours")
        .update({
          status: nextStatus,
          splat_url: capture.splat_url ?? tour.splat_url,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .select("*")
        .single();

      currentTour = updated ?? tour;
    }

    return NextResponse.json({
      id: currentTour.id,
      status: currentTour.status,
      splat_url: currentTour.splat_url,
      agent_email: currentTour.agent_email,
      agent_name: currentTour.agent_name,
      address: currentTour.address,
      listing_url: currentTour.listing_url,
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes("Supabase is not configured")) {
      return NextResponse.json(demoTour(id));
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to load tour." },
      { status: 500 },
    );
  }
}
