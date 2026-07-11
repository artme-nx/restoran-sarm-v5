type SunburstProps = React.SVGAttributes<SVGSVGElement> & {
  rays?: number;
  /** "fan" = half-circle fan rising from baseline; "full" = complete radial burst */
  variant?: "fan" | "full";
};

/**
 * Art-deco sunburst / fan ornament. Pure decorative SVG, alternating ray
 * lengths radiating from a shared origin — the recurring motif that ties
 * the mirrored sections of the page together.
 */
export function Sunburst({ className, rays = 17, variant = "fan", ...rest }: SunburstProps) {
  const cx = 100;
  const cy = variant === "fan" ? 108 : 100;
  const startDeg = variant === "fan" ? 180 : 0;
  const endDeg = variant === "fan" ? 360 : 360;
  const count = rays;
  const lines = Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0 : i / (count - 1);
    const deg = startDeg + t * (endDeg - startDeg);
    const rad = (deg * Math.PI) / 180;
    const long = i % 2 === 0;
    const r = long ? 92 : 68;
    const x2 = cx + r * Math.cos(rad);
    const y2 = cy + r * Math.sin(rad);
    return (
      <line
        key={i}
        x1={cx}
        y1={cy}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth={long ? 1.1 : 0.7}
        opacity={long ? 0.9 : 0.5}
      />
    );
  });

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {lines}
      <circle cx={cx} cy={cy} r={5} fill="currentColor" opacity={0.9} />
      <circle
        cx={cx}
        cy={cy}
        r={variant === "fan" ? 92 : 92}
        fill="none"
        stroke="currentColor"
        strokeWidth={0.6}
        opacity={0.35}
      />
    </svg>
  );
}
