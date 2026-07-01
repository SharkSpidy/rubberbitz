import { Product } from '../data/products';

// Deterministic color/pattern per category to simulate product imagery
// using flat industrial-style SVG illustrations instead of photos.
const categoryVisuals: Record<string, { base: string; accent: string; pattern: 'sheet' | 'tube' | 'mat' | 'strip' | 'mould' }> = {
  'rubber-sheets': { base: '#2b2b2b', accent: '#e8a020', pattern: 'sheet' },
  'rubber-tubes': { base: '#2b2b2b', accent: '#4a90a4', pattern: 'tube' },
  'rubber-mats': { base: '#262626', accent: '#7a8450', pattern: 'mat' },
  'pvc-strip-curtains': { base: '#dfe6e3', accent: '#1a3a2a', pattern: 'strip' },
  'custom-rubber-strips': { base: '#2b2b2b', accent: '#c1542c', pattern: 'strip' },
  'rubber-gaskets-seals': { base: '#2b2b2b', accent: '#8a6d3b', pattern: 'mould' },
  'rubber-extrusions': { base: '#2b2b2b', accent: '#5a7d9a', pattern: 'tube' },
  'rubber-foam-pads': { base: '#333333', accent: '#9a7b4f', pattern: 'sheet' },
  'mouldings': { base: '#2b2b2b', accent: '#e8a020', pattern: 'mould' },
  'automotive-products': { base: '#1f1f1f', accent: '#b33a3a', pattern: 'mould' },
  'boat-window-rubber': { base: '#1a2b3a', accent: '#4a90a4', pattern: 'strip' },
};

export default function ProductSwatch({ product }: { product: Product }) {
  const visual = categoryVisuals[product.category] ?? {
    base: '#2b2b2b',
    accent: '#e8a020',
    pattern: 'sheet',
  };

  return (
    <svg viewBox="0 0 320 240" className="product-swatch" role="img" aria-label={product.name}>
      <rect width="320" height="240" fill={visual.base} />
      {visual.pattern === 'sheet' && (
        <g opacity="0.9">
          <rect x="30" y="50" width="260" height="140" rx="4" fill={visual.accent} opacity="0.18" />
          <rect x="30" y="50" width="260" height="140" rx="4" fill="none" stroke={visual.accent} strokeWidth="2" opacity="0.6" />
          {[1, 2, 3, 4].map((i) => (
            <line key={i} x1={30 + i * 52} y1="50" x2={30 + i * 52} y2="190" stroke={visual.accent} strokeWidth="1" opacity="0.25" />
          ))}
        </g>
      )}
      {visual.pattern === 'tube' && (
        <g opacity="0.9">
          <ellipse cx="160" cy="120" rx="95" ry="38" fill="none" stroke={visual.accent} strokeWidth="6" opacity="0.7" />
          <ellipse cx="160" cy="120" rx="95" ry="38" fill={visual.accent} opacity="0.1" />
          <ellipse cx="100" cy="120" rx="22" ry="38" fill="none" stroke={visual.accent} strokeWidth="3" opacity="0.5" />
        </g>
      )}
      {visual.pattern === 'mat' && (
        <g opacity="0.9">
          <rect x="40" y="60" width="240" height="120" rx="6" fill={visual.accent} opacity="0.15" />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 9 }).map((_, c) => (
              <circle key={`${r}-${c}`} cx={55 + c * 26} cy={75 + r * 18} r="3" fill={visual.accent} opacity="0.4" />
            ))
          )}
        </g>
      )}
      {visual.pattern === 'strip' && (
        <g opacity="0.9">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={35 + i * 42} y="45" width="28" height="150" rx="3" fill={visual.accent} opacity={i % 2 === 0 ? 0.35 : 0.18} />
          ))}
        </g>
      )}
      {visual.pattern === 'mould' && (
        <g opacity="0.9">
          <circle cx="160" cy="120" r="65" fill="none" stroke={visual.accent} strokeWidth="5" opacity="0.6" />
          <circle cx="160" cy="120" r="65" fill={visual.accent} opacity="0.12" />
          <circle cx="160" cy="120" r="22" fill="none" stroke={visual.accent} strokeWidth="3" opacity="0.5" />
        </g>
      )}
      <text
        x="160"
        y="222"
        textAnchor="middle"
        fontFamily="Barlow Condensed, sans-serif"
        fontSize="13"
        fontWeight="600"
        letterSpacing="1.5"
        fill={visual.accent}
        opacity="0.85"
      >
        {product.sku}
      </text>
    </svg>
  );
}
