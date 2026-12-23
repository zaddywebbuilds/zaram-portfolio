"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";
import { projects } from "@/data/projects";
import { asset } from "@/lib/asset";

const Gallery3D = dynamic(
  () => import("./Gallery3D").then((m) => m.Gallery3D),
  { ssr: false },
);

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl2") || c.getContext("webgl"))
    );
  } catch {
    return false;
  }
};

const noop = () => () => {};

/** A still mosaic of the same work: the first paint, and the no-WebGL case. */
function Mosaic() {
  const tiles = projects.filter((p) => p.shot).slice(0, 15);
  return (
    <div
      aria-hidden
      className="grid h-full w-full grid-cols-3 grid-rows-5 gap-2 overflow-hidden p-2 opacity-60 sm:grid-cols-4 sm:grid-rows-4 lg:grid-cols-5 lg:grid-rows-3"
    >
      {tiles.map((p) => (
        <div
          key={p.slug}
          className="relative overflow-hidden border border-line bg-bg-sunk"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(p.shot!)}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top saturate-[0.55]"
          />
        </div>
      ))}
    </div>
  );
}

/**
 * The 3D gallery is an enhancement, loaded in its own chunk after first paint.
 * Without WebGL the still mosaic stands in, so the hero is never empty.
 */
export function GalleryStage() {
  // Read the capability once on the client; the server assumes 3D so the
  // markup does not flip after hydration on a capable device.
  const state = useSyncExternalStore(
    noop,
    () => (hasWebGL() ? "3d" : "flat"),
    () => "3d" as const,
  );
  const [ready, setReady] = useState(false);

  if (state === "flat") return <Mosaic />;

  return (
    <div className="relative h-full">
      {/* Holds the frame until the scene has drawn its first image. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <Mosaic />
      </div>

      <div
        className={`h-full transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <Gallery3D onReady={() => setReady(true)} />
      </div>
    </div>
  );
}
