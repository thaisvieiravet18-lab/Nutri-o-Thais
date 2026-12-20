import React from 'react';
import { 
  Sparkles, 
  Heart, 
  ArrowUpRight, 
  ShieldCheck, 
  MessageCircle, 
  Clock, 
  Check, 
  Scale, 
  CheckCircle2, 
  Calendar, 
  ArrowRight,
  Flame,
  FileText
} from 'lucide-react';
import { motion } from 'motion/react';
import { FadeIn } from './LayoutComponents';

interface WelcomingExperienceSectionProps {
  setIsModalOpen: (open: boolean) => void;
  openConsulta: (format: 'online' | 'presencial' | 'insurance' | 'racao') => void;
}

export function WelcomingExperienceSection({ setIsModalOpen, openConsulta }: WelcomingExperienceSectionProps) {
  const handleDirectWhatsApp = () => {
    const text = encodeURIComponent('Oiie Thais quero agendar um horario com voce');
    window.open(`https://api.whatsapp.com/send?phone=5511916539562&text=${text}`, '_blank');
  };

  const steps = [
    {
      number: "1",
      stepBadge: "1º Passo",
      title: "Uma consulta para conhecer seu pet de verdade",
      badgeColor: "from-amber-400 to-orange-500",
      circleRing: "border-amber-400 shadow-[0_0_30px_rgba(251,146,60,0.45)]",
      pillClass: "bg-amber-400/20 text-amber-300 border-amber-400/40",
      icon: <MessageCircle className="w-5 h-5 text-amber-300" />,
      tagline: "Online pelo WhatsApp ou Google Meet, com escuta atenta e sem julgamentos.",
      description: "Vou conhecer a saúde, o peso, os exames, a alimentação atual, as preferências do seu pet e a rotina da família. A partir disso, decidiremos juntos se a melhor opção é ração, alimentação natural ou mista..",
      highlights: [
        "Avaliação da saúde, exames e rotina",
        "Escolha entre ração, natural ou mista",
        "Estratégia possível para sua família"
      ],
      resultNote: "Um cuidado que considera o pet e a realidade de quem cuida dele."
    },
    {
      number: "2",
      stepBadge: "2º Passo",
      title: "Você saberá exatamente o que colocar no potinho",
      badgeColor: "from-[#ff38bc] to-[#a338b9]",
      circleRing: "border-[#ff38bc] shadow-[0_0_30px_rgba(255,56,188,0.45)]",
      pillClass: "bg-pink-400/20 text-pink-300 border-pink-400/40",
      icon: <Scale className="w-5 h-5 text-pink-300" />,
      tagline: "Nada de escolher alimentos ou quantidades no achismo.",
      description: "Preparo um plano personalizado, calculado conforme o peso, a saúde, o gasto de energia e o objetivo do seu pet. Você recebe as quantidades em gramas, a divisão das refeições, orientações sobre petiscos e como fazer a transição alimentar.",
      highlights: [
        "Porções diárias calculadas em gramas",
        "Petiscos e extras incluídos no plano",
        "Orientação para uma transição gradual"
      ],
      resultNote: "Mais clareza para alimentar seu pet com segurança todos os dias."
    },
    {
      number: "3",
      stepBadge: "3º Passo",
      title: "Você recebe o plano e acompanhamento para colocá-lo em prática.",
      badgeColor: "from-[#a338b9] to-purple-500",
      circleRing: "border-[#a338b9] shadow-[0_0_30px_rgba(163,56,185,0.45)]",
      pillClass: "bg-purple-400/20 text-purple-300 border-purple-400/40",
      icon: <Clock className="w-5 h-5 text-purple-300" />,
      tagline: "Você não fica sozinho para aplicar o plano.",
      description: "Durante 30 dias, acompanho a adaptação pelo WhatsApp, respondo suas dúvidas e avalio como seu pet está reagindo. Se algo não funcionar bem na rotina, faço os ajustes necessários na alimentação.",
      highlights: [
        "Dúvidas diretamente comigo no WhatsApp",
        "Acompanhamento contínuo da adaptação alimentar",
        "Ajustes no plano quando necessários"
      ],
      resultNote: "Meu cuidado continua depois que o plano chega ao potinho."
    }
  ];

  return (
    <section 
      className="pt-24 pb-20 md:pt-32 md:pb-28 px-4 md:px-8 relative z-10 -mt-16 rounded-[3.5rem] md:rounded-[4.5rem] shadow-[0_-15px_45px_rgba(163,56,185,0.03),0_25px_60px_rgba(163,56,185,0.06)] border-b border-stone-200/30 overflow-hidden text-[#111827] bg-gradient-to-b from-[#FAF4FE] via-[#FAF7F2] to-[#FAF5FE]" 
      id="orientacao-racao"
    >
      {/* Radiant ambient organic pastel glow orbs */}
      <div 
        className="absolute -top-16 left-6 sm:left-16 lg:left-32 w-[160px] h-[160px] sm:w-[340px] sm:h-[340px] pointer-events-none -z-10 opacity-[0.25] sm:opacity-[0.35]"
        style={{
          backgroundColor: "#d4abe4",
          borderRadius: "60% 40% 60% 40% / 50% 50% 50% 50%",
        }}
      />
      <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-[#a338b9]/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full bg-amber-500/5 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-12">
        
        {/* SECTION HEADER */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-[#a338b9]/10 border border-[#a338b9]/25 text-[#7a1b94] text-xs font-bold uppercase tracking-[0.25em] px-4.5 py-1.5 rounded-full backdrop-blur-md">
              <Sparkles size={13} className="text-[#a338b9] fill-[#a338b9]" />
              <span>Como Funciona o Acompanhamento</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#1B2A6B] leading-[1.15]">
              Pare de ter dúvidas sobre o que colocar no potinho
            </h2>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-sans font-medium">
              Entre tantas rações, opções e dicas da internet, é normal se sentir perdido. 
              <span className="text-[#a338b9] font-bold"> Veja como é simples o caminho até a alimentação ideal do seu pet:</span>
            </p>
          </FadeIn>
        </div>

        {/* CONNECTED STEPS ROADMAP */}
        <div className="relative pt-4">

          {/* DESKTOP CONNECTING LINE (Visible on lg screens) */}
          <div className="hidden lg:block absolute top-[68px] left-[17%] right-[17%] h-[4px] -z-0">
            {/* Base track */}
            <div className="w-full h-full bg-stone-200/80 rounded-full" />
            {/* Glowing gradient line linking Step 1, Step 2, Step 3 */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-[#ff38bc] to-[#a338b9] rounded-full shadow-[0_0_12px_rgba(163,56,185,0.4)]" />
            {/* Animated glowing beam flowing through the track */}
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-white to-transparent animate-beam" />
            </div>
          </div>

          {/* 3 STEPS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 relative z-10">
            {steps.map((st, index) => (
              <FadeIn key={st.number} delay={index * 0.15} className="h-full">
                <div className="h-full flex flex-col items-center text-center group">
                  
                  {/* STEP NUMBER IN A PROMINENT GLOWING CIRCLE */}
                  <div className="relative mb-6">
                    {/* Circle ring wrapper */}
                    <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 ${st.circleRing} bg-white p-2 flex items-center justify-center shadow-lg relative transition-transform duration-300 group-hover:scale-105`}>
                      {/* Inner solid gradient circle */}
                      <div className={`w-full h-full rounded-full bg-gradient-to-br ${st.badgeColor} flex flex-col items-center justify-center text-white shadow-inner`}>
                        <span className="text-3xl sm:text-4xl font-black font-display tracking-tighter leading-none">
                          {st.number}
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider opacity-90 leading-tight mt-0.5">
                          Passo
                        </span>
                      </div>
                    </div>

                    {/* Step badge pill floating below circle */}
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <span className={`text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full border shadow-xs bg-white text-[#111827] border-stone-200 inline-flex items-center gap-1.5`}>
                        {st.icon}
                        <span>{st.stepBadge}</span>
                      </span>
                    </div>
                  </div>

                  {/* CARD CONTENT */}
                  <div className="w-full flex-1 bg-white border border-stone-200/80 rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between text-left shadow-[0_12px_36px_rgba(163,56,185,0.05),0_2px_8px_rgba(0,0,0,0.02)] transition-all duration-300 hover:border-[#a338b9]/30 hover:shadow-[0_18px_45px_rgba(163,56,185,0.09)] mt-3">
                    
                    <div className="space-y-4">
                      {/* Step Title */}
                      <h3 className="text-lg sm:text-xl font-bold font-display text-[#111827] leading-snug">
                        {st.title}
                      </h3>

                      {/* Tagline */}
                      <p className="text-[#a338b9] text-xs sm:text-sm font-bold font-sans">
                        {st.tagline}
                      </p>

                      {/* Description */}
                      <p className="text-stone-700 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                        {st.description}
                      </p>

                      {/* Highlights */}
                      <div className="space-y-2 pt-2">
                        {st.highlights.map((hl, hIdx) => (
                          <div 
                            key={hIdx} 
                            className="flex items-start gap-2 text-xs text-stone-700 font-medium"
                          >
                            <CheckCircle2 size={14} className="text-[#a338b9] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Connection indicator */}
                    <div className="mt-5 pt-3.5 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500 font-medium">
                      <span>{st.resultNote}</span>
                      {index < steps.length - 1 ? (
                        <ArrowRight size={13} className="text-[#a338b9] shrink-0" />
                      ) : (
                        <Check size={13} className="text-emerald-500 shrink-0" />
                      )}
                    </div>

                  </div>

                  {/* MOBILE CONNECTING LINE (Visible between steps on mobile/tablet) */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex flex-col items-center my-6 gap-1.5">
                      <div className="w-1 h-12 bg-gradient-to-b from-amber-400 via-[#ff38bc] to-[#a338b9] rounded-full shadow-[0_0_12px_rgba(163,56,185,0.4)]" />
                      <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-stone-200 text-[10px] font-bold text-[#a338b9] uppercase tracking-widest shadow-xs">
                        <span>Conecta ao {index + 2}º Passo</span>
                        <ArrowRight size={11} className="rotate-90" />
                      </div>
                    </div>
                  )}

                </div>
              </FadeIn>
            ))}
          </div>

        </div>

        {/* SOCIAL PROOF RIBBON */}
        <FadeIn delay={0.4}>
          <div className="p-5 rounded-2xl bg-white/95 border border-[#a338b9]/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3 text-left">
              <div className="w-11 h-11 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 border border-amber-200">
                <Sparkles size={20} className="fill-amber-500" />
              </div>
              <div>
                <p className="text-[#111827] font-bold text-sm sm:text-base tracking-tight font-display">
                  Mais de 200 pets já receberam um plano pensado para sua saúde, suas necessidades e a rotina da família
                </p>
                <p className="text-stone-600 text-xs sm:text-sm mt-0.5 font-medium">
                  Cães e gatos com alimentação balanceada, rotina organizada e tutores tranquilos.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-800 font-bold bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Atendimento online para todo o Brasil</span>
            </div>
          </div>
        </FadeIn>

        {/* CARD INVESTIMENTO */}
        <FadeIn delay={0.42}>
          <div 
            id="card-investimento-plano"
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-[#FAF5FE] to-[#FDF8F3] border-2 border-[#a338b9]/30 hover:border-[#a338b9]/60 shadow-[0_16px_40px_rgba(163,56,185,0.08)] p-6 sm:p-8 transition-all duration-300 text-left"
          >
            {/* Soft ambient background glow */}
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#ff38bc]/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-[#a338b9]/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              
              {/* Informações e Texto */}
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#a338b9]/10 border border-[#a338b9]/25 text-[#7a1b94] text-[11px] font-black uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-amber-500" />
                  <span>Investimento</span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-[#1B2A6B] tracking-tight">
                    R$ 200
                  </span>
                  <span className="text-xs sm:text-sm text-stone-600 font-bold">
                    (valor único)
                  </span>
                </div>

                <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-semibold">
                  Mais clareza para você e uma alimentação pensada para a saúde, as necessidades e a rotina do seu pet
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-stone-700 font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span>Consulta completa (Meet/WhatsApp)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span>Plano alimentar em gramas</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span>30 dias de suporte no WhatsApp</span>
                  </span>
                </div>
              </div>

              {/* Botão de Ação Rápida */}
              <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2.5 items-stretch sm:items-center md:items-end">
                <button
                  onClick={handleDirectWhatsApp}
                  className="px-7 py-4 bg-gradient-to-r from-[#25D366] via-[#20ba5a] to-[#1da851] hover:from-[#20ba5a] hover:to-[#1da851] text-white font-black rounded-2xl text-xs sm:text-sm uppercase tracking-wider shadow-[0_12px_32px_rgba(37,211,102,0.35)] hover:shadow-[0_16px_40px_rgba(37,211,102,0.5)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border-none"
                >
                  <span>Agendar Consulta</span>
                  <ArrowRight size={16} />
                </button>
                <span className="text-[11px] text-stone-500 font-medium text-center md:text-right">
                  Pagamento seguro via Cartão ou Pix
                </span>
              </div>

            </div>
          </div>
        </FadeIn>

        {/* ACTION BUTTONS */}
        <FadeIn delay={0.45}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <motion.button 
              id="btn-plano-pensado-pet"
              onClick={handleDirectWhatsApp}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="relative group w-full sm:w-auto flex-1 max-w-lg py-4 sm:py-5 px-6 sm:px-10 bg-gradient-to-r from-[#a338b9] via-[#bf48da] to-[#ff38bc] hover:from-[#812099] hover:to-[#a338b9] text-white font-black rounded-2xl sm:rounded-3xl uppercase tracking-wider shadow-[0_14px_40px_rgba(163,56,185,0.35)] hover:shadow-[0_18px_50px_rgba(163,56,185,0.45)] transition-all duration-300 flex flex-col items-center justify-center gap-1.5 cursor-pointer border border-white/20 overflow-hidden"
            >
              {/* Shimmer light sweep on hover/idle */}
              <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />

              <span className="relative z-10 tracking-wider flex items-center justify-center gap-2 font-display text-base sm:text-lg md:text-xl font-black text-center drop-shadow-xs">
                <span>Quero um plano pensado para o meu pet</span>
                <Sparkles size={20} className="fill-amber-300 text-amber-200 shrink-0 animate-pulse" />
              </span>
              <span className="relative z-10 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-white/95 bg-black/20 px-3.5 py-0.5 rounded-full border border-white/20 normal-case tracking-normal shadow-xs">
                <Check size={13} className="text-emerald-300 stroke-[3]" />
                <span>Consulta completa + 30 dias de acompanhamento</span>
              </span>
            </motion.button>

            <button 
              onClick={handleDirectWhatsApp}
              className="w-full sm:w-auto py-4 px-7 bg-white hover:bg-[#a338b9]/5 text-[#111827] hover:text-[#a338b9] font-bold rounded-2xl text-xs uppercase tracking-wider transition-all border-2 border-[#a338b9]/30 hover:border-[#a338b9] shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Tirar dúvidas no WhatsApp</span>
              <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Trust assurances */}
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-[11px] text-stone-600 font-bold font-sans pt-6">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-600" /> Sem vínculo comercial com marcas
            </span>
            <span className="text-stone-300 hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-[#a338b9]" /> 30 dias de suporte no WhatsApp
            </span>
            <span className="text-stone-300 hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              <Check size={14} className="text-purple-600" /> Cães e gatos em todas as fases de vida
            </span>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}

