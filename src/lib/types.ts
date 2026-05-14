export type TourStatus =
  | "queued"
  | "awaiting_api_key"
  | "processing"
  | "ready"
  | "failed";

export interface Tour {
  id: string;
  status: TourStatus;
  agent_email: string;
  agent_name: string | null;
  address: string;
  listing_url: string | null;
  source_paths: string[];
  splat_url: string | null;
  luma_capture_id?: string | null;
  created_at: string;
  updated_at?: string;
}
