import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Heart, 
  ArrowRight, 
  ShieldCheck, 
  Phone, 
  AlertCircle, 
  HelpCircle, 
  Link as LinkIcon, 
  ChevronDown, 
  ChevronUp, 
  UserCheck, 
  Tag,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { SERVICE_LANDINGS } from '../../data/blogArticles';
import {
  TigelaPetIcon,
  CoxinhaIcon,
  CenouraIcon
} from '../PlayfulIllustrations';

interface CommercialLandingPageProps {
  slugKey: string;
  onNavigateBlog: () => void;
  onOpenConsulta: (format: 'online' | 'presencial' | 'insurance') => void;
}

export const CommercialLandingPage: React.FC<CommercialLandingPageProps> = ({
  slugKey,
  onNavigateBlog,
  onOpenConsulta,
}) => {
  const landing = SERVICE_LANDINGS[slugKey] || SERVICE_LANDINGS['nutricao-pet-online'];
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    if (landing) {
      document.title = landing.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', landing.description);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [landing, slugKey]);

  const priceVal = landing.price || 'R$ 290,00';
  const disclaimer = landing.emergencyDisclaimer || 'Aviso: Esta consulta nutricional veterinária é destinada ao acompanhamento nutricional de rotina e suporte alimentar. Não substitui atendimento médico veterinário emergencial presencial.';

  return (
    <div className="min-h-screen bg-[#FFFBF2] pt-24 pb-20 text-[#2E1048] font-sans relative selection:bg-[#FFD447] selection:text-[#2E1048]">
      
      {/* Subtle Warm Gradient Ambient Layers */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[2%] left-[-8%] w-[50vw] h-[50vw] rounded-full bg-[#FFEADA]/50 blur-[130px] opacity-70" />
        <div className="absolute top-[30%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#F2DEF8]/40 blur-[140px] opacity-60" />
        <div className="absolute bottom-[10%] left-[-5%] w-[45vw] h-[45vw] rounded-full bg-[#FFF0E6]/50 blur-[130px] opacity-70" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-[#2E1048]/70 mb-8 text-left">
          <button
            onClick={onNavigateBlog}
            className="btn-ludico-branco text-xs font-bold py-1.5 px-3.5 rounded-full flex items-center gap-1.5 border-2 border-[#2E1048] shadow-[0_2px_0_#2E1048] cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Voltar ao Blog</span>
          </button>
          <span>/</span>
          <span className="text-[#2E1048] font-bold truncate">{landing.title.split('|')[0]}</span>
        </div>

        {/* Hero Card */}
        <div className="bg-[#A338B9] text-white rounded-[32px] p-8 md:p-12 shadow-[0_8px_0_#2E1048] text-left border-2 border-[#2E1048] relative overflow-hidden mb-10">
          
          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#FFD447] text-[#2E1048] border-2 border-[#2E1048] shadow-[0_2px_0_#2E1048] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Nutrição Veterinária Online • Dra. Thais Vieira</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white leading-tight">
              {landing.headline}
            </h1>

            <p className="text-white/95 text-base md:text-lg font-medium leading-relaxed">
              {landing.description}
            </p>

            <div className="pt-2">
              <button
                onClick={() => onOpenConsulta(landing.formatKey)}
                className="btn-ludico-amarelo px-8 py-4 sm:py-5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2.5 shadow-[0_4px_0_#2E1048]"
              >
                <MessageCircle size={18} />
                <span>Agendar no WhatsApp ({priceVal})</span>
              </button>
            </div>
          </div>

          {/* Decorative watermark bowl */}
          <div className="absolute -bottom-10 -right-10 opacity-15 pointer-events-none">
            <TigelaPetIcon size={220} showShadow={false} />
          </div>
        </div>

        {/* Detailed Explanation Text */}
        {landing.detailedText && (
          <div className="bg-white border-2 border-[#2E1048] rounded-[32px] p-8 md:p-10 shadow-[0_6px_0_#2E1048] text-left mb-10 space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#2E1048]">
              Entenda o Cuidado Nutricional Individualizado
            </h2>
            <p className="text-[#2E1048]/85 text-base leading-relaxed font-normal">
              {landing.detailedText}
            </p>
          </div>
        )}

        {/* Who Is It For Section */}
        {landing.whoIsItFor && landing.whoIsItFor.length > 0 && (
          <div className="bg-white border-2 border-[#2E1048] rounded-[32px] p-8 md:p-10 shadow-[0_6px_0_#2E1048] text-left mb-10 space-y-5">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#2E1048] flex items-center gap-2.5">
              <UserCheck size={24} className="text-[#A338B9]" />
              <span>Para quem é esta orientação:</span>
            </h2>
            <div className="space-y-3">
              {landing.whoIsItFor.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-[#F4EAFB] rounded-2xl border border-[#E4CCF2]">
                  <CheckCircle2 size={18} className="text-[#A338B9] shrink-0 mt-0.5" />
                  <span className="text-[#2E1048] font-bold text-sm leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* What Is Included Section */}
        <div className="bg-white border-2 border-[#2E1048] rounded-[32px] p-8 md:p-10 shadow-[0_6px_0_#2E1048] text-left mb-10 space-y-5">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#2E1048] flex items-center gap-2">
            <ShieldCheck size={24} className="text-[#A338B9]" />
            <span>O que está incluso no acompanhamento:</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(landing.whatsIncluded || landing.benefits).map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-[#FAF2FF] rounded-2xl border border-[#E4CCF2]">
                <CheckCircle2 size={20} className="text-[#25D366] shrink-0 mt-0.5" />
                <span className="text-[#2E1048] font-semibold text-sm leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Card Section */}
        <div className="bg-[#FAF2FF] border-2 border-[#2E1048] rounded-[32px] p-8 md:p-10 shadow-[0_8px_0_#2E1048] text-center mb-10 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#A338B9] border-2 border-[#2E1048] font-bold text-xs uppercase tracking-wider">
            <Tag size={14} />
            <span>Consulta 100% Online • Vídeo & WhatsApp</span>
          </div>
          <h3 className="font-display font-bold text-2xl md:text-3xl text-[#2E1048]">
            Investimento na Saúde e Alegria do Seu Pet
          </h3>
          <div className="font-display font-bold text-4xl md:text-5xl text-[#A338B9] py-2">
            {priceVal}
          </div>
          <p className="text-[#2E1048]/80 text-sm max-w-md mx-auto leading-relaxed font-medium">
            Atendimento individualizado com a Dra. Thais Vieira (CRMV-SP 55784), análise detalhada da rotina, plano alimentar em gramas e 30 dias de acompanhamento por WhatsApp.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenConsulta(landing.formatKey)}
              className="btn-ludico-amarelo px-8 py-4 sm:py-5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2.5 shadow-[0_5px_0_#2E1048]"
            >
              <MessageCircle size={18} />
              <span>Agendar no WhatsApp ({priceVal})</span>
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        {landing.faqs && landing.faqs.length > 0 && (
          <div className="bg-white border-2 border-[#2E1048] rounded-[32px] p-8 md:p-10 shadow-[0_6px_0_#2E1048] text-left mb-10 space-y-5">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#2E1048] flex items-center gap-2.5">
              <HelpCircle size={24} className="text-[#A338B9]" />
              <span>Perguntas Frequentes</span>
            </h2>
            <div className="space-y-3">
              {landing.faqs.map((faq, idx) => (
                <div key={idx} className="border-2 border-[#E4CCF2] rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left p-4 sm:p-5 bg-[#FAF2FF] hover:bg-[#F4EAFB] font-display font-bold text-sm sm:text-base text-[#2E1048] flex justify-between items-center gap-4 transition-colors cursor-pointer border-none"
                  >
                    <span>{faq.question}</span>
                    <span className="w-8 h-8 rounded-full bg-white text-[#A338B9] flex items-center justify-center shrink-0 border border-[#E4CCF2]">
                      {openFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>
                  {openFaq === idx && (
                    <div className="p-5 bg-white text-[#2E1048]/85 text-xs sm:text-sm leading-relaxed border-t border-[#E4CCF2]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Pages Links */}
        {landing.relatedLinks && landing.relatedLinks.length > 0 && (
          <div className="bg-white border-2 border-[#2E1048] rounded-[32px] p-8 shadow-[0_6px_0_#2E1048] text-left mb-10 space-y-4">
            <h3 className="font-display font-bold text-lg text-[#2E1048] flex items-center gap-2">
              <LinkIcon size={18} className="text-[#A338B9]" />
              <span>Páginas e Conteúdos Relacionados:</span>
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {landing.relatedLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  onClick={(e) => {
                    e.preventDefault();
                    window.history.pushState({}, '', link.url);
                    window.dispatchEvent(new Event('popstate'));
                  }}
                  className="btn-ludico-branco text-xs font-bold py-2 px-3.5 rounded-full border-2 border-[#2E1048] shadow-[0_2px_0_#2E1048] text-[#2E1048] inline-flex items-center gap-1.5 no-underline"
                >
                  <span>{link.text}</span>
                  <ArrowRight size={13} />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Emergency Disclaimer */}
        <div className="bg-[#FFF9E6] border-2 border-[#2E1048] rounded-2xl p-5 text-left mb-10 flex items-start gap-3 shadow-[0_3px_0_#2E1048]">
          <AlertCircle size={20} className="text-[#A338B9] shrink-0 mt-0.5" />
          <p className="text-[#2E1048] text-xs font-medium leading-relaxed m-0">
            {disclaimer}
          </p>
        </div>

      </div>
    </div>
  );
};
