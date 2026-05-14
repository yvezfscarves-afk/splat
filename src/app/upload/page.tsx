"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ImagePlus, Loader2, UploadCloud } from "lucide-react";

export default function UploadPage() {
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const previews = useMemo(
    () =>
      files
        .filter((file) => file.type.startsWith("image/"))
        .slice(0, 18)
        .map((file) => ({ file, url: URL.createObjectURL(file) })),
    [files],
  );

  function addFiles(fileList: FileList | null) {
    if (!fileList) return;
    setError(null);
    const incoming = Array.from(fileList);
    const videoFiles = incoming.filter((file) =>
      ["video/mp4", "video/quicktime"].includes(file.type),
    );
    const imageFiles = incoming.filter((file) =>
      ["image/jpeg", "image/png", "image/heic", "image/heif"].includes(file.type),
    );

    if (videoFiles.length > 1) {
      setError("Upload one walkthrough video at a time.");
      return;
    }

    if (videoFiles.some((file) => file.size > 2 * 1024 * 1024 * 1024)) {
      setError("Video uploads can be up to 2GB.");
      return;
    }

    const nextFiles = videoFiles.length ? videoFiles : imageFiles.slice(0, 300);
    setFiles(nextFiles);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!files.length) {
      setError("Add photos or a walkthrough video before generating a tour.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    files.forEach((file) => formData.append("files", file));

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/tours", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error ?? "Could not create tour.");
      }

      const { tourId } = (await response.json()) as { tourId: string };
      router.push(`/tours/${tourId}`);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong creating this tour.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#050505] text-zinc-100">
      <div className="mx-auto w-full max-w-7xl px-6 py-6 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            href="/"
            className="font-mono text-xl font-semibold tracking-[0.38em] text-[#d4a554]"
          >
            SPLAT
          </Link>
          <Link href="/" className="text-sm text-zinc-400 hover:text-[#d4a554]">
            Back
          </Link>
        </nav>

        <section className="grid gap-10 py-16 lg:grid-cols-[1fr_360px]">
          <form onSubmit={onSubmit} className="space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d4a554]">
                NEW CAPTURE
              </p>
              <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
                Create a new tour
              </h1>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 md:col-span-2">
                <span className="text-sm font-medium text-zinc-300">
                  Property address
                </span>
                <input
                  name="address"
                  required
                  className="h-12 w-full rounded-md border border-white/10 bg-zinc-950 px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4a554]"
                  placeholder="742 Evergreen Terrace, Springfield"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-zinc-300">
                  Agent email
                </span>
                <input
                  name="agent_email"
                  type="email"
                  required
                  className="h-12 w-full rounded-md border border-white/10 bg-zinc-950 px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4a554]"
                  placeholder="agent@example.com"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-zinc-300">
                  Listing URL optional
                </span>
                <input
                  name="listing_url"
                  type="url"
                  className="h-12 w-full rounded-md border border-white/10 bg-zinc-950 px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4a554]"
                  placeholder="https://..."
                />
              </label>
              <label className="space-y-2 md:col-span-2">
                <span className="text-sm font-medium text-zinc-300">
                  Agent name optional
                </span>
                <input
                  name="agent_name"
                  className="h-12 w-full rounded-md border border-white/10 bg-zinc-950 px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4a554]"
                  placeholder="Yousef Alabadi"
                />
              </label>
            </div>

            <div
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                addFiles(event.dataTransfer.files);
              }}
              className="flex min-h-72 flex-col items-center justify-center rounded-lg border border-dashed border-[#d4a554]/45 bg-zinc-950/70 p-8 text-center"
            >
              <UploadCloud className="h-10 w-10 text-[#d4a554]" />
              <h2 className="mt-5 text-xl font-semibold text-white">
                Drop source files here
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">
                Accepts JPG, PNG, or HEIC photos up to 300 files, or one MP4/MOV
                walkthrough video up to 2GB.
              </p>
              <label className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-md border border-white/10 px-5 text-sm font-semibold text-zinc-100 transition hover:border-[#d4a554] hover:text-[#d4a554]">
                Choose files
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/heic,image/heif,video/mp4,video/quicktime,.heic,.mov"
                  className="sr-only"
                  onChange={(event) => addFiles(event.target.files)}
                />
              </label>
            </div>

            {files.length > 0 && (
              <div>
                <div className="mb-4 flex items-center gap-2 text-sm text-zinc-300">
                  <ImagePlus className="h-4 w-4 text-[#d4a554]" />
                  {files.length} source file{files.length === 1 ? "" : "s"} ready
                </div>
                {previews.length > 0 ? (
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                    {previews.map((preview) => (
                      <img
                        key={`${preview.file.name}-${preview.file.size}`}
                        src={preview.url}
                        alt=""
                        className="aspect-square rounded-md border border-white/10 object-cover"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-md border border-white/10 bg-zinc-950 p-4 text-sm text-zinc-400">
                    {files[0]?.name}
                  </div>
                )}
              </div>
            )}

            {error && (
              <p className="rounded-md border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 items-center gap-2 rounded-md bg-[#d4a554] px-6 text-sm font-semibold text-black transition hover:bg-[#f0c36f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Generate tour <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <aside className="h-fit rounded-lg border border-white/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white">Capture tips</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              We need 50-300 photos OR a slow walkthrough video. Cover every room
              from multiple angles. Avoid mirrors and direct sun glare.
            </p>
          </aside>
        </section>
      </div>
    </main>
  );
}
