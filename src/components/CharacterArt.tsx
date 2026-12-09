import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import type { Role } from '../game/game-types';

export function CharacterArt({ role = 'police', size = 180 }: { role?: Role; size?: number }) {
  const police = role === 'police';
  const thief = role === 'thief';
  const king = role === 'king';
  const minister = role === 'minister';
  const main = thief ? '#FF6B6B' : king ? '#F5C451' : minister ? '#35C78A' : police ? '#58A6FF' : '#FFF7E5';
  return (
    <Svg width={size} height={size} viewBox="0 0 220 220">
      <Circle cx="110" cy="94" r="54" fill="#F0C6A4" />
      <Path d="M58 91c2-47 23-68 54-68 33 0 54 24 51 68-13-19-28-29-51-29-24 0-42 11-54 29z" fill={main} />
      {king && <Path d="M70 40l12-28 20 19 22-19 10 30z" fill="#F5C451" />}
      {police && <><Rect x="63" y="18" width="94" height="38" rx="18" fill="#3476B9" /><Rect x="106" y="22" width="8" height="30" rx="4" fill="#F5C451" /></>}
      {thief && <><Rect x="57" y="20" width="106" height="56" rx="28" fill="#202038" /><Path d="M57 46h106v17H57z" fill="#FF6B6B" /></>}
      {minister && <Path d="M58 48c12-35 91-35 104 0-31-18-73-18-104 0z" fill="#258B66" />}
      <Circle cx="87" cy="92" r="5" fill="#201A35" /><Circle cx="133" cy="92" r="5" fill="#201A35" />
      <Path d="M92 116c11 9 25 9 36 0" fill="none" stroke="#201A35" strokeWidth="5" strokeLinecap="round" />
      <Path d="M42 182c12-45 33-66 68-66s56 21 68 66z" fill={main} />
      <Rect x="96" y="116" width="28" height="72" rx="14" fill="#F0C6A4" />
      {thief && <Path d="M74 170h72v32H74z" fill="#5A2A5A" />}
      {police && <Circle cx="110" cy="163" r="14" fill="#F5C451" />}
      {king && <Circle cx="110" cy="162" r="12" fill="#FFF7E5" />}
    </Svg>
  );
}
