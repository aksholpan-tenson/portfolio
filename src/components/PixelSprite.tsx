// Draws a pixel-art sprite from rows of characters. "." is transparent;
// every other character is looked up in `colors`.
export function PixelSprite({
  rows,
  colors,
  className,
}: {
  rows: string[];
  colors: Record<string, string>;
  className?: string;
}) {
  const width = rows[0].length;
  return (
    <svg
      viewBox={`0 0 ${width} ${rows.length}`}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        row
          .split("")
          .map((c, x) =>
            c === "." ? null : (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width={1}
                height={1}
                fill={colors[c]}
              />
            ),
          ),
      )}
    </svg>
  );
}
