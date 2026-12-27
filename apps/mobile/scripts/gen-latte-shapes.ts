// Gera src/data/latteShapes.ts: o desenho pronto de cada tutorial de latte art, tirado do próprio simulador.
// Rode `npm run latte:shapes` depois de mexer em src/lib/latte.ts, latteFluid.ts ou latteDemo.ts (um teste confere).
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PATTERNS } from '../src/lib/latte';
import { buildDemo } from '../src/lib/latteDemo';

const lines = PATTERNS.map((p) => {
  const d = buildDemo(p);
  return `  ${p}: '${d.at(d.samples.length - 1).milk}',`;
});
writeFileSync(
  resolve('src', 'data', 'latteShapes.ts'),
  `// GERADO por \`npm run latte:shapes\` (scripts/gen-latte-shapes.ts). Não edite à mão.\nimport type { PatternId } from '@/lib/latte';\n\n/** O desenho pronto do exemplo, em milésimos do copo: abre na hora, sem refazer a conta do leite. */\nexport const LATTE_SHAPES: Record<PatternId, string> = {\n${lines.join('\n')}\n};\n`,
);
