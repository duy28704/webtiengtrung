import type { HanziStructureCode } from '../types';

interface StructureDiagramProps {
  code: HanziStructureCode;
  size?: number;
  active?: boolean;
  className?: string;
}

/**
 * Crisp inline SVG schematics for all 12+1 Chinese character structure types.
 */
export function StructureDiagramSVG({
  code,
  size = 44,
  active = false,
  className = '',
}: StructureDiagramProps) {
  const c1 = active ? 'var(--color-cinnabar, #C83E2B)' : '#C83E2B';
  const c2 = active ? 'var(--color-indigo, #3B5B92)' : '#4A6FA5';
  const c3 = active ? 'var(--color-jade, #2A7F62)' : '#2A7F62';
  const stroke = 'currentColor';
  const fillSoft = (color: string, opacity = 0.24) => ({ fill: color, fillOpacity: opacity, stroke: color, strokeWidth: 1.5 });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="2" y="2" width="44" height="44" rx="6" fill="none" stroke={stroke} strokeOpacity="0.22" strokeWidth="1.4" />
      <line x1="24" y1="2" x2="24" y2="46" stroke={stroke} strokeOpacity="0.1" strokeDasharray="2 2" />
      <line x1="2" y1="24" x2="46" y2="24" stroke={stroke} strokeOpacity="0.1" strokeDasharray="2 2" />

      {code === 'single' && <rect x="9" y="9" width="30" height="30" rx="4" {...fillSoft(c1, 0.22)} />}

      {code === 'lr' && (
        <>
          <rect x="6" y="7" width="14" height="34" rx="3" {...fillSoft(c1, 0.28)} />
          <rect x="23" y="7" width="19" height="34" rx="3" {...fillSoft(c2, 0.22)} />
        </>
      )}

      {code === 'tb' && (
        <>
          <rect x="7" y="6" width="34" height="15" rx="3" {...fillSoft(c1, 0.28)} />
          <rect x="7" y="24" width="34" height="18" rx="3" {...fillSoft(c2, 0.22)} />
        </>
      )}

      {code === 'lmr' && (
        <>
          <rect x="5" y="7" width="11" height="34" rx="2.5" {...fillSoft(c1, 0.28)} />
          <rect x="18.5" y="7" width="11" height="34" rx="2.5" {...fillSoft(c3, 0.25)} />
          <rect x="32" y="7" width="11" height="34" rx="2.5" {...fillSoft(c2, 0.22)} />
        </>
      )}

      {code === 'tmb' && (
        <>
          <rect x="7" y="5" width="34" height="11" rx="2.5" {...fillSoft(c1, 0.28)} />
          <rect x="7" y="18.5" width="34" height="11" rx="2.5" {...fillSoft(c3, 0.25)} />
          <rect x="7" y="32" width="34" height="11" rx="2.5" {...fillSoft(c2, 0.22)} />
        </>
      )}

      {code === 'full' && (
        <>
          <rect x="6" y="6" width="36" height="36" rx="4" {...fillSoft(c1, 0.16)} strokeWidth="2.2" />
          <rect x="14" y="14" width="20" height="20" rx="3" {...fillSoft(c2, 0.3)} />
        </>
      )}

      {code === 'sur_t' && (
        <>
          <path
            d="M 7 41 L 7 7 L 41 7 L 41 41 L 34 41 L 34 14 L 14 14 L 14 41 Z"
            {...fillSoft(c1, 0.26)}
          />
          <rect x="17" y="18" width="14" height="21" rx="2.5" {...fillSoft(c2, 0.28)} />
        </>
      )}

      {code === 'sur_b' && (
        <>
          <path
            d="M 7 7 L 14 7 L 14 34 L 34 34 L 34 7 L 41 7 L 41 41 L 7 41 Z"
            {...fillSoft(c1, 0.26)}
          />
          <rect x="17" y="9" width="14" height="22" rx="2.5" {...fillSoft(c2, 0.28)} />
        </>
      )}

      {code === 'sur_l' && (
        <>
          <path
            d="M 41 7 L 7 7 L 7 41 L 41 41 L 41 34 L 14 34 L 14 14 L 41 14 Z"
            {...fillSoft(c1, 0.26)}
          />
          <rect x="18" y="17" width="21" height="14" rx="2.5" {...fillSoft(c2, 0.28)} />
        </>
      )}

      {code === 'sur_tl' && (
        <>
          <path
            d="M 7 41 L 7 7 L 41 7 L 41 14 L 14 14 L 14 41 Z"
            {...fillSoft(c1, 0.28)}
          />
          <rect x="18" y="18" width="22" height="22" rx="3" {...fillSoft(c2, 0.26)} />
        </>
      )}

      {code === 'sur_tr' && (
        <>
          <path
            d="M 7 7 L 41 7 L 41 41 L 34 41 L 34 14 L 7 14 Z"
            {...fillSoft(c1, 0.28)}
          />
          <rect x="8" y="18" width="22" height="22" rx="3" {...fillSoft(c2, 0.26)} />
        </>
      )}

      {code === 'sur_bl' && (
        <>
          <path
            d="M 7 7 L 14 7 L 14 34 L 41 34 L 41 41 L 7 41 Z"
            {...fillSoft(c1, 0.28)}
          />
          <rect x="18" y="8" width="22" height="22" rx="3" {...fillSoft(c2, 0.26)} />
        </>
      )}

      {code === 'ov' && (
        <>
          <rect x="8" y="8" width="23" height="23" rx="4" {...fillSoft(c1, 0.24)} />
          <rect x="17" y="17" width="23" height="23" rx="4" {...fillSoft(c2, 0.24)} />
        </>
      )}
    </svg>
  );
}

interface StrokeDiagramProps {
  path: string;
  startPoint: [number, number];
  endPoint: [number, number];
  size?: number;
}

/**
 * Crisp 64x64 stroke direction SVG with starting dot and arrowhead.
 */
export function StrokeDiagramSVG({ path, startPoint, endPoint, size = 60 }: StrokeDiagramProps) {
  const [sx, sy] = startPoint;
  const [ex, ey] = endPoint;
  const markerId = `arrow-${Math.round(sx)}-${Math.round(sy)}-${Math.round(ex)}-${Math.round(ey)}`;

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0" aria-hidden="true">
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B" />
        </marker>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="10" fill="var(--color-paper, #F8F4EC)" stroke="var(--color-line, #E6DEC8)" strokeWidth="1.5" />
      <line x1="32" y1="4" x2="32" y2="60" stroke="var(--grid-stroke, #D8CEB8)" strokeWidth="0.8" strokeDasharray="3 3" />
      <line x1="4" y1="32" x2="60" y2="32" stroke="var(--grid-stroke, #D8CEB8)" strokeWidth="0.8" strokeDasharray="3 3" />
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-ink"
      />
      <path
        d={path}
        fill="none"
        stroke="#C83E2B"
        strokeWidth="1.4"
        strokeDasharray="2 3"
        strokeOpacity="0.65"
        markerEnd={`url(#${markerId})`}
      />
      <circle cx={sx} cy={sy} r="3.6" fill="#C83E2B" />
      <circle cx={sx} cy={sy} r="1.4" fill="#FFFFFF" />
    </svg>
  );
}
