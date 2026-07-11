type ChevronDividerProps = React.SVGAttributes<SVGSVGElement> & {
  steps?: number;
};

/**
 * Stepped / chevron divider evoking an art-deco building cornice —
 * a repeating symmetric zigzag used between sections instead of a plain rule.
 */
export function ChevronDivider({ className, steps = 12, ...rest }: ChevronDividerProps) {
  const width = 1200;
  const height = 28;
  const stepW = width / steps;
  let d = `M0 ${height}`;
  for (let i = 0; i < steps; i++) {
    const x0 = i * stepW;
    const xMid = x0 + stepW / 2;
    const x1 = x0 + stepW;
    const up = i % 2 === 0;
    d += ` L${xMid} ${up ? 0 : height} L${x1} ${height}`;
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={d} fill="none" stroke="currentColor" strokeWidth={1.4} opacity={0.55} />
    </svg>
  );
}
