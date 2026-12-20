import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Sparkles, Bone, ShieldCheck, Heart, ChefHat, Compass, Scale } from "lucide-react";

interface AbordagemDiagramProps {
  openConsulta: (tipo: 'online' | 'presencial') => void;
}

type ModeType = "natural" | "mista" | "racao";

interface FeatureItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

interface ModeData {
  id: ModeType;
  tabLabel: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  img: string;
  accentColor: string;
  leftFeatures: FeatureItem[];
  rightFeatures: FeatureItem[];
}

export function AbordagemDiagram({ openConsulta }: AbordagemDiagramProps) {
  // Começa 100% cheio de ração conforme solicitado pela usuária
  const [activeMode, setActiveMode] = useState<ModeType>("racao");
  const [sliderPercentage, setSliderPercentage] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dishRef = React.useRef<HTMLDivElement>(null);

  const handlePointerPosition = (clientX: number) => {
    if (!dishRef.current) return;
    const rect = dishRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, Math.round((x / rect.width) * 100)));
    setSliderPercentage(pct);
    if (pct < 33) {
      setActiveMode("racao");
    } else if (pct < 67) {
      setActiveMode("mista");
    } else {
      setActiveMode("natural");
    }
  };

  const handleTabClick = (modeKey: ModeType) => {
    setActiveMode(modeKey);
    if (modeKey === 'racao') setSliderPercentage(0);
    else if (modeKey === 'mista') setSliderPercentage(50);
    else if (modeKey === 'natural') setSliderPercentage(100);
  };

  const data: Record<ModeType, ModeData> = {
    natural: {
      id: "natural",
      tabLabel: "Comida Natural",
      title: "Alimentação Natural Balanceada para uma Vida Saudável",
      desc: "Ingredientes frescos e cozidos sob medida, calculados de forma completa para cobrir todas as necessidades individuais do seu pet.",
      icon: <Leaf size={18} />,
      img: "https://f.i.uol.com.br/fotografia/2021/03/18/16161104516053e373991f0_1616110451_3x2_md.jpg",
      accentColor: "from-emerald-500 to-teal-600",
      leftFeatures: [
        {
          title: "Ingredientes Selecionados",
          desc: "Seleção cuidadosa de carnes, vegetais funcionais e sem conservantes artificiais ou corantes.",
          icon: <ChefHat className="text-emerald-500" size={24} />
        },
        {
          title: "Avaliação da Digestibilidade e Tolerância",
          desc: "Ingredientes selecionados para boa absorção, com acompanhamento da consistência das fezes, odor e aspecto da pele.",
          icon: <ShieldCheck className="text-emerald-500" size={24} />
        }
      ],
      rightFeatures: [
        {
          title: "Equilíbrio na Medida",
          desc: "Cálculo detalhado e individualizado para ajudar a manter a dieta natural equilibrada e segura.",
          icon: <Scale className="text-emerald-500" size={24} />
        },
        {
          title: "Preparo com Cuidado",
          desc: "Cozimento a vapor que preserva a integridade dos ingredientes e o sabor original dos alimentos.",
          icon: <Sparkles className="text-emerald-500" size={24} />
        }
      ]
    },
    mista: {
      id: "mista",
      tabLabel: "Alimentação Mista",
      title: "O melhor de dois mundos",
      desc: "A união inteligente da praticidade da ração seca com a rica hidratação e palatabilidade da alimentação natural fresca.",
      icon: <Sparkles size={18} />,
      img: "https://cachorroverde.com.br/wp-content/uploads/2024/11/1-2.png",
      accentColor: "from-amber-500 to-orange-600",
      leftFeatures: [
        {
          title: "Praticidade e Frescor",
          desc: "A facilidade do dia a dia combinada com os benefícios biológicos de alimentos frescos de alta qualidade.",
          icon: <Compass className="text-amber-500" size={24} />
        },
        {
          title: "Hidratação Natural",
          desc: "Avaliação da alimentação e da ingestão de água, utilizando alimentos úmidos para favorecer a hidratação de cães e gatos.",
          icon: <Heart className="text-amber-500" size={24} />
        }
      ],
      rightFeatures: [
        {
          title: "Excelente Palatabilidade",
          desc: "Ideal para pets exigentes ou idosos que começaram a perder o interesse ou apetite pela ração seca convencional.",
          icon: <Sparkles className="text-amber-500" size={24} />
        },
        {
          title: "Equilíbrio Econômico",
          desc: "Oferece os incríveis benefícios da alimentação natural com um custo mensal otimizado e viável.",
          icon: <Scale className="text-amber-500" size={24} />
        }
      ]
    },
    racao: {
      id: "racao",
      tabLabel: "Ração de Alta Gama",
      title: "Ração Premium Otimizada",
      desc: "Escolha criteriosa da melhor ração do mercado (Super Premium ou Premium Especial) e cálculo exato de quantidade para manter o peso ideal.",
      icon: <Bone size={18} />,
      img: "https://petcare.com.br/wp-content/uploads/2023/08/cachorro-branco-e-marrom-faminto-com-orelhas-grandes-e-olhos-castanhos-prontos-para-comer-uma-tigela-cheia-de-comida-1.jpg",
      accentColor: "from-indigo-500 to-purple-600",
      leftFeatures: [
        {
          title: "Seleção Crítica",
          desc: "Não indicamos marcas por publicidade. Analisamos rótulos para indicar uma ração com proteínas de alta qualidade.",
          icon: <ShieldCheck className="text-indigo-500" size={24} />
        },
        {
          title: "Cálculo Calórico Exato",
          desc: "Ajuste preciso das gramas diárias para a idade, nível de atividade e peso ideal do seu companheiro.",
          icon: <Scale className="text-indigo-500" size={24} />
        }
      ],
      rightFeatures: [
        {
          title: "Fórmulas Específicas",
          desc: "Orientação de rações de alta nutrição para a fase de vida, porte e nível de atividade do seu pet.",
          icon: <Heart className="text-indigo-500" size={24} />
        },
        {
          title: "Controle do Peso Ideal",
          desc: "Mais segurança de que seu pet consome o volume exato, mantendo o equilíbrio nutricional com acompanhamento individual.",
          icon: <Compass className="text-indigo-500" size={24} />
        }
      ]
    }
  };

  const current = data[activeMode];

  return (
    <div className="mt-16 pt-12 border-t border-stone-200/50" id="abordagem-nutricional">
      {/* HEADER DA SEÇÃO */}
      <div className="text-center mb-12 max-w-3xl mx-auto space-y-4">
        <span className="text-[11px] font-black text-[#a338b9] tracking-[0.25em] uppercase font-sans block">
          Como Alimentar seu Companheiro
        </span>
        <h3 className="text-3xl md:text-5xl font-black text-[#111827] font-display uppercase tracking-tight">
          Nutrição Saudável e Balanceada para seu Pet
        </h3>
        <p className="text-stone-700 font-semibold text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-sans">
          Acreditamos que a alimentação ideal apoia a saúde do seu pet. Seja qual for a rotina e o organismo dele, planejamos um plano alimentar individualizado com base técnica e carinho.
        </p>
      </div>

      {/* TABS DE SELEÇÃO DE ABORDAGEM */}
      <div className="flex justify-center mb-16 px-4">
        <div className="inline-flex bg-stone-100 p-1.5 rounded-full border border-stone-200 shadow-inner max-w-full overflow-x-auto gap-1">
          {(Object.keys(data) as ModeType[]).map((modeKey) => {
            const item = data[modeKey];
            const isActive = activeMode === modeKey;
            return (
              <button
                key={modeKey}
                onClick={() => handleTabClick(modeKey)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs md:text-sm font-bold tracking-tight transition-all duration-300 whitespace-nowrap outline-none cursor-pointer ${
                  isActive
                    ? "bg-white text-[#a338b9] shadow-md"
                    : "text-stone-600 hover:text-[#a338b9] hover:bg-white/50"
                }`}
                id={`tab-abordagem-${modeKey}`}
              >
                {item.icon}
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* DIAGRAMA INTERATIVO (Abordagem Chef Bob Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center max-w-7xl mx-auto px-4 md:px-8">
        
        {/* COLUNA ESQUERDA - CARACTERÍSTICAS (Otimizado para mobile em 2 colunas) */}
        <div className="lg:col-span-4 order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-0 lg:space-y-10 text-left"
            >
              {current.leftFeatures.map((feat, idx) => (
                <div key={idx} className="group flex flex-col sm:flex-row items-start gap-3 sm:gap-4 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-stone-50 transition-colors duration-300" id={`feat-left-${activeMode}-${idx}`}>
                  <div className="p-2 sm:p-3 bg-white rounded-xl shadow-sm border border-stone-100 shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {feat.icon}
                  </div>
                  <div className="space-y-1 sm:space-y-1.5">
                    <h4 className="text-sm sm:text-base lg:text-lg font-bold text-[#111827] font-display leading-tight">
                      {feat.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs lg:text-sm text-stone-600 leading-relaxed font-sans font-medium line-clamp-4">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* COLUNA CENTRAL - PRATO DINÂMICO INTERATIVO (Começa cheio de ração e vai entrando comida natural ao mexer) */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center order-1 lg:order-2">
          <div className="relative w-72 sm:w-80 md:w-[350px] flex flex-col items-center justify-center">
            
            {/* Ambient decorative glowing shadow ring based on active option color */}
            <div className={`absolute top-0 w-72 h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] rounded-full bg-gradient-to-br ${current.accentColor} opacity-[0.08] blur-[24px] scale-105 transition-all duration-700 pointer-events-none`} />
            
            {/* Circular frame wrapper styled like a plate (Elemento interativo com mouse e touch) */}
            <div 
              ref={dishRef}
              onPointerDown={(e) => {
                setIsDragging(true);
                handlePointerPosition(e.clientX);
                try {
                  (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
                } catch {}
              }}
              onPointerMove={(e) => {
                if (isDragging || e.pointerType === 'mouse') {
                  handlePointerPosition(e.clientX);
                }
              }}
              onPointerUp={() => setIsDragging(false)}
              onPointerCancel={() => setIsDragging(false)}
              onTouchStart={(e) => {
                if (e.touches && e.touches[0]) {
                  handlePointerPosition(e.touches[0].clientX);
                }
              }}
              onTouchMove={(e) => {
                if (e.touches && e.touches[0]) {
                  handlePointerPosition(e.touches[0].clientX);
                }
              }}
              style={{ touchAction: 'none' }}
              className="relative w-[280px] h-[280px] sm:w-[300px] sm:h-[300px] md:w-[340px] md:h-[340px] rounded-full bg-white p-3 shadow-[0_25px_60px_rgba(0,0,0,0.08)] border border-stone-200/80 flex items-center justify-center overflow-hidden group cursor-ew-resize select-none touch-none"
            >
              <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-stone-100 relative select-none">
                {/* CAMADA BASE: Tigela cheia de ração (0% a 100% visível por padrão) */}
                <img
                  src="https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80"
                  alt="Tigela cheia de ração pet"
                  className="w-full h-full object-cover object-center pointer-events-none select-none transition-transform duration-500 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />

                {/* CAMADA REVELADA: Comida natural que entra conforme mexe o mouse ou arrasta com o dedo */}
                <div 
                  style={{ clipPath: `inset(0 ${100 - sliderPercentage}% 0 0)` }}
                  className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden transition-none"
                >
                  <img
                    src="https://f.i.uol.com.br/fotografia/2021/03/18/16161104516053e373991f0_1616110451_3x2_md.jpg"
                    alt="Alimentação natural fresca com carnes e vegetais"
                    className="w-full h-full object-cover object-center pointer-events-none select-none"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-4 bg-emerald-600/90 text-white font-bold text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                    Comida Natural
                  </span>
                </div>

                {/* Etiqueta fixa da Ração no lado direito */}
                <span className="absolute top-3 right-4 bg-stone-900/80 text-white font-bold text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs pointer-events-none">
                  Ração
                </span>

                {/* Divisor vertical e pegador interativo com efeito visual */}
                <div 
                  style={{ left: `${sliderPercentage}%` }}
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_12px_rgba(255,255,255,0.9),0_0_15px_rgba(163,56,185,0.7)] z-20 pointer-events-none -translate-x-1/2"
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-[#a338b9] shadow-lg border-2 border-[#a338b9]/50 flex items-center justify-center pointer-events-none">
                    <Sparkles size={14} className="fill-[#a338b9] text-[#a338b9]" />
                  </div>
                </div>

                {/* Moldura circular suave com borda de prato */}
                <div className="absolute inset-0 pointer-events-none rounded-full border-[10px] border-white/95" />
              </div>
            </div>

            {/* Painel de status interativo dinâmico */}
            <div className="mt-4 bg-white/95 backdrop-blur px-4 py-2 rounded-2xl shadow-xs border border-stone-200/80 text-center flex flex-col items-center gap-1 select-none max-w-full">
              <span className="text-[11px] font-black text-[#111827] flex items-center gap-1.5 font-display">
                {sliderPercentage === 0 ? (
                  <>
                    <Bone size={13} className="text-amber-600" />
                    <span>Potinho 100% com Ração</span>
                  </>
                ) : sliderPercentage === 100 ? (
                  <>
                    <Leaf size={13} className="text-emerald-600" />
                    <span>100% Comida Natural Balanceada</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={13} className="text-[#a338b9]" />
                    <span>Transição: {sliderPercentage}% Comida Natural • {100 - sliderPercentage}% Ração</span>
                  </>
                )}
              </span>
              <span className="text-[10px] font-bold text-stone-500">
                👆 Deslize o dedo ou mexa o mouse para fazer a transição!
              </span>
            </div>

            {/* Controle deslizante horizontal de apoio (mobile & desktop) */}
            <div className="mt-2.5 w-full max-w-[280px] sm:max-w-[320px] px-2 flex flex-col items-center gap-1 select-none">
              <div className="flex items-center justify-between w-full text-[10px] font-bold text-stone-600">
                <span className={sliderPercentage <= 25 ? "text-[#a338b9] font-black" : ""}>Ração (0%)</span>
                <span className={sliderPercentage > 25 && sliderPercentage < 75 ? "text-amber-600 font-black" : ""}>Mista (50%)</span>
                <span className={sliderPercentage >= 75 ? "text-emerald-600 font-black" : ""}>Natural (100%)</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderPercentage}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setSliderPercentage(val);
                  if (val < 33) setActiveMode("racao");
                  else if (val < 67) setActiveMode("mista");
                  else setActiveMode("natural");
                }}
                className="w-full accent-[#a338b9] cursor-pointer h-2 bg-stone-200 rounded-lg"
                aria-label="Controle de transição entre ração e comida natural"
              />
            </div>

          </div>
        </div>

        {/* COLUNA DIREITA - CARACTERÍSTICAS (Otimizado para mobile em 2 colunas) */}
        <div className="lg:col-span-4 order-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-0 lg:space-y-10 text-left"
            >
              {current.rightFeatures.map((feat, idx) => (
                <div key={idx} className="group flex flex-col sm:flex-row items-start lg:items-start gap-3 sm:gap-4 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-stone-50 transition-colors duration-300" id={`feat-right-${activeMode}-${idx}`}>
                  <div className="p-2 sm:p-3 bg-white rounded-xl shadow-sm border border-stone-100 shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {feat.icon}
                  </div>
                  <div className="space-y-1 sm:space-y-1.5">
                    <h4 className="text-sm sm:text-base lg:text-lg font-bold text-[#111827] font-display leading-tight">
                      {feat.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs lg:text-sm text-stone-600 leading-relaxed font-sans font-medium line-clamp-4">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* FOOTER ACTION BUTTON */}
      <div className="text-center mt-16">
        <button
          onClick={() => openConsulta("online")}
          className="inline-flex items-center gap-2 bg-[#a338b9] hover:bg-[#812099] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          id="btn-abordagem-cta"
        >
          <Sparkles size={16} /> Planejar alimentação do meu pet
        </button>
      </div>
    </div>
  );
}
