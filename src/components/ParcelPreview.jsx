// ============================================================
// Parcel Reconstruction Workbench: animated workflow preview.
//
// Drawn from the workbench's own synthetic benchmark (Case A, docs/m6/examples in the parcel-reconstruction repository). The
// coordinates are computed here from the stated bearings and distances, not drawn by hand:
//   1. the description as written: six courses, misclosure 204.46 ft (the traverse does not close, so no closing line is drawn);
//   2. the investigation's top candidate: Course 5 read as S 89°50'02" W (a single "0" read as "8"), misclosure 0.087 ft,
//      supported by the description's own "parallel with Street A" statement;
//   3. technician review: the candidate stays PROPOSED and UNVERIFIED until a person decides.
// Reduced motion shows the final, labelled state.
// ============================================================

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const AS_WRITTEN = [
  ['S', 89, 50, 2, 'W', 140], ['N', 0, 36, 15, 'W', 162.72], ['N', 89, 47, 12, 'E', 299],
  ['S', 0, 38, 3, 'E', 77.97], ['S', 9, 50, 2, 'W', 159], ['S', 0, 38, 3, 'E', 85],
];
const CANDIDATE_5 = ['S', 89, 50, 2, 'W', 159];

function traverse(calls) {
  let x = 0, y = 0; const pts = [[0, 0]];
  for (const [ns, d, m, s, ew, dist] of calls) {
    const t = (d + m / 60 + s / 3600) * Math.PI / 180;
    x += (ew === 'E' ? 1 : -1) * Math.sin(t) * dist; y += (ns === 'N' ? 1 : -1) * Math.cos(t) * dist;
    pts.push([x, y]);
  }
  return pts;
}
const ORIG = traverse(AS_WRITTEN);
const CAND = traverse([...AS_WRITTEN.slice(0, 4), CANDIDATE_5, AS_WRITTEN[5]]);
const mis = (p) => Math.hypot(p[p.length - 1][0], p[p.length - 1][1]);

// fit both traverses into the view (north up)
const all = [...ORIG, ...CAND];
const minX = Math.min(...all.map((p) => p[0])), maxX = Math.max(...all.map((p) => p[0]));
const minY = Math.min(...all.map((p) => p[1])), maxY = Math.max(...all.map((p) => p[1]));
const W = 420, H = 300, PAD = 34;
const k = Math.min((W - 2 * PAD) / (maxX - minX), (H - 2 * PAD - 20) / (maxY - minY));
const P = ([x, y]) => [PAD + (x - minX) * k, PAD + (maxY - y) * k];
const pathOf = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'} ${P(p)[0].toFixed(1)} ${P(p)[1].toFixed(1)}`).join(' ');

const STEPS = [
  { tag: 'AS WRITTEN', text: `Six courses drawn exactly as stated. Misclosure ${mis(ORIG).toFixed(2)} ft, so no closing line is drawn.` },
  { tag: 'INVESTIGATION', text: `Course 5 "S 09°50'02" W" read as "S 89°50'02" W": one digit. Misclosure ${mis(CAND).toFixed(3)} ft, and the stated parallel line agrees.` },
  { tag: 'TECHNICIAN REVIEW', text: 'The candidate stays PROPOSED and UNVERIFIED. The source is never changed. A person decides.' },
];

export default function ParcelPreview({ compact = false }) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(reduced ? 2 : 0);
  useEffect(() => {
    if (reduced) { setStep(2); return undefined; }
    const t = setInterval(() => setStep((s) => (s + 1) % 3), 3600);
    return () => clearInterval(t);
  }, [reduced]);
  const end = P(ORIG[ORIG.length - 1]), pob = P([0, 0]);
  return (
    <figure className={'prw' + (compact ? ' prw--compact' : '')} data-step={step} data-reduced={reduced ? 'true' : 'false'}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Synthetic legal description reconstructed as written, then the investigation's proposed one-digit correction that closes the boundary, held for technician review">
        <defs>
          <pattern id="prw-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" className="prw-gridline" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#prw-grid)" />
        <path d={pathOf(ORIG)} className="prw-orig" pathLength="1" />
        <line x1={end[0]} y1={end[1]} x2={pob[0]} y2={pob[1]} className="prw-gap" />
        <path d={pathOf(CAND.slice(4))} className="prw-cand" pathLength="1" />
        <circle cx={pob[0]} cy={pob[1]} r="4" className="prw-pob" />
        <text x={pob[0] + 8} y={pob[1] + 14} className="prw-t">POB</text>
        <text x={(end[0] + pob[0]) / 2 - 10} y={(end[1] + pob[1]) / 2 + 4} textAnchor="end" className="prw-t prw-gap-t">gap {mis(ORIG).toFixed(2)} ft</text>
        <text x={PAD} y={H - 10} className="prw-t prw-legend">
          <tspan className="prw-k-orig">━ as written</tspan>
          <tspan dx="14" className="prw-k-cand">╍ proposed, unverified</tspan>
        </text>
      </svg>
      <figcaption>
        <span className="prw-tag">{String(step + 1).padStart(2, '0')} · {STEPS[step].tag}</span>
        <span className="prw-text" aria-live="polite">{STEPS[step].text}</span>
        {!compact && <span className="prw-note">Synthetic benchmark from the workbench repository. Not a real parcel.</span>}
      </figcaption>
    </figure>
  );
}
