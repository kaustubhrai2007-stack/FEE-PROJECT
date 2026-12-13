import { CLUBS, KEYS } from '../data/campusData';

export const S = {
  get: (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};

export const grad = (h) =>
  `linear-gradient(135deg,hsl(${h} 65% 32%),hsl(${(h + 35) % 360} 75% 14%))`;

export const dt = (s) => {
  const d = new Date(s + 'T00:00');
  return {
    d: String(d.getDate()).padStart(2, '0'),
    m: d.toLocaleString('en', { month: 'short' }),
    past: d < new Date(new Date().toDateString()),
  };
};

export const clubOf = (id) => CLUBS.find((c) => c.id === id);

export const banner = (c, wide) => {
  const W = wide ? 1600 : 800;
  const H = 400;
  const w = c.n.replace(/&/g, '').split(' ')[0].toUpperCase();
  const fs = Math.min(wide ? 300 : 220, (W * 0.66) / (w.length * 0.62));
  const k = `hsl(${c.h} 70% 36%)`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${c.h} 20% 94%)'/><stop offset='1' stop-color='hsl(${c.h} 35% 68%)'/></linearGradient></defs><rect width='${W}' height='${H}' fill='url(#g)'/><g fill='${k}' opacity='.28'><polygon points='0,50 170,0 215,0 0,105'/><polygon points='0,135 95,85 120,85 0,170'/></g><text x='${W * 0.04}' y='${H * 0.64}' font-family='Impact,Arial Black,sans-serif' font-style='italic' font-weight='900' font-size='${fs}' fill='${k}' opacity='.92' transform='skewX(-8)'>${w}</text><text x='${W * 0.84}' y='${H * 0.74}' font-size='${wide ? 260 : 190}' text-anchor='middle'>${c.i}</text></svg>`;
  return `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}')`;
};

export const bgStyle = (c, wide) => ({
  backgroundImage: `url('/images/${c.id}.jpg'),${banner(c, wide)}`,
});

export const tid = (u, e) =>
  'CC-' +
  [...(u.email + e.id)]
    .reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
    .toString(36)
    .toUpperCase();

export const tp = (e, add = 0) => {
  const m = e.time.match(/(\d+):(\d+)\s*(AM|PM)/i);
  const d = new Date(e.date + 'T00:00');
  const z = (n) => String(n).padStart(2, '0');
  d.setHours((+m[1] % 12) + (/pm/i.test(m[3]) ? 12 : 0) + add, +m[2]);
  return (
    d.getFullYear() +
    z(d.getMonth() + 1) +
    z(d.getDate()) +
    'T' +
    z(d.getHours()) +
    z(d.getMinutes()) +
    '00'
  );
};

export function recommend(txt) {
  const T = [
    ...new Set(
      txt
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((t) => t.length > 1),
    ),
  ];
  return CLUBS.map((c) => {
    const kw = (KEYS[c.id] + ' ' + c.cat + ' ' + c.n).toLowerCase().split(/\s+/);
    const hit = T.filter((t) =>
      kw.some(
        (k) => k === t || (t.length > 3 && k.length > 3 && (k.startsWith(t) || t.startsWith(k))),
      ),
    );
    return { c, hit, s: hit.length };
  })
    .filter((r) => r.s)
    .sort((x, y) => y.s - x.s || y.c.m - x.c.m)
    .slice(0, 4);
}
