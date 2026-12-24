export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const quieto = matchMedia('(prefers-reduced-motion: reduce)');
export const num = (v, d = 1) => (+v.toFixed(d) || 0).toFixed(d).replace('-', '−').replace('.', ',');
