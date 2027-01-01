/**
 * Educational blade geometry. All functions work in millimetres:
 * y = height above the edge, returned value = full blade thickness at that height.
 */
export const grinds = ['flat', 'hollow', 'convex', 'scandi', 'saber', 'chisel']

const BEVEL = { scandi: 0.28, saber: 0.58, hollow: 0.72, chisel: 0.5 }
const BEHIND = { flat: 0.3, hollow: 0.22, convex: 0.55, scandi: 0, saber: 0.45, chisel: 0.3 }

export function thicknessAt (grind, y, { thickness, height, angle }) {
  const T = thickness
  const k = Math.min(1, Math.max(0, y / height))
  const edgeT = BEHIND[grind] ?? 0.35
  let t
  switch (grind) {
    case 'hollow': { const h = BEVEL.hollow; t = k < h ? edgeT + (T - edgeT) * Math.pow(k / h, 2.1) : T; break }
    case 'convex': t = edgeT + (T - edgeT) * Math.pow(Math.sin(Math.min(1, k / 0.92) * Math.PI / 2), 0.85); break
    case 'scandi': t = T * Math.min(1, k / BEVEL.scandi); break
    case 'saber': t = edgeT + (T - edgeT) * Math.min(1, k / BEVEL.saber); break
    case 'chisel': t = edgeT + (T - edgeT) * Math.min(1, k / BEVEL.chisel); break
    default: t = edgeT + (T - edgeT) * k
  }
  if (grind === 'scandi') return t
  const sides = grind === 'chisel' ? 1 : 2
  return Math.min(t, sides * y * Math.tan(angle * Math.PI / 180)) // the edge bevel itself
}

/** SVG path of a cross-section, edge pointing down. `xk` exaggerates width. */
export function sectionPath (grind, dims, { cx = 50, top = 10, scale = 4, xk = 5 } = {}) {
  const n = 90; const left = []; const right = []
  for (let i = 0; i <= n; i++) {
    const y = dims.height * Math.pow(i / n, 1.8)
    const t = thicknessAt(grind, y, dims)
    const py = top + (dims.height - y) * scale
    if (grind === 'chisel') {
      const half = dims.thickness / 2
      left.push([cx - half * scale * xk, py]); right.push([cx + (t - half) * scale * xk, py])
    } else { left.push([cx - t / 2 * scale * xk, py]); right.push([cx + t / 2 * scale * xk, py]) }
  }
  const pts = [...left.reverse(), ...right]
  return 'M' + pts.map(p => p.map(v => v.toFixed(2)).join(',')).join('L') + 'Z'
}

export function sectionArea (grind, dims) {
  let a = 0; const n = 200
  for (let i = 0; i < n; i++) a += thicknessAt(grind, (i + 0.5) / n * dims.height, dims) * dims.height / n
  return a
}

/** Blade outlines on a 300 × 90 grid; handle joins at x = 0, edge faces down. */
export const profiles = {
  drop: { d: 'M0 22 L150 22 C195 22 232 34 262 56 C232 72 190 74 140 74 L0 74 Z', tip: 'centred' },
  straight: { d: 'M0 22 L262 22 C250 50 220 74 170 74 L0 74 Z', tip: 'high' },
  clip: { d: 'M0 20 L160 20 C188 34 224 34 268 26 C250 58 214 76 160 76 L0 76 Z', tip: 'high' },
  trailing: { d: 'M0 30 L130 30 C180 29 224 18 260 2 C252 46 212 78 150 78 L0 76 Z', tip: 'raised' },
  sheepsfoot: { d: 'M0 18 L190 18 C228 20 248 46 254 74 L0 74 Z', tip: 'low' },
  french: { d: 'M0 14 L170 16 C220 20 258 40 284 62 C240 78 180 84 110 84 L0 84 Z', tip: 'centred' },
  spear: { d: 'M0 22 L150 22 C200 24 238 36 264 48 C238 60 200 72 150 74 L0 74 Z', tip: 'centred' },
  recurve: { d: 'M0 20 C90 10 190 26 276 40 C262 66 224 82 184 80 C130 76 90 58 0 66 Z', tip: 'centred' },
  wharncliffe: { d: 'M0 20 L160 20 L262 74 L0 74 Z', tip: 'low' },
  curved: { d: 'M0 24 C100 6 190 30 250 90 C190 68 110 50 0 70 Z', tip: 'low' }
}

/** Handle outlines on a 190 × 90 grid; the blade joins at x = 190. */
export const handles = {
  scales: 'M190 24 L190 72 C160 78 138 66 104 66 C74 66 54 80 26 80 C10 80 4 62 8 42 C12 26 30 22 60 24 C110 28 150 22 190 24 Z',
  eared: 'M190 26 L190 68 C150 66 110 64 76 66 C46 70 24 80 4 92 C14 66 16 58 24 48 C14 38 12 26 0 4 C26 18 50 26 80 28 C120 30 160 24 190 26 Z',
  wa: 'M190 30 L190 66 L10 72 C5 72 4 70 4 66 L4 30 C4 26 5 24 10 24 Z',
  barrel: 'M190 34 L190 62 C160 74 120 78 80 74 C50 72 30 74 14 72 C4 66 4 30 14 24 C34 22 56 24 84 20 C124 18 164 24 190 34 Z',
  guard: 'M190 30 L190 66 C164 74 132 72 104 68 C74 66 50 78 24 76 C8 72 6 26 22 22 C52 18 84 30 110 28 C140 24 166 22 190 30 Z',
  stick: 'M190 32 L190 64 L16 68 C6 66 6 30 16 28 Z'
}
export const handleMaterial = { walnut: 'walnut', olive: 'olive', horn: 'horn', antler: 'antler', micarta: 'micarta', stabilized: 'stab', g10: 'g10', carbon: 'carbon' }
