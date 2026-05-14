"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Code2, Expand, Loader2, Share2 } from "lucide-react";
import SplatViewer from "@/components/SplatViewer";
import type { TourStatus } from "@/lib/types";

type TourResponse = {
  id: string;
  status: TourStatus;
  splat_url: string | null;
  agent_email: string;
  agent_name: string | null;
  address: string;
};

export default function TourPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [tour, setTour] = useState<TourResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadTour() {
      try {
        const response = await fetch(`/api/tours/${id}`, { cache: "no-store" });
        if (!response.ok) {
          throw new Error("Could not load this tour.");
        }
        const data = (await response.json()) as TourResponse;
        if (!cancelled) {
          setTour(data);
          setError(null);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : "Tour failed to load.");
        }
      }
    }

    loadTour();
    const interval = window.setInterval(() => {
      if (!cancelled && tour?.status !== "ready" && tour?.status !== "failed") {
        loadTour();
      }
    }, 30_000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [id, tour?.status]);

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-zinc-100">
        <div className="max-w-md rounded-lg border border-red-500/30 bg-red-500/10 p-6">
          <h1 className="text-2xl font-semibold text-white">Tour unavailable</h1>
          <p className="mt-3 text-sm leading-6 text-red-100">{error}</p>
          <p className="mt-5 text-sm text-zinc-400">Contact support@splat.evoco.app.</p>
        </div>
      </main>
    );
  }

  if (!tour) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] text-zinc-100">
        <Loader2 className="h-8 w-8 animate-spin text-[#d4a554]" />
      </main>
    );
  }

  if (tour.status === "failed") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-zinc-100">
        <div className="max-w-md rounded-lg border border-red-500/30 bg-zinc-950 p-6">
          <h1 className="text-2xl font-semibold text-white">This tour failed to build.</h1>
          <p className="mt-3 text-sm leading-6 text-zinc-400">
            We could not complete the 3D reconstruction. Contact support@splat.evoco.app
            and include tour ID {tour.id}.
          </p>
        </div>
      </main>
    );
  }

  if (tour.status !== "ready") {
    return (
      <main className="min-h-screen bg-[#050505] text-zinc-100">
        <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-6 text-center">
          <Link
            href="/"
            className="font-mono text-xl font-semibold tracking-[0.38em] text-[#d4a554]"
          >
            SPLAT
          </Link>
          <div className="mt-12 h-20 w-20 animate-pulse rounded-full border border-[#d4a554]/50 bg-[#d4a554]/10 shadow-[0_0_80px_rgba(212,165,84,0.28)]" />
          <h1 className="mt-10 text-4xl font-semibold text-white">
            Your tour is being built.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
            ETA ~30 minutes. We&apos;ll email {tour.agent_email} when it&apos;s ready.
          </p>
          {tour.status === "awaiting_api_key" ? (
            <p className="mt-5 rounded-md border border-[#d4a554]/30 bg-[#d4a554]/10 px-4 py-3 text-sm text-[#f0c36f]">
              Demo mode: add LUMA_API_KEY in Vercel to begin real captures.
            </p>
          ) : null}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-zinc-100">
      <div className="relative min-h-screen">
        <SplatViewer src={tour.splat_url} />
        <div className="absolute left-4 top-4 rounded-md border border-white/10 bg-black/60 px-4 py-3 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.24em] text-[#d4a554]">SPLAT</p>
          <h1 className="mt-2 max-w-xs text-lg font-semibold text-white">{tour.address}</h1>
          <p className="mt-1 text-sm text-zinc-400">{tour.agent_name ?? "Listing agent"}</p>
        </div>
        <div className="absolute right-4 top-4 flex gap-2">
          {[
            { label: "Share", icon: Share2 },
            { label: "Embed", icon: Code2 },
            { label: "Fullscreen", icon: Expand },
          ].map((button) => (
            <button
              key={button.label}
              title={button.label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-black/60 text-zinc-200 backdrop-blur transition hover:border-[#d4a554] hover:text-[#d4a554]"
            >
              <button.icon className="h-4 w-4" />
            </button>
          ))}
        </div>
        <div className="absolute bottom-4 right-4 rounded-md bg-black/60 px-3 py-2 text-xs text-zinc-400 backdrop-blur">
          Tour by {tour.agent_name ?? "agent"} · powered by SPLAT
        </div>
      </div>
    </main>
  );
}
