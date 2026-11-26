import { Easing, interpolate } from "remotion";
import { FPS } from "../config";

/** secondes -> images */
export const s = (sec: number) => Math.round(sec * FPS);

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

/** progression 0..1 entre deux images, avec easing */
export const prog = (
  frame: number,
  start: number,
  dur: number,
  easing: (t: number) => number = EASE_OUT,
) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export type MotVoix = { w: string; s: number; e: number };
