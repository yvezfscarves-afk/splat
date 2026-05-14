type CaptureMetadata = {
  tourId: string;
  address: string;
  agentEmail: string;
  listingUrl?: string | null;
};

export type LumaCapture = {
  id: string;
  status: "queued" | "processing" | "ready" | "failed";
  splat_url?: string | null;
  error?: string | null;
};

const LUMA_BASE_URL = "https://webapp.engineeringlumalabs.com/api/v0";

export class LumaClient {
  private apiKey: string;

  constructor(apiKey = process.env.LUMA_API_KEY ?? "") {
    if (!apiKey) {
      throw new Error("LUMA_API_KEY is not configured.");
    }

    this.apiKey = apiKey;
  }

  async createCapture(
    files: Array<{ path: string; url?: string | null }>,
    metadata: CaptureMetadata,
  ): Promise<string> {
    const response = await fetch(`${LUMA_BASE_URL}/captures`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source_files: files,
        metadata,
      }),
    });

    if (!response.ok) {
      throw new Error(`Luma createCapture failed with ${response.status}.`);
    }

    const body = (await response.json()) as { id?: string; capture_id?: string };
    const captureId = body.capture_id ?? body.id;

    if (!captureId) {
      throw new Error("Luma createCapture response did not include a capture ID.");
    }

    return captureId;
  }

  async getCapture(captureId: string): Promise<LumaCapture> {
    const response = await fetch(`${LUMA_BASE_URL}/captures/${captureId}`, {
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Luma getCapture failed with ${response.status}.`);
    }

    const body = (await response.json()) as {
      id?: string;
      status?: LumaCapture["status"];
      splat_url?: string | null;
      result_url?: string | null;
      error?: string | null;
    };

    return {
      id: body.id ?? captureId,
      status: body.status ?? "processing",
      splat_url: body.splat_url ?? body.result_url ?? null,
      error: body.error ?? null,
    };
  }
}
