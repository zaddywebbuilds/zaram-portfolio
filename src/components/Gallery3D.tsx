"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import { projects, CATEGORY_LABEL, type Project } from "@/data/projects";
import { useShotViewer } from "./ShotViewer";
import { asset } from "@/lib/asset";

const shots = projects.filter((p) => p.shot);

const PANEL_W = 3.6;
const PANEL_H = 2.25;
const GAP_X = 0.55;
const GAP_Y = 0.5;

/**
 * A short wide stage wants few long rows, a tall narrow one wants more.
 * Either way the drum ends up wider than the view, so it reads as a wall
 * that keeps going rather than an object sitting in the middle.
 */
const rowsFor = (aspect: number) => (aspect > 2.1 ? 2 : aspect > 1.0 ? 3 : 4);

/**
 * A drum of every live build, in 3D. Drag to spin, point at one to read it,
 * click to open it full size. The real captures are the texture, so the volume
 * of work and what it actually looks like are the same object.
 */
export function Gallery3D({ onReady }: { onReady?: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState(3);
  const [hovered, setHovered] = useState<Project | null>(null);
  const [dragging, setDragging] = useState(false);
  const viewer = useShotViewer();

  // The scene is expensive to build. Anything that changes between renders
  // goes through a ref, so the effect only re-runs when the layout changes.
  const openRef = useRef(viewer?.open);
  const readyRef = useRef(onReady);
  useLayoutEffect(() => {
    openRef.current = viewer?.open;
    readyRef.current = onReady;
  }, [viewer, onReady]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    const ROWS = rows;
    const perRow = Math.ceil(shots.length / ROWS);
    const step = (Math.PI * 2) / perRow;
    const radius = (perRow * (PANEL_W + GAP_X)) / (Math.PI * 2);

    const scene = new THREE.Scene();
    const bg = new THREE.Color(
      getComputedStyle(document.documentElement)
        .getPropertyValue("--bg")
        .trim() || "#0b0c0e",
    );
    // Set once the camera distance is known, just below.
    const fog = new THREE.Fog(bg, 1, 2);
    scene.fog = fog;

    const drumHeight = ROWS * PANEL_H + (ROWS - 1) * GAP_Y;

    const camera = new THREE.PerspectiveCamera(
      54,
      host.clientWidth / host.clientHeight,
      0.1,
      200,
    );

    /**
     * Fit the rows vertically, then set the fog from where the camera landed:
     * the near face stays crisp, the sides fall away, the far side is gone.
     */
    const frame = () => {
      const aspect = host.clientWidth / Math.max(host.clientHeight, 1);
      const fov = (camera.fov * Math.PI) / 180;
      const dist = Math.max((drumHeight / 2 + 0.5) / Math.tan(fov / 2), 6);

      // On a wide screen the claim sits on the left, so pan the camera left to
      // push the drum into the right of the frame where nothing covers it.
      const visibleWidth = 2 * dist * Math.tan(fov / 2) * aspect;
      const bias = aspect > 1.35 ? visibleWidth * 0.17 : 0;

      camera.position.set(-bias, 0.1, radius + dist);
      camera.lookAt(-bias, 0, 0);
      fog.near = dist + radius * 0.5;
      fog.far = radius + dist + radius * 1.1;
    };
    frame();

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const drum = new THREE.Group();
    scene.add(drum);

    const geo = new THREE.PlaneGeometry(PANEL_W, PANEL_H);
    const frameGeo = new THREE.PlaneGeometry(PANEL_W + 0.07, PANEL_H + 0.07);
    const frameMat = new THREE.MeshBasicMaterial({
      color: 0x2a2e36,
      fog: true,
      transparent: true,
      opacity: 0.9,
    });

    type Panel = {
      mesh: THREE.Mesh;
      frame: THREE.Mesh;
      project: Project;
      angle: number;
      y: number;
      lift: number;
      target: number;
    };

    const panels: Panel[] = [];
    const loader = new THREE.TextureLoader();
    const rowHeight = PANEL_H + GAP_Y;
    const yStart = ((ROWS - 1) * rowHeight) / 2;

    shots.forEach((p, i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      // Half-step offset per row, so the drum reads as brickwork not a grid.
      const angle = col * step + (row % 2 ? step / 2 : 0);
      const y = yStart - row * rowHeight;

      const mat = new THREE.MeshBasicMaterial({
        color: 0x5c6069,
        fog: true,
        transparent: true,
      });

      loader.load(asset(p.shot!), (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        mat.map = tex;
        mat.color.setScalar(0.72);
        mat.needsUpdate = true;
      });

      const mesh = new THREE.Mesh(geo, mat);
      const frame = new THREE.Mesh(frameGeo, frameMat);

      const place = (obj: THREE.Object3D, r: number) => {
        obj.position.set(Math.sin(angle) * r, y, Math.cos(angle) * r);
        obj.rotation.y = angle;
      };
      place(mesh, radius);
      place(frame, radius - 0.01);

      mesh.userData.index = panels.length;
      drum.add(frame, mesh);
      panels.push({ mesh, frame, project: p, angle, y, lift: 0, target: 0 });
    });

    // ---- interaction -------------------------------------------------
    const ray = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerInside = false;
    let hoveredIndex = -1;

    let spin = 0;
    let velocity = 0;
    let dragStartX = 0;
    let dragStartSpin = 0;
    let isDown = false;
    let moved = 0;
    const drift = reduce ? 0 : 0.0009;

    const onPointerMove = (e: PointerEvent) => {
      const r = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      pointerInside = true;

      if (isDown) {
        const dx = e.clientX - dragStartX;
        moved = Math.max(moved, Math.abs(dx));
        const next = dragStartSpin + (dx / r.width) * 3.2;
        velocity = next - spin;
        spin = next;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDown = true;
      moved = 0;
      dragStartX = e.clientX;
      dragStartSpin = spin;
      setDragging(true);
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDown && moved < 5 && hoveredIndex >= 0) {
        openRef.current?.(panels[hoveredIndex].project);
      }
      isDown = false;
      setDragging(false);
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        /* pointer already gone */
      }
    };

    const onPointerLeave = () => {
      pointerInside = false;
      isDown = false;
      setDragging(false);
    };

    const onWheel = (e: WheelEvent) => {
      // Only take over horizontal intent, so vertical scrolling still works.
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        velocity -= e.deltaX * 0.0012;
      }
    };

    const el = renderer.domElement;
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointerleave", onPointerLeave);
    el.addEventListener("wheel", onWheel, { passive: false });

    // ---- loop ---------------------------------------------------------
    let raf = 0;
    let running = true;
    let ready = false;

    const io = new IntersectionObserver(
      (entries) => {
        running = entries.some((en) => en.isIntersecting);
      },
      { threshold: 0.01 },
    );
    io.observe(host);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!running) return;

      if (!isDown) {
        velocity *= 0.94;
        spin += velocity + drift;
      }
      drum.rotation.y = spin;

      // Hover test
      let nextHover = -1;
      if (pointerInside && !isDown) {
        ray.setFromCamera(pointer, camera);
        const hits = ray.intersectObjects(
          panels.map((p) => p.mesh),
          false,
        );
        if (hits.length) {
          nextHover = hits[0].object.userData.index as number;
        }
      }

      if (nextHover !== hoveredIndex) {
        hoveredIndex = nextHover;
        setHovered(nextHover >= 0 ? panels[nextHover].project : null);
        el.style.cursor = nextHover >= 0 ? "pointer" : "grab";
      }

      for (let i = 0; i < panels.length; i++) {
        const p = panels[i];
        p.target = i === hoveredIndex ? 1 : 0;
        p.lift += (p.target - p.lift) * 0.16;

        if (p.lift > 0.001) {
          const r = radius + p.lift * 0.55;
          p.mesh.position.set(
            Math.sin(p.angle) * r,
            p.y + p.lift * 0.12,
            Math.cos(p.angle) * r,
          );
          p.frame.position.set(
            Math.sin(p.angle) * (r - 0.01),
            p.y + p.lift * 0.12,
            Math.cos(p.angle) * (r - 0.01),
          );
          const s = 1 + p.lift * 0.05;
          p.mesh.scale.setScalar(s);
          p.frame.scale.setScalar(s);
        }

        const mat = p.mesh.material as THREE.MeshBasicMaterial;
        if (mat.map) mat.color.setScalar(0.72 + p.lift * 0.28);
      }

      renderer.render(scene, camera);

      if (!ready) {
        ready = true;
        readyRef.current?.();
      }
    };
    tick();

    const onResize = () => {
      if (!host.clientWidth) return;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      frame();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    const ro = new ResizeObserver(() => {
      onResize();
      const want = rowsFor(host.clientWidth / Math.max(host.clientHeight, 1));
      if (want !== rows) setRows(want);
    });
    ro.observe(host);

    // First measurement may disagree with the initial guess.
    {
      const want = rowsFor(host.clientWidth / Math.max(host.clientHeight, 1));
      if (want !== rows) setRows(want);
    }

    // Keep the fog in step with a theme change.
    const themeWatch = new MutationObserver(() => {
      const c = getComputedStyle(document.documentElement)
        .getPropertyValue("--bg")
        .trim();
      if (c) (scene.fog as THREE.Fog).color.set(c);
    });
    themeWatch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeWatch.disconnect();
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("wheel", onWheel);
      panels.forEach((p) => {
        const m = p.mesh.material as THREE.MeshBasicMaterial;
        m.map?.dispose();
        m.dispose();
      });
      geo.dispose();
      frameGeo.dispose();
      frameMat.dispose();
      renderer.dispose();
      host.removeChild(el);
    };
  }, [rows]);

  return (
    <div className="relative flex h-full flex-col">
      <div
        ref={hostRef}
        className="h-full min-h-[300px] w-full touch-pan-y select-none"
        style={{ cursor: dragging ? "grabbing" : "grab" }}
        aria-hidden
      />

      {/* Readout. Fixed height, so nothing shifts. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex w-full max-w-[1440px] items-start justify-end gap-6 px-5 pt-3 md:px-8">
        <div className="min-w-0 text-right">
          {hovered ? (
            <>
              <p className="font-display text-xl font-extrabold leading-none tracking-tight text-fg sm:text-2xl">
                {hovered.name}
              </p>
              <p className="label mt-2 truncate text-fg-faint">
                {CATEGORY_LABEL[hovered.category]}
                {hovered.place ? ` / ${hovered.place}` : ""}
              </p>
            </>
          ) : (
            <p className="label text-fg-faint">
              {shots.length} live / drag to spin / click to open
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
