"use client";

import { useId } from "react";

export function GridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  className = "",
  squares,
}) {
  const id = useId();

  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" x={x} y={y}>
          <path d={`M.5 ${height}V.5H${width}`} fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      {squares ? (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([sx, sy]) => (
            <rect key={`${sx}-${sy}`} strokeWidth={0} width={width - 1} height={height - 1} x={sx * width + 1} y={sy * height + 1} />
          ))}
        </svg>
      ) : null}
    </svg>
  );
}
