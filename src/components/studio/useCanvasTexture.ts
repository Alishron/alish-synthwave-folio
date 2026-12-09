import { useEffect, useMemo } from "react";
import type * as THREE from "three";
import { makeCanvasTexture, redraw } from "./textures";

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

/**
 * Creates a CanvasTexture once, redraws it when `draw` changes and again once
 * web fonts have loaded (so Caveat / Instrument Serif render correctly), and
 * disposes the GPU texture on unmount.
 */
export function useCanvasTexture(w: number, h: number, draw: Draw): THREE.CanvasTexture {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const tex = useMemo(() => makeCanvasTexture(w, h, draw), [w, h]);

  useEffect(() => {
    redraw(tex, draw);
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) redraw(tex, draw);
    });
    return () => {
      cancelled = true;
    };
  }, [tex, draw]);

  useEffect(() => () => tex.dispose(), [tex]);

  return tex;
}
