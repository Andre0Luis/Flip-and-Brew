// O leite como fluido: manchas (polígonos fechados) que se empurram e se arrastam, como no copo de verdade.
// Funções puras, sem React. A conta é a do papel marmorizado: cada gota abre espaço e desloca tudo em volta
// sem mudar a área do que já estava lá. É daí que saem o recorte do coração, as camadas da tulipa e as folhas da rosetta.

/** Uma mancha de leite: contorno fechado, com x e y alternados. */
export type Blob = number[];

/** Aresta maior que isto ganha um ponto no meio; menor que MIN_EDGE perde um. */
const MAX_EDGE = 0.045;
const MIN_EDGE = 0.018;
/** O leite não passa daqui (a borda do café tem raio 1). */
const WALL = 0.975;

/** O ponto está dentro da mancha? */
export function inside(b: Blob, x: number, y: number): boolean {
  let hit = false;
  for (let i = 0, j = b.length - 2; i < b.length; j = i, i += 2) {
    if (b[i + 1] > y !== b[j + 1] > y && x < ((b[j] - b[i]) * (y - b[i + 1])) / (b[j + 1] - b[i + 1]) + b[i]) hit = !hit;
  }
  return hit;
}

export function circle(x: number, y: number, r: number): Blob {
  const n = Math.max(10, Math.ceil((2 * Math.PI * r) / 0.03));
  const b: Blob = [];
  for (let i = 0; i < n; i++) b.push(x + r * Math.cos((i / n) * 2 * Math.PI), y + r * Math.sin((i / n) * 2 * Math.PI));
  return b;
}

/**
 * Cai uma gota de raio r em (x, y). O que já está no copo abre espaço; se a gota cai no café, nasce uma mancha nova.
 * O nível sobe junto, então tudo encolhe um pouco em direção ao centro e o leite nunca passa da borda.
 */
export function drop(blobs: Blob[], x: number, y: number, r: number): void {
  const fresh = !blobs.some((b) => inside(b, x, y));
  const r2 = r * r;
  const level = 1 / Math.sqrt(1 + r2);
  if (fresh) blobs.push(circle(x, y, r));
  const moved = fresh ? blobs.length - 1 : blobs.length;
  for (let k = 0; k < blobs.length; k++) {
    const b = blobs[k];
    for (let i = 0; i < b.length; i += 2) {
      const dx = b[i] - x, dy = b[i + 1] - y;
      const s = k < moved ? Math.sqrt(1 + r2 / (dx * dx + dy * dy + 1e-6)) : 1;
      b[i] = (x + dx * s) * level;
      b[i + 1] = (y + dy * s) * level;
    }
  }
}

/** Arrasta o que está perto de (x, y) por (mx, my). Longe do ponto o fluido volta pelos lados, por isso a área se mantém. */
export function drag(blobs: Blob[], x: number, y: number, mx: number, my: number, reach: number): void {
  const s2 = reach * reach;
  for (const b of blobs)
    for (let i = 0; i < b.length; i += 2) {
      const dx = b[i] - x, dy = b[i + 1] - y;
      const d2 = dx * dx + dy * dy;
      if (d2 > s2 * 14) continue;
      const g = Math.exp(-d2 / (2 * s2));
      // Derivada de uma função de corrente: divergência zero.
      const cross = (mx * dy - my * dx) / s2;
      b[i] += g * (mx - cross * dy);
      b[i + 1] += g * (my + cross * dx);
    }
}

/** Mantém o contorno liso depois de esticar e segura o leite dentro do copo. Perto do bico (sx, sy) os pontos ficam mais juntos, para a mancha crescer inteira. */
export function tidy(blobs: Blob[], sx: number, sy: number): void {
  for (let k = 0; k < blobs.length; k++) {
    const b = blobs[k];
    const out: Blob = [];
    for (let i = 0; i < b.length; i += 2) {
      let x = b[i], y = b[i + 1];
      const d = Math.hypot(x, y);
      if (d > WALL) {
        x *= WALL / d;
        y *= WALL / d;
      }
      const n = out.length;
      if (n) {
        const px = out[n - 2], py = out[n - 1];
        const e = Math.hypot(x - px, y - py);
        const near = Math.abs(x - sx) < 0.07 && Math.abs(y - sy) < 0.07;
        if (e < (near ? MIN_EDGE / 3 : MIN_EDGE) && b.length > 24) continue;
        const cuts = Math.min(6, Math.floor(e / (near ? MAX_EDGE / 4 : MAX_EDGE)));
        for (let c = 1; c <= cuts; c++) out.push(px + ((x - px) * c) / (cuts + 1), py + ((y - py) * c) / (cuts + 1));
      }
      out.push(x, y);
    }
    if (out.length >= 6) blobs[k] = out;
  }
}

/** Unidades do caminho por unidade do copo: os números saem inteiros e curtos, porque o caminho é refeito a cada quadro. */
export const PATH_SCALE = 1000;

/** Caminho SVG de todas as manchas (em milésimos, veja PATH_SCALE), com curvas passando pelo meio de cada aresta. */
export function blobsPath(blobs: Blob[]): string {
  let d = '';
  const f = (v: number) => Math.round(v * PATH_SCALE);
  for (const b of blobs) {
    const n = b.length;
    let px = f((b[n - 2] + b[0]) / 2), py = f((b[n - 1] + b[1]) / 2);
    d += `M${px} ${py}`;
    for (let i = 0; i < n; i += 2) {
      const j = (i + 2) % n;
      const ex = f((b[i] + b[j]) / 2), ey = f((b[i + 1] + b[j + 1]) / 2);
      d += `q${f(b[i]) - px} ${f(b[i + 1]) - py} ${ex - px} ${ey - py}`;
      px = ex;
      py = ey;
    }
    d += 'Z';
  }
  return d;
}
