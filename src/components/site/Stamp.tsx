import * as Icons from "lucide-react";
import type { CSSProperties } from "react";

type Size = "sm" | "md" | "lg";

const SIZES: Record<Size, { box: string; icon: string; ring: string; label: string }> = {
  sm: { box: "h-14 w-14", icon: "h-6 w-6", ring: "border-2", label: "text-[7px]" },
  md: { box: "h-20 w-20", icon: "h-8 w-8", ring: "border-2", label: "text-[8px]" },
  lg: { box: "h-24 w-24", icon: "h-10 w-10", ring: "border-[2.5px]", label: "text-[9px]" },
};

export function Stamp({
  icon,
  label,
  angle = -3,
  size = "md",
  variant = "onDark",
}: {
  icon: string;
  label?: string;
  angle?: number;
  size?: Size;
  variant?: "onDark" | "onLight";
}) {
  const C =
    (Icons as unknown as Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>>)[icon] ??
    Icons.Stamp;
  const s = SIZES[size];

  // deterministic tiny grain via SVG noise as background image
  const grain: CSSProperties = {
    backgroundImage:
      "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.882  0 0 0 0 0.745  0 0 0 0 0.470  0 0 0 0.35 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
    backgroundSize: "80px 80px",
  };

  const color = variant === "onDark" ? "text-gold" : "text-gold";
  const ringColor = "border-gold/70";

  return (
    <div
      className="inline-block group/stamp"
      style={{ transform: `rotate(${angle}deg)`, transition: "transform 180ms ease-out" }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "rotate(0deg)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = `rotate(${angle}deg)`)}
    >
      <div className={`relative ${s.box} rounded-full ${s.ring} ${ringColor} grid place-items-center overflow-hidden`}>
        {/* inner ring — like a stamp's second circle */}
        <div className={`absolute inset-1.5 rounded-full border ${ringColor} opacity-60`} />
        {/* distressed grain */}
        <div className="absolute inset-0 opacity-70 mix-blend-screen pointer-events-none" style={grain} />
        {/* soft ink bloom */}
        <div className="absolute inset-0 rounded-full bg-gold/[0.04]" />
        <C className={`${s.icon} ${color} relative`} strokeWidth={1.25} />
        {label && (
          <span
            className={`absolute bottom-1 ${s.label} uppercase tracking-[0.25em] ${color} opacity-70 font-medium`}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

// small deterministic angle from a string so each item is stable
export function angleFor(seed: string, spread = 5) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  const n = ((h % 1000) / 1000) * 2 - 1; // -1..1
  return +(n * spread).toFixed(2);
}
