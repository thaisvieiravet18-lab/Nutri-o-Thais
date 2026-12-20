import React from 'react';

/* Ilustrações próprias da landing (SVG chapado, sem contorno) */

export type FoodKind = 'cenoura' | 'peixe' | 'ossinho' | 'folha' | 'ovo' | 'coxinha' | 'pera';

interface FoodProps {
  kind: FoodKind;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Food: React.FC<FoodProps> = ({ kind, color, className, style }) => (
  <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
    {kind === 'cenoura' && (
      <>
        <path d="M44 16L12 52c-2 3 1 6 4 4l34-34z" fill="#F28C38" />
        <path d="M47 17c1-6 5-10 10-11M49 19c6-2 10-1 12 2" stroke={color || '#4FA35A'} strokeWidth="4" strokeLinecap="round" fill="none" />
      </>
    )}
    {kind === 'peixe' && (
      <>
        <ellipse cx="28" cy="32" rx="20" ry="12" fill={color || '#8A2E45'} />
        <path d="M44 32l15-11v22z" fill={color || '#8A2E45'} />
        <circle cx="18" cy="29" r="2.6" fill={color === '#E8798A' ? '#4A1525' : '#FFFFFF'} />
      </>
    )}
    {kind === 'ossinho' && (
      <g fill={color || '#FFFFFF'}>
        <rect x="14" y="27" width="36" height="10" rx="5" />
        <circle cx="14" cy="26" r="7" /><circle cx="14" cy="38" r="7" />
        <circle cx="50" cy="26" r="7" /><circle cx="50" cy="38" r="7" />
      </g>
    )}
    {kind === 'folha' && (
      <>
        <path d="M10 54C10 26 28 10 56 8c0 28-18 46-46 46z" fill="#8FD694" />
        <path d="M14 50L46 18" stroke="#4FA35A" strokeWidth="2.5" strokeLinecap="round" />
      </>
    )}
    {kind === 'ovo' && <path d="M32 6c10 0 18 18 18 32a18 18 0 0 1-36 0C14 24 22 6 32 6z" fill={color || '#FFFFFF'} />}
    {kind === 'coxinha' && (
      <>
        <ellipse cx="38" cy="24" rx="18" ry="14" transform="rotate(-35 38 24)" fill="#F28C38" />
        <rect x="17" y="33" width="8" height="18" rx="3" transform="rotate(45 21 42)" fill={color || '#FFFFFF'} />
        <circle cx="12" cy="50" r="5" fill={color || '#FFFFFF'} />
        <circle cx="16" cy="55" r="5" fill={color || '#FFFFFF'} />
      </>
    )}
    {kind === 'pera' && (
      <>
        <circle cx="32" cy="42" r="16" fill={color || '#E8798A'} />
        <circle cx="32" cy="24" r="10" fill={color || '#E8798A'} />
        <rect x="30" y="6" width="4" height="10" rx="2" fill="#4A1525" />
      </>
    )}
  </svg>
);

/* Prato amarelo com borda pontilhada */
export const Plate: React.FC<{ className?: string; style?: React.CSSProperties; fill?: string; ring?: string; split?: boolean }> = ({
  className, style, fill = '#F6C4C8', ring = '#FFFFFF', split = false
}) => (
  <svg viewBox="0 0 400 400" className={className} style={style} aria-hidden="true">
    {split ? (
      <>
        <path d="M200 10a190 190 0 0 0 0 380z" fill="#F6C4C8" />
        <path d="M200 10a190 190 0 0 1 0 380z" fill="#F6C4C8" />
      </>
    ) : (
      <circle cx="200" cy="200" r="192" fill={fill} />
    )}
    <circle cx="200" cy="200" r="160" fill="none" stroke={ring} strokeWidth="4" strokeDasharray="1 14" strokeLinecap="round" />
  </svg>
);

/* Tigela roxa com patinha, cheia de comida natural */
export const Bowl: React.FC<{ className?: string; style?: React.CSSProperties; mixed?: boolean; light?: boolean }> = ({
  className, style, mixed = false, light = false
}) => {
  const body = light ? '#F6C4C8' : '#4A1525';
  const rim = light ? '#E8BF78' : '#8A2E45';
  const paw = light ? '#4A1525' : '#F6C4C8';
  return (
    <svg viewBox="0 0 240 150" className={className} style={style} aria-hidden="true">
      <ellipse cx="120" cy="66" rx="98" ry="34" fill="#FBF3EA" />
      {mixed ? (
        <>
          <g fill="#A0673A">
            <circle cx="40" cy="62" r="7" /><circle cx="54" cy="52" r="7" /><circle cx="58" cy="68" r="7" />
            <circle cx="72" cy="58" r="7" /><circle cx="44" cy="76" r="6" /><circle cx="86" cy="50" r="7" />
            <circle cx="80" cy="72" r="7" /><circle cx="98" cy="62" r="7" /><circle cx="68" cy="44" r="6" /><circle cx="102" cy="78" r="6" />
          </g>
          <g fill="#C98A55"><circle cx="48" cy="60" r="3" /><circle cx="76" cy="62" r="3" /><circle cx="92" cy="54" r="3" /></g>
          <rect x="116" y="56" width="20" height="20" rx="5" fill="#E9A87A" transform="rotate(-10 126 66)" />
          <circle cx="146" cy="48" r="9" fill="#8FD694" />
          <rect x="152" y="62" width="20" height="18" rx="5" fill="#F28C38" transform="rotate(12 162 71)" />
          <rect x="176" y="44" width="22" height="20" rx="6" fill="#E9A87A" />
          <circle cx="190" cy="72" r="8" fill="#8FD694" />
          <path d="M126 40c8-10 20-10 24-2 2 4-2 8-6 8-6 0-14-2-18-6z" fill="#8FD694" />
        </>
      ) : (
        <>
          <path d="M58 44c8-14 22-18 32-10 4 4 2 10-4 12-8 2-18 4-28-2z" fill="#8FD694" />
          <path d="M150 40c10-12 26-12 32-2 3 6-2 10-8 10-8 0-18-2-24-8z" fill="#8FD694" />
          <rect x="40" y="48" width="22" height="22" rx="5" fill="#E9A87A" transform="rotate(-12 51 59)" />
          <rect x="66" y="56" width="20" height="20" rx="5" fill="#F28C38" transform="rotate(10 76 66)" />
          <circle cx="98" cy="50" r="10" fill="#8FD694" />
          <rect x="104" y="58" width="24" height="20" rx="6" fill="#E9A87A" />
          <rect x="128" y="40" width="20" height="20" rx="5" fill="#F28C38" transform="rotate(-16 138 50)" />
          <circle cx="150" cy="66" r="9" fill="#8FD694" />
          <rect x="162" y="50" width="22" height="20" rx="6" fill="#E9A87A" transform="rotate(14 173 60)" />
          <rect x="186" y="60" width="18" height="18" rx="5" fill="#F28C38" />
          <circle cx="84" cy="74" r="7" fill="#E8798A" />
          <circle cx="170" cy="78" r="7" fill="#E8798A" />
        </>
      )}
      <path d="M14 76h212l-18 54a12 12 0 0 1-11.4 8H43.4A12 12 0 0 1 32 130z" fill={body} />
      <rect x="6" y="70" width="228" height="16" rx="8" fill={rim} />
      <g fill={paw}>
        <circle cx="110" cy="104" r="4" /><circle cx="120" cy="99" r="4" /><circle cx="130" cy="104" r="4" />
        <path d="M120 109c-7 0-11 5-11 10 0 3 3 4 5 3s4-1 6-1 4 0 6 1 5 0 5-3c0-5-4-10-11-10z" />
      </g>
    </svg>
  );
};

/* Divisória em onda com ingrediente atravessando a divisa */
const WAVES = [
  'M0 40C240 80 480 80 720 50S1200 0 1440 30V80H0z',
  'M0 30C300 0 560 10 820 40s420 50 620 20V80H0z',
  'M0 50C200 20 420 10 700 40s520 50 740 10V80H0z'
];

export const Wave: React.FC<{
  from: string; to: string; variant?: 0 | 1 | 2; food: FoodKind; foodColor?: string; side?: 'l' | 'r';
}> = ({ from, to, variant = 0, food, foodColor, side = 'l' }) => (
  <div className="nl-wave" style={{ background: from }} aria-hidden="true">
    <svg className="nl-wave-shape" viewBox="0 0 1440 80" preserveAspectRatio="none">
      <path d={WAVES[variant]} fill={to} />
    </svg>
    <Food
      kind={food}
      color={foodColor}
      className={`nl-wave-food ${['nl-fl', 'nl-fl2', 'nl-fl3'][variant]}`}
      style={side === 'l' ? { left: '9%' } : { right: '9%' }}
    />
  </div>
);

/* Ícones de linha (traço) usados nos cards */
export const LineIcon: React.FC<{ d: string; size?: number; stroke?: number }> = ({ d, size = 24, stroke = 1.9 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export const ICONS = {
  leaf: 'M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l8-8',
  scale: 'M12 3v18M6 21h12M4 7h16M4 7l-2.5 6a3 3 0 0 0 5 0zM20 7l-2.5 6a3 3 0 0 0 5 0z',
  split: 'M12 3a9 9 0 1 0 9 9h-9zM15 2.5V9h6.5A7 7 0 0 0 15 2.5z',
  pot: 'M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM2 10h20M9 6c0-1 1-2 1-3M14 6c0-1 1-2 1-3',
  snow: 'M12 2v20M4 7l16 10M20 7L4 17',
  pill: 'M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7zM8.5 8.5l7 7',
  swap: 'M4 8h15l-3-3M20 16H5l3 3',
  star: 'M12 3l2.5 5.5 6 .5-4.5 4 1.5 6-5.5-3.2L6.5 19l1.5-6L3.5 9l6-.5z',
  steps: 'M4 20h4v-5h4v-5h4V5h4',
  chat: 'M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  pulse: 'M3 12h4l3-7 4 14 3-7h4',
  cat: 'M5 3l3.5 4h7L19 3v10a7 7 0 0 1-14 0zM9.5 12h.01M14.5 12h.01M10.5 15.5h3',
  bowlx: 'M3 12h18a9 9 0 0 1-18 0zM9 3l6 6M15 3l-6 6',
  plus: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  check: 'M5 12l4 4 10-10',
  card: 'M3 6h18v13H3zM3 10h18',
  send: 'M4 12l16-8-6 16-2.5-6.5z',
  back: 'M15 5l-7 7 7 7',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5'
};
