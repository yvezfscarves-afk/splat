"use client";

import { Application, Entity } from "@playcanvas/react";
import { Camera, GSplat, Light } from "@playcanvas/react/components";
import { useSplat } from "@playcanvas/react/hooks";

const SAMPLE_SPLAT_URL =
  "https://github.com/playcanvas/supersplat-viewer/raw/main/static/sample.compressed.ply";

function LoadedSplat({ src }: { src: string }) {
  const { asset, loading, error } = useSplat(src);

  if (loading) {
    return null;
  }

  if (error || !asset) {
    return null;
  }

  return (
    <Entity name="splat" rotation={[0, 0, 0]}>
      <GSplat asset={asset} />
    </Entity>
  );
}

export default function SplatViewer({ src }: { src?: string | null }) {
  const splatSrc = src ?? SAMPLE_SPLAT_URL;

  return (
    <div className="relative h-full min-h-[560px] w-full overflow-hidden rounded-lg border border-white/10 bg-black">
      <Application>
        <Entity name="camera" position={[0, 1.4, 4]}>
          <Camera fov={62} />
        </Entity>
        <Entity name="key-light" rotation={[45, 45, 0]}>
          <Light type="directional" color="#ffffff" intensity={1.2} />
        </Entity>
        <LoadedSplat src={splatSrc} />
      </Application>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,transparent,rgba(0,0,0,0.36))]">
        <div className="rounded-md border border-[#d4a554]/30 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.24em] text-[#d4a554]">
          3D viewer
        </div>
      </div>
    </div>
  );
}
