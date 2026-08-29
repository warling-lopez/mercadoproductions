export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label="Mercado Productions"
      className={className}
    >
      <rect width="100" height="100" rx="14" fill="currentColor" />
      <g fill="var(--color-cream)">
        {/* asta izquierda + vértice de la M */}
        <path d="M20 24h13l17 26 17-26h13v10L52 70h-4L20 34z" />
        <rect x="20" y="34" width="13" height="42" />
        {/* asta derecha perforada como tira de película */}
        <path d="M67 34h13v42H67z" />
      </g>
      <g fill="currentColor">
        <rect x="70.5" y="39" width="6" height="6" />
        <rect x="70.5" y="49" width="6" height="6" />
        <rect x="70.5" y="59" width="6" height="6" />
        <rect x="70.5" y="69" width="6" height="4" />
      </g>
    </svg>
  );
}
