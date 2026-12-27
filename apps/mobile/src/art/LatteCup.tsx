import React, { memo, useId } from 'react';
import Svg, { Circle, Defs, Ellipse, G, Path, RadialGradient, Stop } from 'react-native-svg';
import type { DemoStepId, GuideMark } from '@/lib/latteDemo';
import { PATH_SCALE } from '@/lib/latteFluid';

/** Cores do guia, por cima do café e do leite. */
const MARK = '#E4793A';
const MARK_EDGE = '#FFFFFF';

export type Guide = {
  /** o desenho pronto, que aparece como uma sombra cheia embaixo do leite */
  shape: string;
  marks: GuideMark[];
  /** o gesto da vez fica aceso; os outros, apagados */
  step: DemoStepId | null;
};

const pathOf = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(3)} ${p.y.toFixed(3)}`).join('');

/** Um gesto do guia: disco cheio onde se segura o dedo, linha com seta por onde ele anda. */
function Mark({ mark, on }: { mark: GuideMark; on: boolean }) {
  const opacity = on ? 1 : 0.3;
  if (mark.kind === 'hold')
    return (
      <G opacity={opacity}>
        <Circle cx={mark.at.x} cy={mark.at.y} r="0.15" fill={MARK} opacity={0.35} />
        <Circle cx={mark.at.x} cy={mark.at.y} r="0.075" fill={MARK} stroke={MARK_EDGE} strokeWidth="0.018" />
      </G>
    );
  const end = mark.path[mark.path.length - 1];
  const d = pathOf(mark.path);
  return (
    <G opacity={opacity}>
      <Path d={d} fill="none" stroke={MARK_EDGE} strokeWidth="0.058" strokeLinecap="round" strokeLinejoin="round" />
      <Path d={d} fill="none" stroke={MARK} strokeWidth="0.032" strokeLinecap="round" strokeLinejoin="round" />
      {mark.kind === 'pull' ? (
        <Path d={`M${end.x - 0.08} ${end.y - 0.08}L${end.x} ${end.y + 0.05}L${end.x + 0.08} ${end.y - 0.08}Z`} fill={MARK} stroke={MARK_EDGE} strokeWidth="0.018" strokeLinejoin="round" />
      ) : null}
    </G>
  );
}

/** O leite: uma borda caramelo, onde ele se mistura ao café, e o branco por cima. */
const Milk = memo(function Milk({ d, fill }: { d: string; fill: string }) {
  return (
    <G scale={1 / PATH_SCALE}>
      <Path d={d} fill="none" stroke="#A8703F" strokeWidth="44" strokeLinejoin="round" opacity={0.45} />
      <Path d={d} fill="none" stroke="#D3A673" strokeWidth="18" strokeLinejoin="round" />
      <Path d={d} fill={fill} />
    </G>
  );
});

/**
 * Copo de café visto de cima, com o leite (caminho SVG em milésimos, veja PATH_SCALE) e, se pedido, o guia do gesto.
 * O café tem raio 1. `spout` marca o bico da jarra (no tutorial acompanhado, onde o leite está caindo agora).
 */
export function LatteCup({ size, milk, guide, spout }: { size: number; milk: string; guide?: Guide; spout?: { x: number; y: number } | null }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <Svg width={size} height={size} viewBox="-1.3 -1.3 2.6 2.6" pointerEvents="none">
      <Defs>
        <RadialGradient id={`${u}cof`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#8A5530" />
          <Stop offset="0.6" stopColor="#7A4726" />
          <Stop offset="0.88" stopColor="#653819" />
          <Stop offset="1" stopColor="#432310" />
        </RadialGradient>
        <RadialGradient id={`${u}rim`} cx="0" cy="0" r="1.14" gradientUnits="userSpaceOnUse">
          <Stop offset="0.87" stopColor="#CFC1AD" />
          <Stop offset="0.91" stopColor="#F4EDE2" />
          <Stop offset="0.97" stopColor="#FFFBF4" />
          <Stop offset="1" stopColor="#DCD0BE" />
        </RadialGradient>
        <RadialGradient id={`${u}milk`} cx="-250" cy="-350" r="1300" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#FFFDF8" />
          <Stop offset="0.6" stopColor="#FBF3E4" />
          <Stop offset="1" stopColor="#EFDFC5" />
        </RadialGradient>
      </Defs>
      <Ellipse cx="0.04" cy="0.06" rx="1.22" ry="1.22" fill="#000" opacity={0.12} />
      <Path d="M 1.08 -0.26 C 1.29 -0.28 1.29 0.28 1.08 0.26" fill="none" stroke="#D9CDBB" strokeWidth="0.1" strokeLinecap="round" />
      <Circle cx="0" cy="0" r="1.14" fill={`url(#${u}rim)`} />
      <Circle cx="0" cy="0" r="1" fill={`url(#${u}cof)`} />
      <Circle cx="0" cy="0" r="0.975" fill="none" stroke="#B07A4A" strokeWidth="0.035" opacity={0.55} />
      {guide ? (
        <G opacity={0.26} scale={1 / PATH_SCALE}>
          <Path d={guide.shape} fill="#FBF3E4" />
        </G>
      ) : null}
      {milk ? <Milk d={milk} fill={`url(#${u}milk)`} /> : null}
      {/* Brilho da superfície: o café e o leite são o mesmo líquido. */}
      <Path d="M -0.8 -0.36 A 0.88 0.88 0 0 1 -0.3 -0.83" fill="none" stroke="#FFFFFF" strokeWidth="0.05" strokeLinecap="round" opacity={0.22} />
      {guide ? guide.marks.map((m, i) => <Mark key={i} mark={m} on={guide.step !== null && m.steps.includes(guide.step)} />) : null}
      {spout ? (
        <>
          <Circle cx={spout.x + 0.03} cy={spout.y + 0.04} r="0.1" fill="#000" opacity={0.18} />
          <Circle cx={spout.x} cy={spout.y} r="0.1" fill="none" stroke="#5A3216" strokeWidth="0.045" opacity={0.7} />
          <Circle cx={spout.x} cy={spout.y} r="0.1" fill="none" stroke="#FFFFFF" strokeWidth="0.025" />
          <Circle cx={spout.x} cy={spout.y} r="0.035" fill="#FFFFFF" stroke="#5A3216" strokeWidth="0.012" />
        </>
      ) : null}
    </Svg>
  );
}
