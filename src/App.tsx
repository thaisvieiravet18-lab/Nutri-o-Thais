import React, { useState } from 'react';
import { 
  ArrowRight, 
  Heart, 
  MapPin, 
  Activity, 
  Globe, 
  Check, 
  Menu, 
  X, 
  Sparkles,
  Calendar,
  Sparkle,
  MessageSquare,
  ShieldAlert,
  ArrowUpRight,
  Scale,
  Tag,
  Clock,
  Smile,
  Cookie,
  Droplet,
  ArrowDown,
  Plus,
  Trash2,
  Instagram,
  MessageCircle,
  ShieldCheck,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Imported modular sub-components for better maintainability and code division
import { FadeIn, TitleReveal } from './components/LayoutComponents';
import { faqs, FAQItem } from './components/FAQSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { AbordagemDiagram } from './components/AbordagemDiagram';
import { safeLocalStorage } from './lib/storage';
import { WelcomingExperienceSection } from './components/WelcomingExperienceSection';
import { FooterCTA } from './components/FooterCTA';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { NaturalFeedingLanding } from './components/NaturalFeedingLanding';

// Blog components and data integration
import { BlogIndexPage } from './components/Blog/BlogIndexPage';
import { BlogPostPage } from './components/Blog/BlogPostPage';
import { CommercialLandingPage } from './components/Blog/CommercialLandingPage';
import { EscolhaDeRacaoPage } from './components/EscolhaDeRacaoPage';
import { SERVICE_LANDINGS } from './data/blogArticles';

// Generated customized images for the four core section cards
import choiceFoodImg from './assets/images/escolha_racao_1781640644270.jpg';
import idealQuantityImg from './assets/images/quantidade_ideal_1781640656721.jpg';
import healthyTreatsImg from './assets/images/petiscos_saudaveis_1781640666469.jpg';
import dailyHealthImg from './assets/images/saude_diaria_1781640678043.jpg';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Client Router State
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return initialPath;
    if (typeof window !== 'undefined') return window.location.pathname;
    return '/';
  });

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const trackWhatsAppClick = (position: string, path: string) => {
    try {
      if (typeof window !== 'undefined') {
        const win = window as any;
        if (typeof win.gtag === 'function') {
          win.gtag('event', 'click_whatsapp', {
            event_category: 'engagement',
            position: position,
            page_path: path
          });
        } else if (Array.isArray(win.dataLayer)) {
          win.dataLayer.push({
            event: 'click_whatsapp',
            position: position,
            page_path: path
          });
        }
      }
    } catch {
      // silent fail if analytics blocked or not present
    }
  };

  const openWhatsApp = (customMessage?: string, position = 'geral') => {
    trackWhatsAppClick(position, currentPath);
    const text = customMessage || 'Olá, Dra. Thais! Vim pelo site e gostaria de saber os horários da consulta nutricional online para meu pet.';
    const encoded = encodeURIComponent(text);
    window.open(`https://api.whatsapp.com/send?phone=5511916539562&text=${encoded}`, '_blank');
  };

  const openConsulta = (_format?: string) => {
    openWhatsApp(
      'Olá, Dra. Thais! Vim pelo site e gostaria de saber os horários da consulta nutricional online para meu pet.',
      _format || 'online'
    );
  };

  const setIsModalOpen = (open: boolean) => {
    if (open) {
      openConsulta('online');
    }
  };

  // Hero slideshow photos with updated images and correct framing
  const defaultHeroPhotos = [
    {
      url: "https://images.unsplash.com/photo-1678783133022-89e103910f76?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Pet saudável com nutrição individualizada cuidadosa",
      className: "object-center scale-100 hover:scale-[1.05]"
    },
    {
      url: "https://images.unsplash.com/photo-1573024027027-a82b1b0f783e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Veterinária sorridente atendendo um cachorro com carinho",
      className: "object-[72%_30%] scale-100 hover:scale-[1.05]"
    },
    {
      url: "https://images.unsplash.com/photo-1618760439064-9c608de98e4e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Pet recebendo cuidados especiais",
      className: "object-[center_35%] scale-100 hover:scale-[1.05]"
    },
    {
      url: "https://images.unsplash.com/photo-1723065314557-e2a6b8a41d08?q=80&w=759&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Cachorro feliz e saudável",
      className: "object-center scale-100 hover:scale-[1.05]"
    },
    {
      url: "https://images.unsplash.com/photo-1745252777945-d430ecf54580?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Cachorrinho dócil sob cuidados pet",
      className: "object-center scale-100 hover:scale-[1.05]"
    },
    {
      url: "https://images.unsplash.com/photo-1596854675667-b1716ee49130?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Cachorro feliz rindo",
      className: "object-center scale-100 hover:scale-[1.05]"
    },
    {
      url: "https://images.unsplash.com/photo-1558993457-4bc6ec2c3734?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Veterinária examinando gatinho dócil",
      className: "object-[center_25%] scale-100 hover:scale-[1.05]"
    }
  ];

  const [photos, setPhotos] = useState<Array<{ url: string; alt: string; className: string }>>(() => {
    // Clear old hero photos cache if it contains pexels photos
    const keysToClean = ['hero_photos_v7', 'hero_photos_v8', 'hero_photos_v9'];
    keysToClean.forEach(k => safeLocalStorage.removeItem(k));
    return defaultHeroPhotos;
  });

  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  React.useEffect(() => {
    if (photos.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [photos.length]);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const imgElement = document.createElement('img');
      imgElement.src = event.target?.result as string;
      imgElement.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = imgElement.width;
        let height = imgElement.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(imgElement, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);

        const newPhoto = {
          url: compressedDataUrl,
          alt: "Foto enviada pela Dra. Thais",
          className: "object-center scale-100 hover:scale-[1.05]"
        };

        const updated = [...photos, newPhoto];
        setPhotos(updated);
        safeLocalStorage.setItem('hero_photos_v7', JSON.stringify(updated));
        setCurrentPhotoIndex(updated.length - 1);
      };
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveCurrentPhoto = () => {
    if (photos.length <= 1) return;
    const updated = photos.filter((_, idx) => idx !== currentPhotoIndex);
    setPhotos(updated);
    safeLocalStorage.setItem('hero_photos_v7', JSON.stringify(updated));
    setCurrentPhotoIndex(0);
  };
  
  // Spotlight coords removed to optimize performance and prevent re-renders on mousemove


  
  // Carousel / Accordion / Format Tab States
  const [activeCategory, setActiveCategory] = useState(0);
  const [selectedFormatTab, setSelectedFormatTab] = useState<'online' | 'racao'>('online');
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [privacyModalTab, setPrivacyModalTab] = useState<'privacy' | 'terms'>('privacy');

  const categories = [
    {
      title: "Equilíbrio Nutricional para Cada Fase da Vida",
      img: "https://images.unsplash.com/photo-1573024027027-a82b1b0f783e?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc: "Ajustes na rotina nutricional de cães e gatos para acompanhar com equilíbrio o filhote, a maturidade do adulto e o conforto do pet sênior.",
      highlight: "Equilíbrio por Fase de Vida"
    },
    {
      title: "Manutenção do Peso Ideal e Saciedade",
      img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=1200&auto=format&fit=crop",
      desc: "Ajustamos as porções diárias de forma individualizada, promovendo saciedade, energia e vitalidade com uma rotina alimentar calculada em gramas.",
      highlight: "Manutenção do Peso Ideal"
    },
    {
      title: "Pele e Pelagem Saudáveis",
      img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1200&auto=format&fit=crop",
      desc: "Ingredientes selecionados e de alta aceitação que favorecem o brilho dos pelos, a maciez e o bem-estar diário para o seu companheiro.",
      highlight: "Pelagem Brilhante e Sedosa"
    },
    {
      title: "Suporte Alimentar para Necessidades Específicas",
      img: "https://images.unsplash.com/photo-1554693190-38385b414383?q=80&w=1200&auto=format&fit=crop",
      desc: "Planos alimentares específicos para pets com rotinas diferenciadas, priorizando a ingestão hídrica, fibras funcionais e alta digestibilidade.",
      highlight: "Suporte Alimentar Específico"
    }
  ];

  const normalizedPath = currentPath.replace(/\/$/, '');
  let activeView: 'home' | 'blog_index' | 'blog_post' | 'commercial_landing' | 'escolha_de_racao' | 'legacy_presencial' = 'home';
  let activeSlug = '';
  let activeCommercialKey = '';

  const isLegacyPresencialPath = [
    '/consulta-presencial',
    '/consultorio',
    '/consultorio-sp',
    '/atendimento-presencial',
    '/presencial'
  ].includes(normalizedPath);

  if (normalizedPath === '/blog') {
    activeView = 'blog_index';
  } else if (normalizedPath.startsWith('/blog/')) {
    activeView = 'blog_post';
    activeSlug = normalizedPath.replace('/blog/', '');
  } else if (normalizedPath === '/escolha-de-racao') {
    activeView = 'escolha_de_racao';
  } else if (isLegacyPresencialPath) {
    activeView = 'legacy_presencial';
  } else if (normalizedPath && SERVICE_LANDINGS[normalizedPath.replace('/', '')]) {
    activeView = 'commercial_landing';
    activeCommercialKey = normalizedPath.replace('/', '');
  }

  React.useEffect(() => {
    if (normalizedPath === '/politica-de-privacidade') {
      setPrivacyModalTab('privacy');
      setIsPrivacyModalOpen(true);
    } else if (normalizedPath === '/termos' || normalizedPath === '/termos-de-uso') {
      setPrivacyModalTab('terms');
      setIsPrivacyModalOpen(true);
    }
  }, [normalizedPath]);

  React.useEffect(() => {
    if (activeView === 'home') {
      document.title = 'Nutricionista Veterinária Online | Emagrecimento e Dietas para Cães e Gatos';
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Planos alimentares em gramas para cães e gatos: emagrecimento, doença renal, pancreatite e gastrite. Atendimento online para todo o Brasil com a Dra. Thais Vieira.'
        );
      }
    } else if (activeView === 'legacy_presencial') {
      document.title = 'Atendimento Exclusivamente Online para Todo o Brasil | Dra. Thais Vieira';
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'A Dra. Thais Vieira atende exclusivamente online por videochamada para tutores de cães e gatos em todo o Brasil. Agende pelo WhatsApp.'
        );
      }
    }
  }, [activeView]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (activeView !== 'home') {
      navigateTo('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const offset = 120; // combined fixed header + ticket offset (72px + 40px)
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        const offset = 120;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 selection:text-[#111827] bg-[#FAF6F0] text-[#374151] overflow-x-hidden relative" id="inicio">

      {/* Subtle Warm Luxury Gradient Background Lights (DogUp warm aesthetic) */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none" id="ambient-layers">
        <div className="absolute top-[2%] left-[-8%] w-[55vw] h-[55vw] rounded-full bg-[#FFEADA]/50 blur-[140px] opacity-70" />
        <div className="absolute top-[28%] right-[-12%] w-[52vw] h-[52vw] rounded-full bg-[#FBE5E6]/40 blur-[150px] opacity-60" />
        <div className="absolute bottom-[18%] left-[-6%] w-[48vw] h-[48vw] rounded-full bg-[#FFF0E6]/50 blur-[140px] opacity-70" />
      </div>

      {/* Solid Fixed Top Header Bar */}
      <nav className="fixed top-0 left-0 right-0 w-full h-[76px] z-50 bg-[#F4EAE1]/95 backdrop-blur-md border-b-2 border-[#F6C4C8] shadow-[0_4px_12px_rgba(74,21,37,0.04)] flex items-center" id="main-nav">
        <div className="max-w-[1380px] mx-auto w-full flex justify-between items-center px-4 sm:px-6 md:px-8">
          {/* Logo: Quadrado roxo inclinado com patinha amarela */}
          <button 
            onClick={() => navigateTo("/")}
            className="flex items-center gap-3 bg-transparent border-none cursor-pointer text-left p-0 select-none group"
            aria-label="Dra. Thais Vieira - Página Inicial"
          >
            <div className="w-11 h-11 flex items-center justify-center transform -rotate-6 group-hover:rotate-0 transition-transform shrink-0">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 21.5s-8-4.9-10.2-9.8C.3 8.1 2.4 3.9 6.4 3.6c2.4-.2 4.2 1.1 5.6 3.1 1.4-2 3.2-3.3 5.6-3.1 4 .3 6.1 4.5 4.6 8.1C20 16.6 12 21.5 12 21.5z" fill="#4A1525" />
                <g transform="translate(12 12.4) scale(.5) translate(-12 -13.6)">
                <path d="M12 14C9.5 14 8 16 8 17.5C8 19.5 9.8 21 12 21C14.2 21 16 19.5 16 17.5C16 16 14.5 14 12 14Z" fill="#D49A3B" stroke="#4A1525" strokeWidth="1.5" />
                <circle cx="7.5" cy="11.5" r="2.2" fill="#D49A3B" stroke="#4A1525" strokeWidth="1.3" />
                <circle cx="10.5" cy="8.5" r="2.3" fill="#D49A3B" stroke="#4A1525" strokeWidth="1.3" />
                <circle cx="13.5" cy="8.5" r="2.3" fill="#D49A3B" stroke="#4A1525" strokeWidth="1.3" />
                <circle cx="16.5" cy="11.5" r="2.2" fill="#D49A3B" stroke="#4A1525" strokeWidth="1.3" />
                </g>
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight leading-none text-[#4A1525]">
                Dra. Thais Vieira
              </span>
              <span className="text-xs font-bold text-[#4A1525] tracking-wide mt-1">
                Nutrição Veterinária
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            <a href="#o-plano" onClick={(e) => scrollToSection(e, 'o-plano')} className="text-sm font-bold text-[#4A1525] hover:text-[#4A1525] transition-colors">O plano</a>
            <a href="#para-quem-e" onClick={(e) => scrollToSection(e, 'para-quem-e')} className="text-sm font-bold text-[#4A1525] hover:text-[#4A1525] transition-colors">Pets que eu atendo</a>
            <a href="#planos" onClick={(e) => scrollToSection(e, 'planos')} className="text-sm font-bold text-[#4A1525] hover:text-[#4A1525] transition-colors">Planos</a>
            <a href="#como-funciona" onClick={(e) => scrollToSection(e, 'como-funciona')} className="text-sm font-bold text-[#4A1525] hover:text-[#4A1525] transition-colors">Como funciona</a>
            <a href="#sobre" onClick={(e) => scrollToSection(e, 'sobre')} className="text-sm font-bold text-[#4A1525] hover:text-[#4A1525] transition-colors">Sobre</a>
            <a href="#duvidas" onClick={(e) => scrollToSection(e, 'duvidas')} className="text-sm font-bold text-[#4A1525] hover:text-[#4A1525] transition-colors">Dúvidas</a>
            <button 
              onClick={() => navigateTo('/blog')}
              className={`text-sm font-bold transition-colors bg-transparent border-none cursor-pointer p-0 ${activeView === 'blog_index' || activeView === 'blog_post' ? 'text-[#4A1525] underline underline-offset-4 decoration-2' : 'text-[#4A1525] hover:text-[#4A1525]'}`}
            >
              Blog
            </button>
            
            <button 
              onClick={() => openConsulta('online')}
              className="btn-ludico-amarelo px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider"
            >
              Agendar consulta
            </button>
          </div>

          {/* Mobile Menu Action Trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button 
              onClick={() => openConsulta('online')}
              className="btn-ludico-amarelo px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Agendar
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white text-[#4A1525] border-2 border-[#4A1525] shadow-[0_2px_0_#4A1525] cursor-pointer"
              aria-label="Abrir menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.18 }}
              className="absolute top-[80px] left-4 right-4 z-40 bg-[#F4EAE1] p-6 rounded-[28px] border-2 border-[#4A1525] shadow-[0_8px_0_#4A1525] flex flex-col gap-2.5 lg:hidden text-left max-h-[80vh] overflow-y-auto"
            >
              <a href="#o-plano" onClick={(e) => { scrollToSection(e, 'o-plano'); setIsMobileMenuOpen(false); }} className="text-sm font-bold text-[#4A1525] py-2 border-b border-[#F6C4C8]">O plano</a>
              <a href="#para-quem-e" onClick={(e) => { scrollToSection(e, 'para-quem-e'); setIsMobileMenuOpen(false); }} className="text-sm font-bold text-[#4A1525] py-2 border-b border-[#F6C4C8]">Pets que eu atendo</a>
              <a href="#planos" onClick={(e) => { scrollToSection(e, 'planos'); setIsMobileMenuOpen(false); }} className="text-sm font-bold text-[#4A1525] py-2 border-b border-[#F6C4C8]">Planos</a>
              <a href="#como-funciona" onClick={(e) => { scrollToSection(e, 'como-funciona'); setIsMobileMenuOpen(false); }} className="text-sm font-bold text-[#4A1525] py-2 border-b border-[#F6C4C8]">Como funciona</a>
              <a href="#sobre" onClick={(e) => { scrollToSection(e, 'sobre'); setIsMobileMenuOpen(false); }} className="text-sm font-bold text-[#4A1525] py-2 border-b border-[#F6C4C8]">Sobre</a>
              <a href="#duvidas" onClick={(e) => { scrollToSection(e, 'duvidas'); setIsMobileMenuOpen(false); }} className="text-sm font-bold text-[#4A1525] py-2 border-b border-[#F6C4C8]">Dúvidas</a>
              <button 
                onClick={() => { navigateTo('/blog'); setIsMobileMenuOpen(false); }} 
                className="text-sm font-bold text-[#4A1525] py-2 border-b border-[#F6C4C8] text-left bg-transparent cursor-pointer flex items-center justify-between"
              >
                <span>Blog de Nutrição</span>
                <span className="text-[10px] bg-[#4A1525] text-white font-bold px-2.5 py-0.5 rounded-full">Artigos</span>
              </button>
              
              <div className="pt-2 flex flex-col gap-2">
                <button 
                  onClick={() => { openConsulta('online'); setIsMobileMenuOpen(false); }}
                  className="btn-ludico-amarelo w-full py-3 rounded-2xl text-xs font-bold uppercase tracking-wider"
                >
                  Agendar consulta no WhatsApp
                </button>
                <div className="flex gap-2 pt-1">
                  <button 
                    onClick={() => { navigateTo('/escolha-de-racao'); setIsMobileMenuOpen(false); }}
                    className="flex-1 py-2 text-center text-xs font-bold text-[#4A1525] bg-white rounded-xl border border-[#F6C4C8]"
                  >
                    Orientação de Ração
                  </button>
                  <button 
                    onClick={() => { navigateTo('/blog'); setIsMobileMenuOpen(false); }}
                    className="flex-1 py-2 text-center text-xs font-bold text-[#4A1525] bg-white rounded-xl border border-[#F6C4C8]"
                  >
                    Blog Nutrição
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {/* View router switching */}
      {activeView === 'blog_index' && (
        <BlogIndexPage
          onSelectArticle={(slug) => navigateTo(`/blog/${slug}`)}
          onOpenConsulta={openConsulta}
          onNavigateHome={() => navigateTo('/')}
          onNavigateInternalLink={(url) => navigateTo(url)}
        />
      )}

      {activeView === 'blog_post' && (
        <BlogPostPage
          slug={activeSlug}
          onNavigateBlog={() => navigateTo('/blog')}
          onSelectArticle={(slug) => navigateTo(`/blog/${slug}`)}
          onOpenConsulta={openConsulta}
          onNavigateInternalLink={(url) => navigateTo(url)}
        />
      )}

      {activeView === 'commercial_landing' && (
        <CommercialLandingPage
          slugKey={activeCommercialKey}
          onNavigateBlog={() => navigateTo('/blog')}
          onOpenConsulta={openConsulta}
        />
      )}

      {activeView === 'escolha_de_racao' && (
        <EscolhaDeRacaoPage
          onOpenConsulta={() => openConsulta('racao')}
          onNavigateHome={() => navigateTo('/')}
          onNavigate={(url) => navigateTo(url)}
        />
      )}

      {activeView === 'legacy_presencial' && (
        <section className="pt-32 pb-24 px-4 md:px-8 max-w-4xl mx-auto text-center min-h-[70vh] flex flex-col justify-center items-center">
          <div className="bg-white border-2 border-[#4A1525]/30 rounded-3xl p-8 sm:p-12 shadow-xl max-w-2xl text-left space-y-6">
            <span className="inline-block bg-[#4A1525]/10 text-[#4A1525] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
              Informação de Atendimento
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#111827] font-display">
              Atendimento Nutricional Exclusivamente Online para Todo o Brasil
            </h1>
            <p className="text-stone-700 font-medium text-sm sm:text-base leading-relaxed">
              A <strong>Dra. Thais Vieira (CRMV-SP 55784)</strong> agora realiza todos os atendimentos nutricionais de forma <strong>exclusivamente online por videochamada</strong> para tutores de cães e gatos em todo o Brasil.
            </p>
            <div className="bg-[#FCEEEF] p-5 rounded-2xl border border-[#4A1525]/20 space-y-2">
              <p className="text-xs sm:text-sm font-bold text-[#111827]">
                O que você recebe no conforto da sua casa:
              </p>
              <ul className="text-xs sm:text-sm text-stone-700 space-y-1.5 pl-4 list-disc font-medium">
                <li>Consulta individualizada por videochamada com escuta atenta da rotina;</li>
                <li>Plano alimentar personalizado completo e calculado em gramas;</li>
                <li>30 dias de acompanhamento contínuo direto no WhatsApp para dúvidas e ajustes.</li>
              </ul>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => openWhatsApp('Olá, Dra. Thais! Vim pelo site e gostaria de saber os horários da consulta nutricional online para meu pet.', 'legacy_presencial')}
                className="w-full sm:w-auto py-4 px-8 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-2xl text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer border-none"
              >
                <Calendar size={16} />
                <span>Consultar horários no WhatsApp</span>
              </button>
              <button
                onClick={() => navigateTo('/')}
                className="w-full sm:w-auto py-4 px-6 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold rounded-2xl text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center cursor-pointer border-none"
              >
                Voltar para Início
              </button>
            </div>
          </div>
        </section>
      )}

      {activeView === 'home' && (
        <NaturalFeedingLanding
          openConsulta={openConsulta}
          openWhatsApp={openWhatsApp}
          navigateTo={navigateTo}
          photos={photos}
          currentPhotoIndex={currentPhotoIndex}
          setCurrentPhotoIndex={setCurrentPhotoIndex}
          setIsPrivacyModalOpen={setIsPrivacyModalOpen}
          setPrivacyModalTab={setPrivacyModalTab}
        />
      )}

      {activeView !== 'home' && (
        <footer className="py-20 px-4 md:px-8 border-t border-stone-200/50 bg-[#FAF7F1] text-stone-700 font-sans text-xs">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start text-left mb-16">
            
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-2">
                <Heart className="text-[#4A1525] shrink-0" size={16} fill="currentColor" />
                <span className="text-sm font-bold text-[#111827] font-display">Dra. Thais Vieira</span>
              </div>
              <p className="text-stone-700 font-medium max-w-sm leading-relaxed">
                Médica veterinária com pós-graduação em nutrição animal. Atendimento nutricional para cães e gatos exclusivamente online por videochamada para tutores de todo o Brasil.
              </p>
              <p className="text-xs font-bold text-[#4A1525]">
                CRMV-SP 55784 • Atendimento 100% Online
              </p>
              <div className="pt-1.5 flex items-center">
                <a 
                  href="https://www.instagram.com/thaisvieiravet" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#4A1525]/5 text-[#4A1525] hover:bg-[#4A1525]/10 px-3 py-1.5 rounded-full font-semibold transition-all duration-300"
                >
                  <Instagram size={14} className="stroke-[2.5]" />
                  <span>Siga no Instagram</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h4 className="text-[10px] font-bold tracking-widest uppercase text-[#111827]">Atendimento</h4>
              <ul className="space-y-2.5 font-medium text-stone-600">
                <li>
                  <button onClick={() => navigateTo('/escolha-de-racao')} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0 font-medium text-xs">
                    Orientação de Ração
                  </button>
                </li>
                <li>
                  <button onClick={() => openConsulta('online')} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0 font-medium text-xs">
                    Consulta de Nutrição Veterinária Online
                  </button>
                </li>
                <li>
                  <button onClick={() => { scrollToSection({ preventDefault: () => {} } as any, 'ajuda'); }} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0 font-medium text-xs">
                    Nutricionista para Gatos
                  </button>
                </li>
                <li>
                  <button onClick={() => openConsulta('online')} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0 font-medium text-xs">
                    Atendimento Online Brasil
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h4 className="text-[10px] font-bold tracking-widest uppercase text-[#111827]">Blog</h4>
              <ul className="space-y-2 font-medium text-stone-600">
                <li>
                  <button onClick={() => navigateTo('/blog')} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0 font-semibold text-xs">
                    Blog de Nutrição Pet
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('/nutricao-pet-online/')} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0">
                    Consulta Nutricional Online
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('/alimentacao-natural-para-caes/')} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0">
                    Alimentação Natural Cães
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('/alimentacao-natural-para-gatos/')} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0">
                    Alimentação Natural Gatos
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('/como-escolher-a-melhor-racao/')} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0">
                    Como Escolher Ração
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('/qual-racao-dar-para-filhote/')} className="hover:text-[#4A1525] text-left cursor-pointer border-none bg-transparent p-0">
                    Ração para Filhote
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-4">
              <h4 className="text-[10px] font-bold tracking-widest uppercase text-[#111827]">Legal & Transparência</h4>
              <p className="leading-relaxed text-stone-600 text-xs">
                Aviso: Os atendimentos destinam-se exclusivamente ao planejamento alimentar preventivo, à escolha de rações e ao equilíbrio nutricional de cães e gatos (CRMV-SP 55784), não substituindo consultas clínicas presenciais de emergência.
              </p>
              <div className="flex flex-col gap-2 pt-1 text-xs">
                <button 
                  onClick={() => { setPrivacyModalTab('privacy'); setIsPrivacyModalOpen(true); }}
                  className="text-[#4A1525] hover:text-[#ff2eb7] hover:underline text-left cursor-pointer border-none bg-transparent p-0 font-semibold"
                >
                  Política de Privacidade (LGPD)
                </button>
                <button 
                  onClick={() => { setPrivacyModalTab('terms'); setIsPrivacyModalOpen(true); }}
                  className="text-[#4A1525] hover:text-[#ff2eb7] hover:underline text-left cursor-pointer border-none bg-transparent p-0 font-semibold"
                >
                  Termos de Uso & Responsabilidade
                </button>
              </div>
              <p className="text-stone-500 font-semibold text-[11px] pt-1">
                Dra. Thais Vieira • CRMV-SP 55784<br />
                Atendimento 100% Online em Todo o Brasil • Contato: thaisvieiravet18@gmail.com
              </p>
            </div>

          </div>

          <div className="border-t border-stone-200/40 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px]">
            <p>© {new Date().getFullYear()} Dra. Thais Vieira • CRMV-SP 55784. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <button 
                onClick={() => { setPrivacyModalTab('privacy'); setIsPrivacyModalOpen(true); }} 
                className="text-stone-500 hover:text-stone-700 underline cursor-pointer border-none bg-transparent p-0"
              >
                Privacidade
              </button>
              <button 
                onClick={() => { setPrivacyModalTab('terms'); setIsPrivacyModalOpen(true); }} 
                className="text-stone-500 hover:text-stone-700 underline cursor-pointer border-none bg-transparent p-0"
              >
                Termos
              </button>
            </div>
            <p className="font-medium">Orientação nutricional independente e sem vínculo com marcas.</p>
          </div>
        </div>
      </footer>
      )}

      {/* Interactive Modal instances */}
      <PrivacyPolicyModal isOpen={isPrivacyModalOpen} onClose={() => setIsPrivacyModalOpen(false)} defaultTab={privacyModalTab} />

      {/* Dynamic WhatsApp attention-grabber float */}
      <WhatsAppFloat />

    </div>
  );
}
