import type { ProductId } from "@/data/homun-content";

const BLOB_PATH =
  "M50 12C74 10 90 28 88 52C86 76 70 90 48 88C26 86 10 72 12 50C14 28 28 14 50 12Z";

export function ProductMascot({
  product,
  size = 24,
  animated = false,
}: {
  product: ProductId;
  size?: number;
  animated?: boolean;
}) {
  const fillVar =
    product === "homun"
      ? "var(--brand-homun-bright)"
      : product === "engramma"
        ? "var(--brand-engramma)"
        : "var(--brand-totum-bright)";
  const eyeColor = "var(--background)";
  const label = product === "homun" ? "Homun" : product === "engramma" ? "Engramma" : "Totum";

  return (
    <svg
      aria-label={label}
      className={animated ? "mascot-float shrink-0" : "shrink-0"}
      data-mascot=""
      data-product={product}
      height={size}
      role="img"
      viewBox="8 6 86 88"
      width={size}
    >
      <path d={BLOB_PATH} fill={fillVar} />
      {product === "engramma" ? (
        <path
          d="M33 50Q39.5 58 46 50M54 50Q60.5 58 67 50"
          fill="none"
          stroke={eyeColor}
          strokeLinecap="round"
          strokeWidth="5"
        />
      ) : (
        <g fill={eyeColor}>
          <rect height="20" rx="4.5" width="9" x="35" y="38" />
          <rect height="20" rx="4.5" width="9" x="56" y="38" />
        </g>
      )}
    </svg>
  );
}

export function CoordinatorMascot({ size = 28 }: { size?: number }) {
  return (
    <svg aria-hidden="true" className="shrink-0" height={size} viewBox="0 0 100 100" width={size}>
      <path d="M32 34 C26 20 28 10 34 8 C40 10 42 22 40 32Z" fill="var(--brand-homun-bright)" />
      <path d="M68 34 C74 20 72 10 66 8 C60 10 58 22 60 32Z" fill="var(--brand-homun-bright)" />
      <path
        d="M50 28 C72 28 84 44 82 62 C80 80 66 88 50 88 C34 88 20 80 18 62 C16 44 28 28 50 28Z"
        fill="var(--brand-homun-bright)"
      />
      <g fill="var(--background)">
        <rect height="14" rx="3.5" width="7" x="38.5" y="49" />
        <rect height="14" rx="3.5" width="7" x="54.5" y="49" />
      </g>
    </svg>
  );
}

export function AccountBotMascot({ size = 26 }: { size?: number }) {
  return (
    <svg aria-hidden="true" className="shrink-0" height={size} viewBox="8 6 86 88" width={size}>
      <path d={BLOB_PATH} fill="var(--brand-account)" />
      <g fill="var(--background)">
        <rect height="16" rx="4" width="8" x="35" y="41" />
        <rect height="16" rx="4" width="8" x="57" y="41" />
      </g>
    </svg>
  );
}
