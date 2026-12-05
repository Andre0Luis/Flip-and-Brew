import test from 'node:test';
import assert from 'node:assert/strict';
import { beansSvg, coinSvg, cupSvg, dotsSvg, flameSvg, logoSvg, ringSvg, weekSvg } from './widgetArt';

const days = Array.from({ length: 7 }, (_, i) => ({ label: 'S', pct: i * 20, streak: i % 2 === 0, today: i === 6 }));

test('todo desenho é um SVG fechado e sem números quebrados', () => {
  const all = [logoSvg(), coinSvg(), cupSvg(0, false), cupSvg(55, true), ringSvg(0), ringSvg(42), ringSvg(180), flameSvg(true), flameSvg(false), beansSvg(2, 3), beansSvg(0, 0), weekSvg(days, 200, 60), dotsSvg(days, 200), cupSvg(Number.NaN, false), weekSvg([], 0, 0)];
  for (const s of all) {
    assert.match(s, /^<svg [^>]*viewBox="0 0 \d+ \d+"/);
    assert.ok(s.endsWith('</svg>'));
    assert.doesNotMatch(s, /NaN|Infinity|undefined/);
  }
});

test('a xícara vazia não tem café e o anel cheio vira um visto', () => {
  assert.doesNotMatch(cupSvg(0, false), /url\(#liquid\)/);
  assert.match(cupSvg(10, false), /url\(#liquid\)/);
  assert.match(ringSvg(42), />42%</);
  assert.doesNotMatch(ringSvg(100), /%</);
});

test('um grão por missão e uma barra por dia', () => {
  assert.equal(beansSvg(1, 3).match(/<ellipse/g)?.length, 3);
  assert.equal(weekSvg(days, 200, 60).match(/<rect/g)?.length, 7);
  assert.equal(dotsSvg(days, 200).match(/<circle/g)?.length, 7);
});
