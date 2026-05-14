import Link from "next/link";
import { ArrowRight, BadgeCheck, Box, Camera, Code2 } from "lucide-react";

const pricing = [
  {
    name: "Per Tour",
    price: "$49",
    description: "Perfect for single listings and fast experiments.",
    detail: "One hosted 3D tour, share link, and embed code.",
  },
  {
    name: "Pro",
    price: "$199/mo",
    description: "For agents shipping several premium listings monthly.",
    detail: "Five tours included, priority processing, and analytics.",
  },
  {
    name: "Brokerage",
    price: "$1,500/mo",
    description: "For teams and listing platforms at portfolio scale.",
    detail: "Unlimited tours, white-label branding, and shared seats.",
  },
];

const features = [
  {
    icon: Camera,
    title: "100-300 photos in",
    copy: "Drop a room-by-room photo set or a slow walkthrough video.",
  },
  {
    icon: Box,
    title: "Photorealistic 3D out",
    copy: "Gaussian splats preserve the way light and materials actually feel.",
  },
  {
    icon: Code2,
    title: "Embed anywhere",
    copy: "Share a link, iframe a listing, or hand it to your MLS workflow.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-zinc-100">
      <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_50%_0%,rgba(212,165,84,0.16),transparent_58%)]" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            href="/"
            className="font-mono text-xl font-semibold tracking-[0.38em] text-[#d4a554]"
          >
            SPLAT
          </Link>
          <Link
            href="/upload"
            className="text-sm font-medium text-zinc-300 transition hover:text-[#d4a554]"
          >
            Sign in
          </Link>
        </nav>

        <section className="grid min-h-[620px] items-center gap-12 py-20 lg:grid-cols-[1.02fr_0.98fr] lg:py-24">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.32em] text-[#d4a554]">
              PHOTOREALISTIC 3D TOURS
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Walk through any home, before you visit it.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              Upload property photos. Get a fully navigable 3D tour in 30
              minutes. Built for real estate agents, brokerages, and listing
              platforms.
            </p>
            <div className="mt-10">
              <Link
                href="/upload"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-[#d4a554] px-6 text-sm font-semibold text-black transition hover:bg-[#f0c36f]"
              >
                Start a tour <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-[#d4a554]/30 bg-zinc-950 shadow-2xl shadow-black/60">
            <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(212,165,84,0.22),transparent_38%),radial-gradient(circle_at_76%_34%,rgba(255,255,255,0.13),transparent_22%)]" />
            <div className="absolute inset-6 rounded-md border border-white/10 bg-black/35" />
            <div className="absolute left-8 right-8 top-8 flex items-center justify-between text-xs text-zinc-400">
              <span>123 Laurel Canyon</span>
              <span>Processing preview</span>
            </div>
            <div className="absolute inset-x-10 bottom-10">
              <div className="mb-5 h-2 w-44 rounded-full bg-[#d4a554]" />
              <p className="max-w-sm text-2xl font-semibold text-white">
                A richer listing experience without the Matterport day rate.
              </p>
            </div>
            <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d4a554]/50 bg-[#d4a554]/10 blur-sm" />
          </div>
        </section>

        <section className="grid gap-4 border-y border-white/10 py-8 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex gap-4 p-4">
              <feature.icon className="mt-1 h-5 w-5 flex-none text-[#d4a554]" />
              <div>
                <h2 className="text-lg font-semibold text-white">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{feature.copy}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="py-20">
          <div className="flex min-h-[380px] items-center justify-center rounded-lg border border-white/10 bg-zinc-950 text-center shadow-inner shadow-black/70">
            <p className="max-w-lg px-8 text-lg text-zinc-400">
              [Sample tour viewer here - will load when LUMA_API_KEY is configured]
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d4a554]">
                PRICING
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Built for listings at every scale.
              </h2>
            </div>
            <BadgeCheck className="hidden h-9 w-9 text-[#d4a554] sm:block" />
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className="rounded-lg border border-white/10 bg-zinc-950 p-6"
              >
                <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                <p className="mt-4 text-4xl font-semibold text-[#d4a554]">
                  {plan.price}
                </p>
                <p className="mt-5 text-sm leading-6 text-zinc-300">
                  {plan.description}
                </p>
                <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-6 text-zinc-500">
                  {plan.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-white/10 py-8 text-sm text-zinc-500">
          An EVOCO product. evoco.app
        </footer>
      </div>
    </main>
  );
}
