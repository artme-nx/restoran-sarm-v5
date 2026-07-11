type CornerFanProps = React.SVGAttributes<SVGSVGElement>;

/**
 * Quarter-fan corner ornament. Placed at outer corners of mirrored blocks;
 * flip with `scale-x-[-1]` / `scale-y-[-1]` utility classes to mirror it.
 */
export function CornerFan({ className, ...rest }: CornerFanProps) {
  const rays = 6;
  const lines = Array.from({ length: rays }, (_, i) => {
    const t = i / (rays - 1);
    const deg = t * 90;
    const rad = (deg * Math.PI) / 180;
    const r = 60;
    const x2 = r * Math.cos(rad);
    const y2 = r * Math.sin(rad);
    return (
      <line
        key={i}
        x1={0}
        y1={0}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth={0.9}
        opacity={0.6}
      />
    );
  });

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <g>{lines}</g>
      <path
        d="M0 64 A64 64 0 0 1 64 0"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        opacity={0.4}
      />
    </svg>
  );
}
