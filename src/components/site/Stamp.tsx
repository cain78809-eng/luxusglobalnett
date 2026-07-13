import * as Icons from "lucide-react";
import type { CSSProperties } from "react";

type Size = "sm" | "md" | "lg";

const SIZE_PX: Record<Size, number> = { sm: 56, md: 80, lg: 96 };

export function Stamp({
  icon,
  label,
  angle = -3,
  size = "md",
  px,
  variant = "onDark",
}: {
  icon: string;
  label?: string;
  angle?: number;
  size?: Size;
  /** override diameter in px so each stamp can differ slightly */
  px?: number;
  variant?: "onDark" | "onLight";
}) {
  const C =
    (Icons as unknown as Record<string, React.ComponentType<{ className?: string; strokeWidth?: number; style?: CSSProperties }>>)[icon] ??
    Icons.Stamp;

  const diameter = px ?? SIZE_PX[size];
  const iconSize = Math.round(diameter * 0.42);

  // stronger, clearly visible ink-distress grain
  const grain: CSSProperties = {
    backgroundImage:
      "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.882  0 0 0 0 0.745  0 0 0 0 0.470  0 0 0 0.9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
    backgroundSize: "120px 120px",
  };

  const color = variant === "onDark" ? "text-gold" : "text-gold";
  const ringColor = "border-gold/70";

  return (
    <div
      className="inline-block shrink-0"
      style={{ transform: `rotate(${angle}deg)`, transition: "transform 220ms ease-out" }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "rotate(0deg)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = `rotate(${angle}deg)`)}
    >
      <div
        className={`relative rounded-full border-2 ${ringColor} grid place-items-center overflow-hidden`}
        style={{ width: diameter, height: diameter }}
      >
        {/* inner ring */}
        <div className={`absolute inset-[6px] rounded-full border ${ringColor} opacity-60`} />
        {/* visible distressed grain */}
        <div className="absolute inset-0 opacity-60 mix-blend-overlay pointer-events-none" style={grain} />
        {/* second grain pass for ink-splotch feel */}
        <div className="absolute inset-0 opacity-35 mix-blend-multiply pointer-events-none" style={grain} />
        {/* soft ink bloom */}
        <div className="absolute inset-0 rounded-full bg-gold/[0.05]" />
        <C
          className={`${color} relative`}
          strokeWidth={1.25}
          style={{ width: iconSize, height: iconSize } as CSSProperties}
        />
        {label && (
          <span
            className={`absolute bottom-1 text-[8px] uppercase tracking-[0.25em] ${color} opacity-70 font-medium`}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

// deterministic angle from a string so each item is stable
export function angleFor(seed: string, spread = 5) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  const n = ((h % 1000) / 1000) * 2 - 1; // -1..1
  return +(n * spread).toFixed(2);
}

// deterministic diameter jitter around a base (±delta px)
export function sizeFor(seed: string, base: number, delta = 8) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 17 + seed.charCodeAt(i)) | 0;
  const n = ((h % 1000) / 1000) * 2 - 1;
  return Math.round(base + n * delta);
}
