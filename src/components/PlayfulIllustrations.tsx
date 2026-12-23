import React from 'react';

interface SvgProps {
  className?: string;
  size?: number;
  [key: string]: any;
}

// 1. Coxinha de frango
export const CoxinhaIcon: React.FC<SvgProps> = ({ className = '', size = 32, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {/* Osso */}
    <rect x="7" y="32" width="12" height="6" rx="3" fill="#FFFBF2" stroke="#4A1525" strokeWidth="2" transform="rotate(-30 7 32)" />
    <circle cx="8" cy="35" r="3" fill="#FFFBF2" stroke="#4A1525" strokeWidth="2" />
    <circle cx="12" cy="39" r="3" fill="#FFFBF2" stroke="#4A1525" strokeWidth="2" />
    {/* Carne */}
    <path
      d="M18 30C14 26 15 17 21 12C27 7 37 9 40 15C43 21 41 31 34 35C27 39 21 34 18 30Z"
      fill="#FF9F43"
      stroke="#4A1525"
      strokeWidth="2.5"
    />
    {/* Brilho / detalhe */}
    <path
      d="M26 14C31 12 36 14 38 18"
      stroke="#FFFBF2"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// 2. Peixe
export const PeixeIcon: React.FC<SvgProps> = ({ className = '', size = 32, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {/* Cauda */}
    <path
      d="M10 16L18 24L10 32C11 27 11 21 10 16Z"
      fill="#F0AEB4"
      stroke="#4A1525"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Corpo */}
    <path
      d="M16 24C20 15 32 15 42 24C32 33 20 33 16 24Z"
      fill="#8A2E45"
      stroke="#4A1525"
      strokeWidth="2.5"
    />
    {/* Olho */}
    <circle cx="36" cy="22" r="2.5" fill="#FFFBF2" />
    <circle cx="37" cy="22" r="1.2" fill="#4A1525" />
    {/* Barbatana */}
    <path
      d="M26 24C27 21 30 21 30 24C30 27 27 27 26 24Z"
      fill="#F6C4C8"
      stroke="#4A1525"
      strokeWidth="1.5"
    />
  </svg>
);

// 3. Cenoura
export const CenouraIcon: React.FC<SvgProps> = ({ className = '', size = 32, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {/* Folhas verdes */}
    <path d="M32 16L40 8M32 16L35 6M32 16L42 13" stroke="#9ED9A0" strokeWidth="3" strokeLinecap="round" />
    {/* Corpo cenoura */}
    <path
      d="M34 14C36 17 34 20 32 22L12 40C10 41 8 40 8 38L16 18C18 16 21 14 24 14L34 14Z"
      fill="#FF9F43"
      stroke="#4A1525"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Ranhuras */}
    <line x1="24" y1="21" x2="28" y2="23" stroke="#4A1525" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="18" y1="28" x2="22" y2="30" stroke="#4A1525" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// 4. Folha verde
export const FolhaIcon: React.FC<SvgProps> = ({ className = '', size = 32, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <path
      d="M10 38C10 38 12 24 24 16C36 8 40 8 40 8C40 8 38 20 30 30C22 40 10 38 10 38Z"
      fill="#9ED9A0"
      stroke="#4A1525"
      strokeWidth="2.5"
    />
    <path
      d="M12 36C18 30 26 22 36 12"
      stroke="#4A1525"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path d="M22 26L26 28M28 20L32 21" stroke="#4A1525" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// 5. Ovo cozido cortado
export const OvoIcon: React.FC<SvgProps> = ({ className = '', size = 32, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {/* Clara */}
    <path
      d="M24 6C14 6 8 16 8 28C8 38 15 44 24 44C33 44 40 38 40 28C40 16 34 6 24 6Z"
      fill="#FFFBF2"
      stroke="#4A1525"
      strokeWidth="2.5"
    />
    {/* Gema amarela */}
    <circle cx="24" cy="30" r="10" fill="#EDB64F" stroke="#4A1525" strokeWidth="2.2" />
    {/* Ponto de brilho */}
    <circle cx="21" cy="27" r="2.5" fill="#FFFFFF" />
  </svg>
);

// 6. Pera
export const PeraIcon: React.FC<SvgProps> = ({ className = '', size = 32, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {/* Cabinho e folha */}
    <path d="M24 10C24 6 26 4 28 4" stroke="#4A1525" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M27 6C31 5 33 8 32 10C29 10 27 8 27 6Z" fill="#9ED9A0" stroke="#4A1525" strokeWidth="1.5" />
    {/* Corpo */}
    <path
      d="M24 11C20 11 18 17 16 22C13 26 10 30 10 35C10 41 16 45 24 45C32 45 38 41 38 35C38 30 35 26 32 22C30 17 28 11 24 11Z"
      fill="#EDB64F"
      stroke="#4A1525"
      strokeWidth="2.5"
    />
    <path d="M18 35C19 38 22 40 26 40" stroke="#FFFBF2" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// 7. Ossinho
export const OssinhoIcon: React.FC<SvgProps> = ({ className = '', size = 32, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <path
      d="M12 18C10.5 16.5 8 16.5 6.5 18C5 19.5 5 22 6.5 23.5C5 25 5 27.5 6.5 29C8 30.5 10.5 30.5 12 29L36 29C37.5 30.5 40 30.5 41.5 29C43 27.5 43 25 41.5 23.5C43 22 43 19.5 41.5 18C40 16.5 37.5 16.5 36 18L12 18Z"
      fill="#FFFBF2"
      stroke="#4A1525"
      strokeWidth="2.5"
    />
  </svg>
);

// 8. Tigela Roxa com Patinha Amarela e Cubinhos de Comida sobre Prato Amarelo com Borda Pontilhada
// Símbolo recorrente da página!
export const TigelaPetIcon: React.FC<{ size?: number; className?: string; showShadow?: boolean }> = ({
  size = 120,
  className = '',
  showShadow = true
}) => (
  <svg
    width={size}
    height={size * 0.85}
    viewBox="0 0 200 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`select-none ${className}`}
    aria-hidden="true"
  >
    {/* Sombra base */}
    {showShadow && (
      <ellipse cx="100" cy="155" rx="85" ry="12" fill="#4A1525" fillOpacity="0.12" />
    )}

    {/* PRATO AMARELO na base */}
    <ellipse cx="100" cy="140" rx="90" ry="24" fill="#EDB64F" stroke="#4A1525" strokeWidth="3.5" />
    
    {/* Borda pontilhada branca do prato */}
    <ellipse
      cx="100"
      cy="140"
      rx="82"
      ry="19"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeDasharray="6 6"
    />

    {/* CUBINHOS DE COMIDA DENTRO DA TIGELA (camada de trás) */}
    <g id="cubinhos-comida">
      {/* Cubinhos carne */}
      <rect x="65" y="65" width="16" height="15" rx="3.5" fill="#FF9F43" stroke="#4A1525" strokeWidth="2" transform="rotate(8 65 65)" />
      <rect x="88" y="58" width="17" height="16" rx="4" fill="#FF9F43" stroke="#4A1525" strokeWidth="2" transform="rotate(-6 88 58)" />
      <rect x="115" y="62" width="16" height="15" rx="3.5" fill="#FF9F43" stroke="#4A1525" strokeWidth="2" transform="rotate(12 115 62)" />
      
      {/* Cubinhos legumes / verduras */}
      <rect x="78" y="70" width="14" height="14" rx="3" fill="#9ED9A0" stroke="#4A1525" strokeWidth="2" transform="rotate(-15 78 70)" />
      <rect x="105" y="68" width="13" height="13" rx="3" fill="#9ED9A0" stroke="#4A1525" strokeWidth="2" transform="rotate(20 105 68)" />
      <rect x="52" y="72" width="15" height="14" rx="3.5" fill="#EDB64F" stroke="#4A1525" strokeWidth="2" transform="rotate(5 52 72)" />
      <rect x="128" y="68" width="15" height="14" rx="3.5" fill="#FF9F43" stroke="#4A1525" strokeWidth="2" transform="rotate(-8 128 68)" />
      
      {/* Ovinho cozido de codorna no meio */}
      <circle cx="100" cy="74" r="11" fill="#FFFBF2" stroke="#4A1525" strokeWidth="2" />
      <circle cx="100" cy="74" r="6" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.8" />
    </g>

    {/* CORPO DA TIGELA ROXA */}
    {/* Abertura superior da tigela */}
    <ellipse cx="100" cy="80" rx="66" ry="18" fill="#6B1F35" stroke="#4A1525" strokeWidth="3.5" />
    
    {/* Bojo da tigela */}
    <path
      d="M34 80C34 122 62 138 100 138C138 138 166 122 166 80Z"
      fill="#8A2E45"
      stroke="#4A1525"
      strokeWidth="3.5"
    />

    {/* Borda externa superior da tigela */}
    <path
      d="M34 80C34 91 63 99 100 99C137 99 166 91 166 80"
      stroke="#4A1525"
      strokeWidth="3.5"
      fill="none"
    />

    {/* PATINHA AMARELA NO CENTRO DA TIGELA */}
    <g id="patinha-amarela" transform="translate(100, 114) scale(0.9)">
      {/* Almofada principal */}
      <path
        d="M-10 2C-10 -3 -5 -8 0 -8C5 -8 10 -3 10 2C10 7 6 10 0 10C-6 10 -10 7 -10 2Z"
        fill="#EDB64F"
        stroke="#4A1525"
        strokeWidth="2"
      />
      {/* 4 Dedinhos */}
      <circle cx="-10" cy="-12" r="3.2" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.8" />
      <circle cx="-3.5" cy="-16" r="3.5" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.8" />
      <circle cx="3.5" cy="-16" r="3.5" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.8" />
      <circle cx="10" cy="-12" r="3.2" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.8" />
    </g>

    {/* Brilho da tigela */}
    <path
      d="M48 94C45 106 55 118 68 124"
      stroke="#F6C4C8"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

// 9. Tigela Mista (Metade Ração + Metade Comida Natural)
export const TigelaMistaIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 180,
  className = ''
}) => (
  <svg
    width={size}
    height={size * 0.9}
    viewBox="0 0 240 210"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`select-none ${className}`}
    aria-hidden="true"
  >
    {/* Sombra */}
    <ellipse cx="120" cy="190" rx="95" ry="14" fill="#4A1525" fillOpacity="0.14" />

    {/* PRATO DIVIDIDO: Metade Lilás e Metade Amarelo */}
    {/* Metade Esquerda: Lilás */}
    <path
      d="M120 148A100 28 0 0 0 20 176A100 28 0 0 0 120 204Z"
      fill="#F0AEB4"
      stroke="#4A1525"
      strokeWidth="3.5"
    />
    {/* Metade Direita: Amarelo */}
    <path
      d="M120 148A100 28 0 0 1 220 176A100 28 0 0 1 120 204Z"
      fill="#EDB64F"
      stroke="#4A1525"
      strokeWidth="3.5"
    />
    {/* Linha divisória prato */}
    <line x1="120" y1="148" x2="120" y2="204" stroke="#4A1525" strokeWidth="2.5" strokeDasharray="3 3" />

    {/* CONTEÚDO DA TIGELA */}
    {/* Lado Esquerdo: Croquetes de ração */}
    <g id="croquetes-racao">
      <ellipse cx="80" cy="85" rx="7" ry="5" fill="#8B4513" stroke="#4A1525" strokeWidth="1.8" transform="rotate(-15 80 85)" />
      <ellipse cx="98" cy="80" rx="6.5" ry="5" fill="#A0522D" stroke="#4A1525" strokeWidth="1.8" transform="rotate(20 98 80)" />
      <ellipse cx="65" cy="92" rx="7" ry="5" fill="#8B4513" stroke="#4A1525" strokeWidth="1.8" transform="rotate(35 65 92)" />
      <ellipse cx="88" cy="95" rx="6.5" ry="4.5" fill="#6B3410" stroke="#4A1525" strokeWidth="1.8" transform="rotate(-5 88 95)" />
      <ellipse cx="72" cy="78" rx="6" ry="4.5" fill="#A0522D" stroke="#4A1525" strokeWidth="1.8" transform="rotate(-25 72 78)" />
    </g>

    {/* Lado Direito: Comida Natural fresca em cubinhos */}
    <g id="cubinhos-natural">
      <rect x="135" y="78" width="15" height="14" rx="3.5" fill="#FF9F43" stroke="#4A1525" strokeWidth="2" transform="rotate(10 135 78)" />
      <rect x="155" y="86" width="14" height="13" rx="3" fill="#9ED9A0" stroke="#4A1525" strokeWidth="2" transform="rotate(-12 155 86)" />
      <rect x="138" y="94" width="14" height="13" rx="3" fill="#FF9F43" stroke="#4A1525" strokeWidth="2" transform="rotate(18 138 94)" />
      <circle cx="152" cy="78" r="8" fill="#FFFBF2" stroke="#4A1525" strokeWidth="2" />
      <circle cx="152" cy="78" r="4" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.5" />
    </g>

    {/* Divisória interna do alimento */}
    <line x1="120" y1="68" x2="120" y2="108" stroke="#4A1525" strokeWidth="2.5" strokeDasharray="3 3" />

    {/* CORPO DA TIGELA */}
    <ellipse cx="120" cy="100" rx="75" ry="22" fill="#6B1F35" stroke="#4A1525" strokeWidth="3.5" />
    
    <path
      d="M45 100C45 150 78 170 120 170C162 170 195 150 195 100Z"
      fill="#8A2E45"
      stroke="#4A1525"
      strokeWidth="3.5"
    />

    <path
      d="M45 100C45 114 78 124 120 124C162 124 195 114 195 100"
      stroke="#4A1525"
      strokeWidth="3.5"
      fill="none"
    />

    {/* Patinha central */}
    <g transform="translate(120, 145) scale(0.95)">
      <path
        d="M-9 2C-9 -3 -5 -7 0 -7C5 -7 9 -3 9 2C9 7 5 9 0 9C-5 9 -9 7 -9 2Z"
        fill="#EDB64F"
        stroke="#4A1525"
        strokeWidth="2"
      />
      <circle cx="-8" cy="-10" r="2.8" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.6" />
      <circle cx="-3" cy="-13" r="3" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.6" />
      <circle cx="3" cy="-13" r="3" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.6" />
      <circle cx="8" cy="-10" r="2.8" fill="#EDB64F" stroke="#4A1525" strokeWidth="1.6" />
    </g>

    {/* ETIQUETAS "Ração" e "Comida Natural" */}
    {/* Tag Ração à esquerda */}
    <g transform="translate(24, 52)">
      <rect x="0" y="0" width="72" height="26" rx="13" fill="#FFFBF2" stroke="#4A1525" strokeWidth="2" />
      <text x="36" y="17" fill="#4A1525" fontSize="12" fontWeight="700" fontFamily="Fredoka, sans-serif" textAnchor="middle">
        Ração
      </text>
    </g>

    {/* Tag Comida Natural à direita */}
    <g transform="translate(144, 52)">
      <rect x="0" y="0" width="94" height="26" rx="13" fill="#EDB64F" stroke="#4A1525" strokeWidth="2" />
      <text x="47" y="17" fill="#4A1525" fontSize="11" fontWeight="700" fontFamily="Fredoka, sans-serif" textAnchor="middle">
        Comida Natural
      </text>
    </g>
  </svg>
);

// 10. Divisória de Seção em Onda SVG com ingrediente flutuando sobre a divisa
export type WaveStyle = 'wave1' | 'wave2' | 'wave3';
export type IngredientType = 'cenoura' | 'peixe' | 'coxinha' | 'folha' | 'ovo' | 'pera' | 'ossinho';

interface SectionDividerProps {
  topColor: string; // ex: '#8A2E45', '#FFFBF2', '#FADADD', '#EDB64F'
  bottomColor: string; // ex: '#FFFBF2', '#8A2E45', '#FADADD'
  waveStyle?: WaveStyle;
  ingredient?: IngredientType;
  reverse?: boolean;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  topColor,
  bottomColor,
  waveStyle = 'wave1',
  ingredient = 'cenoura',
  reverse = false
}) => {
  const renderIngredient = () => {
    switch (ingredient) {
      case 'peixe':
        return <PeixeIcon size={38} className="animate-float-slow" />;
      case 'coxinha':
        return <CoxinhaIcon size={38} className="animate-float-medium" />;
      case 'folha':
        return <FolhaIcon size={36} className="animate-float-sway" />;
      case 'ovo':
        return <OvoIcon size={36} className="animate-float-slow" />;
      case 'pera':
        return <PeraIcon size={36} className="animate-float-medium" />;
      case 'ossinho':
        return <OssinhoIcon size={36} className="animate-float-sway" />;
      case 'cenoura':
      default:
        return <CenouraIcon size={38} className="animate-float-medium" />;
    }
  };

  return (
    <div className="relative w-full overflow-visible z-20 select-none pointer-events-none" style={{ backgroundColor: topColor }}>
      {/* SVG Onda */}
      <div className={`w-full leading-none block ${reverse ? 'transform scale-x-[-1]' : ''}`}>
        {waveStyle === 'wave1' && (
          // Onda fluida orgânica suave
          <svg
            className="w-full h-12 sm:h-16 md:h-20 block"
            viewBox="0 0 1440 80"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 20C240 60 480 75 720 45C960 15 1200 40 1440 20V80H0V20Z"
              fill={bottomColor}
            />
          </svg>
        )}

        {waveStyle === 'wave2' && (
          // Onda scalloped / recortada lúdica
          <svg
            className="w-full h-12 sm:h-16 md:h-20 block"
            viewBox="0 0 1440 80"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 45C120 15 240 65 360 40C480 15 600 65 720 40C840 15 960 65 1080 40C1200 15 1320 65 1440 45V80H0V45Z"
              fill={bottomColor}
            />
          </svg>
        )}

        {waveStyle === 'wave3' && (
          // Onda dinâmica assimétrica
          <svg
            className="w-full h-12 sm:h-16 md:h-20 block"
            viewBox="0 0 1440 80"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 50C320 10 560 70 880 25C1120 -5 1300 45 1440 35V80H0V50Z"
              fill={bottomColor}
            />
          </svg>
        )}
      </div>

      {/* Ingrediente flutuando no centro da divisa */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto">
        <div className="w-12 h-12 rounded-full bg-white border-2 border-[#4A1525] shadow-[0_4px_0_#4A1525] flex items-center justify-center p-1.5 transition-transform hover:scale-110">
          {renderIngredient()}
        </div>
      </div>
    </div>
  );
};
