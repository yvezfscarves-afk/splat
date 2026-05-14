create table if not exists public.tours (
  id uuid primary key,
  status text default 'queued',
  agent_email text,
  agent_name text,
  address text,
  listing_url text,
  source_paths jsonb,
  splat_url text,
  luma_capture_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create a private Supabase Storage bucket named "splat-source" in the Supabase dashboard.
