import { NextResponse } from "next/server";
import { z } from "zod";
import { LumaClient } from "@/lib/luma";
import { createServerSupabase } from "@/lib/supabase";

const tourSchema = z.object({
  address: z.string().min(1),
  agent_email: z.email(),
  agent_name: z.string().optional().nullable(),
  listing_url: z.string().url().optional().or(z.literal("")),
});

export async function POST(request: Request) {
  const formData = await request.formData();
  const parsed = tourSchema.safeParse({
    address: formData.get("address"),
    agent_email: formData.get("agent_email"),
    agent_name: formData.get("agent_name"),
    listing_url: formData.get("listing_url"),
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Missing or invalid tour metadata." },
      { status: 400 },
    );
  }

  const files = formData
    .getAll("files")
    .filter((value): value is File => value instanceof File);

  if (!files.length) {
    return NextResponse.json({ error: "At least one source file is required." }, { status: 400 });
  }

  const tourId = crypto.randomUUID();
  const sourcePaths: string[] = [];
  let status: "queued" | "awaiting_api_key" = "queued";
  let lumaCaptureId: string | null = null;

  try {
    const supabase = createServerSupabase();

    for (const file of files) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const path = `${tourId}/${safeName}`;
      const { error } = await supabase.storage
        .from("splat-source")
        .upload(path, Buffer.from(await file.arrayBuffer()), {
          contentType: file.type || "application/octet-stream",
          upsert: false,
        });

      if (error) {
        throw new Error(`Supabase upload failed: ${error.message}`);
      }

      sourcePaths.push(path);
    }

    if (!process.env.LUMA_API_KEY) {
      status = "awaiting_api_key";
    } else {
      const luma = new LumaClient();
      lumaCaptureId = await luma.createCapture(
        sourcePaths.map((path) => ({ path })),
        {
          tourId,
          address: parsed.data.address,
          agentEmail: parsed.data.agent_email,
          listingUrl: parsed.data.listing_url || null,
        },
      );
    }

    const { error: insertError } = await supabase.from("tours").insert({
      id: tourId,
      status,
      agent_email: parsed.data.agent_email,
      agent_name: parsed.data.agent_name || null,
      address: parsed.data.address,
      listing_url: parsed.data.listing_url || null,
      source_paths: sourcePaths,
      splat_url: null,
      luma_capture_id: lumaCaptureId,
    });

    if (insertError) {
      throw new Error(`Supabase insert failed: ${insertError.message}`);
    }
  } catch (error) {
    if (error instanceof Error && error.message.includes("Supabase is not configured")) {
      return NextResponse.json({
        tourId,
        warning: "Supabase is not configured; returning a demo tour ID.",
      });
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create tour." },
      { status: 500 },
    );
  }

  return NextResponse.json({ tourId });
}
