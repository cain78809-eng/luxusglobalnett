export function FlightPath({
  className = "",
  variant = "curve",
}: {
  className?: string;
  variant?: "curve" | "arc" | "wave";
}) {
  const d =
    variant === "arc"
      ? "M 20 80 Q 400 -20 780 80"
      : variant === "wave"
      ? "M 0 60 C 200 10, 400 110, 600 60 S 900 10, 1000 60"
      : "M 10 100 C 200 20, 500 160, 790 40";
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 140"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d={d}
        fill="none"
        stroke="#E1BE78"
        strokeWidth="1"
        strokeDasharray="4 6"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
