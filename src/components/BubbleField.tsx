import type { CSSProperties } from "react";

// Glossy "Frutiger Aero" bubbles slowly rising behind the page.
// Fixed values keep server and client markup identical.
const BUBBLES = [
  { x: 4, size: 38, duration: 26, delay: -3, sway: 30 },
  { x: 12, size: 18, duration: 19, delay: -11, sway: -20 },
  { x: 21, size: 56, duration: 34, delay: -20, sway: 40 },
  { x: 30, size: 14, duration: 17, delay: -6, sway: 16 },
  { x: 39, size: 28, duration: 24, delay: -15, sway: -30 },
  { x: 48, size: 44, duration: 31, delay: -1, sway: 24 },
  { x: 57, size: 20, duration: 21, delay: -9, sway: -18 },
  { x: 66, size: 64, duration: 38, delay: -27, sway: 36 },
  { x: 74, size: 16, duration: 18, delay: -4, sway: -14 },
  { x: 82, size: 34, duration: 27, delay: -18, sway: 28 },
  { x: 90, size: 22, duration: 22, delay: -13, sway: -24 },
  { x: 96, size: 48, duration: 33, delay: -8, sway: -36 },
];

export function BubbleField() {
  return (
    <div className="bubble-field" aria-hidden="true">
      {BUBBLES.map((b) => (
        <span
          key={b.x}
          className="bubble"
          style={
            {
              "--x": `${b.x}%`,
              "--size": `${b.size}px`,
              "--duration": `${b.duration}s`,
              "--delay": `${b.delay}s`,
              "--sway": `${b.sway}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
