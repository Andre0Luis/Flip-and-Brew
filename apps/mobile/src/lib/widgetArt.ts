// Os desenhos dos widgets do Android, em SVG. Só texto: o widget roda fora do app, sem o tema nem as ilustrações de `src/art`.

export const WIDGET_COLORS = {
  top: '#3A2417',
  bottom: '#140D09',
  panel: '#2E1F16',
  fg: '#F6EEE1',
  muted: '#B9A491',
  accent: '#E0B25E',
  track: '#46322A',
} as const;

const C = WIDGET_COLORS;
const clamp = (n: number) => Math.max(0, Math.min(100, Number.isFinite(n) ? n : 0));
const f = (n: number) => String(Math.round(n * 100) / 100);
const svg = (w: number, h: number, body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;

/** A marca no cabeçalho: uma xícara pequena. */
export const logoSvg = () =>
  svg(24, 24, `<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z" fill="${C.accent}"/><path d="M17 10h1.5a3 3 0 0 1 0 6H16" fill="none" stroke="${C.accent}" stroke-width="2"/><path d="M8 2.5c-1.5 1.5 1.5 2.5 0 4M13 2.5c-1.5 1.5 1.5 2.5 0 4" fill="none" stroke="${C.muted}" stroke-width="1.5" stroke-linecap="round"/>`);

/** A xícara enchendo. Com `steam`, sai vapor (copo em andamento). */
export function cupSvg(percent: number, steam: boolean): string {
  const p = clamp(percent) / 100;
  const bottom = 90;
  const top = 34;
  const level = bottom - (bottom - top) * p;
  const cup = 'M16 30H72L66 80Q64 91 53 91H35Q24 91 22 80Z';
  const vapor = steam
    ? `<path d="M32 22C26 16 38 12 32 5M45 22C39 16 51 11 45 3M58 22C52 16 64 12 58 5" fill="none" stroke="${C.fg}" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round"/>`
    : '';
  const coffee = p > 0 ? `<rect x="0" y="${f(level)}" width="100" height="${f(100 - level)}" fill="url(#liquid)"/><rect x="0" y="${f(level)}" width="100" height="5" fill="#D9A66B"/>` : '';
  return svg(
    100,
    100,
    `<defs><linearGradient id="liquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9672F"/><stop offset="1" stop-color="#4F2A13"/></linearGradient><clipPath id="inside"><path d="${cup}"/></clipPath></defs>` +
      vapor +
      `<path d="M71 42C94 40 92 68 66 68" fill="none" stroke="${C.fg}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="${cup}" fill="${C.panel}"/><g clip-path="url(#inside)">${coffee}</g>` +
      `<path d="${cup}" fill="none" stroke="${C.fg}" stroke-width="4" stroke-linejoin="round"/>` +
      `<path d="M14 96H76" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>`,
  );
}

/** O anel da meta do dia, com a porcentagem no meio. */
export function ringSvg(percent: number): string {
  const p = clamp(percent);
  const r = 40;
  const len = 2 * Math.PI * r;
  const arc = p > 0 ? `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${C.accent}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${f((len * p) / 100)} ${f(len)}" transform="rotate(-90 50 50)"/>` : '';
  const done = p >= 100;
  return svg(
    100,
    100,
    `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${C.track}" stroke-width="11"/>${arc}` +
      (done
        ? `<path d="M33 51L45 63L68 39" fill="none" stroke="${C.fg}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`
        : `<text x="50" y="58" text-anchor="middle" font-size="23" font-weight="bold" fill="${C.fg}">${Math.round(p)}%</text>`),
  );
}

/** A chama da sequência: acesa quando há dias seguidos. */
export function flameSvg(lit: boolean): string {
  const outer = lit ? 'url(#fire)' : C.track;
  const inner = lit ? '#FFE3A3' : C.panel;
  return svg(
    64,
    64,
    `<defs><linearGradient id="fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4C45C"/><stop offset="1" stop-color="#C8561F"/></linearGradient></defs>` +
      `<path d="M33 3C36 16 52 22 52 40A20 20 0 0 1 12 40C12 31 17 25 22 21C22 28 25 31 29 32C25 21 27 11 33 3Z" fill="${outer}"/>` +
      `<path d="M32 34C38 40 42 43 42 49A10 10 0 0 1 22 49C22 43 28 41 32 34Z" fill="${inner}"/>`,
  );
}

export const coinSvg = () =>
  svg(24, 24, `<circle cx="12" cy="12" r="11" fill="${C.accent}"/><circle cx="12" cy="12" r="7.5" fill="none" stroke="#8A5F1F" stroke-width="1.5"/><path d="M12 7.5c3 3 3 6 0 9c-3-3-3-6 0-9z" fill="#8A5F1F"/>`);

/** Um grão de café por missão: cheio quando a missão foi cumprida. */
export function beansSvg(done: number, total: number): string {
  const n = Math.max(1, total);
  const bean = (i: number) => {
    const on = i < done;
    return (
      `<g transform="translate(${i * 40 + 20} 24) rotate(35)"><ellipse rx="13" ry="18" fill="${on ? '#B8782E' : C.panel}" stroke="${on ? C.accent : C.track}" stroke-width="2.5"/>` +
      `<path d="M0-15C-7-7 7 7 0 15" fill="none" stroke="${on ? '#4F2A13' : C.track}" stroke-width="3" stroke-linecap="round"/></g>`
    );
  };
  return svg(n * 40, 48, Array.from({ length: n }, (_, i) => bean(i)).join(''));
}

/** As barras dos últimos 7 dias, com a inicial de cada um. Hoje fica em destaque. */
export function weekSvg(days: { label: string; pct: number; today: boolean }[], width: number, height: number): string {
  const w = Math.max(70, Math.round(width));
  const h = Math.max(30, Math.round(height));
  const slot = w / Math.max(1, days.length);
  const bar = Math.min(18, slot * 0.55);
  const room = h - 15;
  const body = days
    .map((d, i) => {
      const x = slot * i + (slot - bar) / 2;
      const tall = Math.max(bar / 2, (room * clamp(d.pct)) / 100);
      const fill = d.today ? C.accent : d.pct > 0 ? '#8D6038' : C.track;
      return (
        `<rect x="${f(x)}" y="${f(room - tall)}" width="${f(bar)}" height="${f(tall)}" rx="${f(bar / 4)}" fill="${fill}"/>` +
        `<text x="${f(x + bar / 2)}" y="${h - 2}" text-anchor="middle" font-size="10" fill="${d.today ? C.accent : C.muted}">${d.label}</text>`
      );
    })
    .join('');
  return svg(w, h, body);
}

/** Pontos da sequência: um por dia, cheio quando o dia teve copo suficiente. */
export function dotsSvg(days: { label: string; streak: boolean; today: boolean }[], width: number): string {
  const w = Math.max(70, Math.round(width));
  const slot = w / Math.max(1, days.length);
  const r = Math.min(7, slot * 0.32);
  const body = days
    .map((d, i) => {
      const cx = f(slot * i + slot / 2);
      return (
        `<circle cx="${cx}" cy="9" r="${f(r)}" fill="${d.streak ? C.accent : C.panel}" stroke="${d.streak || d.today ? C.accent : C.track}" stroke-width="1.5"/>` +
        `<text x="${cx}" y="29" text-anchor="middle" font-size="10" fill="${d.today ? C.accent : C.muted}">${d.label}</text>`
      );
    })
    .join('');
  return svg(w, 32, body);
}
