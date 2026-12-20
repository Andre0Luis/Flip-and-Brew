import React, { useId } from 'react';
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Stop } from 'react-native-svg';

/**
 * Copo de café visto de cima, com o leite (um caminho SVG) e, se pedido, o contorno-guia. Coordenadas: o café tem raio 1.
 * `spout` marca o bico da jarra (no tutorial acompanhado, onde o leite está caindo agora).
 */
export function LatteCup({ size, milk, guide, cut, spout }: { size: number; milk: string; guide?: string; cut?: string; spout?: { x: number; y: number } | null }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <Svg width={size} height={size} viewBox="-1.3 -1.3 2.6 2.6" pointerEvents="none">
      <Defs>
        <RadialGradient id={`${u}cof`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#7A4A2B" />
          <Stop offset="0.7" stopColor="#6B3F24" />
          <Stop offset="1" stopColor="#4B2A17" />
        </RadialGradient>
        <RadialGradient id={`${u}rim`} cx="0" cy="0" r="1.1" gradientUnits="userSpaceOnUse">
          <Stop offset="0.88" stopColor="#F1E9DD" />
          <Stop offset="1" stopColor="#D9CDBB" />
        </RadialGradient>
      </Defs>
      <Ellipse cx="0.04" cy="0.06" rx="1.22" ry="1.22" fill="#000" opacity={0.12} />
      <Circle cx="0" cy="0" r="1.14" fill={`url(#${u}rim)`} />
      <Path d="M 1.12 -0.3 C 1.42 -0.34 1.42 0.34 1.12 0.3" fill="none" stroke="#D9CDBB" strokeWidth="0.12" strokeLinecap="round" />
      <Circle cx="0" cy="0" r="1" fill={`url(#${u}cof)`} />
      <Circle cx="0" cy="0" r="0.985" fill="none" stroke="#9A6A45" strokeWidth="0.03" opacity={0.6} />
      {milk ? (
        <>
          <Path d={milk} fill="#E6D3B3" stroke="#E6D3B3" strokeWidth="0.05" opacity={0.55} />
          <Path d={milk} fill="#FBF5EA" />
        </>
      ) : null}
      {cut ? <Path d={cut} fill="none" stroke="#6B3F24" strokeWidth="0.026" strokeLinecap="round" strokeLinejoin="round" opacity={0.5} /> : null}
      {guide ? <Path d={guide} fill="none" stroke="#FFFFFF" strokeWidth="0.022" strokeDasharray="0.05 0.06" strokeLinecap="round" opacity={0.7} /> : null}
      {spout ? (
        <>
          <Circle cx={spout.x + 0.03} cy={spout.y + 0.04} r="0.1" fill="#000" opacity={0.18} />
          <Circle cx={spout.x} cy={spout.y} r="0.1" fill="none" stroke="#FFFFFF" strokeWidth="0.025" opacity={0.9} />
          <Circle cx={spout.x} cy={spout.y} r="0.035" fill="#FFFFFF" />
        </>
      ) : null}
    </Svg>
  );
}
