"use client";

/** `src` is an Unsplash photo id, or a local path such as /owner.jpg. */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("/")) return `${src}?w=${width}`;
  return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${width}&q=${quality ?? 72}`;
}
