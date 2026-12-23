import React, { useState } from 'react';
import { 
  Search, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Filter, 
  BookOpen, 
  Heart, 
  User, 
  CheckCircle2,
  X,
  MessageCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '../../data/blogArticles';
import { BlogCategory } from '../../types/blog';
import {
  CoxinhaIcon,
  PeixeIcon,
  CenouraIcon,
  FolhaIcon,
  OvoIcon,
  OssinhoIcon,
  TigelaPetIcon,
  SectionDivider
} from '../PlayfulIllustrations';

interface BlogIndexPageProps {
  onSelectArticle: (slug: string) => void;
  onNavigateCategory?: (category: BlogCategory) => void;
  onOpenConsulta: (format: 'online' | 'presencial' | 'insurance') => void;
  onNavigateHome: () => void;
  onNavigateInternalLink?: (url: string) => void;
}

export const BlogIndexPage: React.FC<BlogIndexPageProps> = ({
  onSelectArticle,
  onOpenConsulta,
  onNavigateHome,
  onNavigateInternalLink,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Update Document title and meta description for SEO
  React.useEffect(() => {
    document.title = 'Blog de Nutrição Pet | Dra. Thais Vieira';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Artigos sobre nutrição pet, escolha de ração, alimentação natural para cães e gatos, primeiro pet e orientação nutricional veterinária.'
      );
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Artigos sobre nutrição pet, escolha de ração, alimentação natural para cães e gatos, primeiro pet e orientação nutricional veterinária.';
      document.head.appendChild(meta);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredArticles = BLOG_ARTICLES.filter((article) => {
    const matchesCategory =
      selectedCategory === 'Todos' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.mainKeyword.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.secondaryKeywords.some((kw) =>
        kw.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = BLOG_ARTICLES.find(
    (a) => a.slug === 'qual-racao-dar-para-filhote'
  ) || BLOG_ARTICLES[0];

  return (
    <div className="min-h-screen bg-[#FFFBF2] pt-24 pb-20 text-[#4A1525] font-sans relative selection:bg-[#EDB64F] selection:text-[#4A1525]">
      
      {/* Subtle Warm Gradient Ambient Layers */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[2%] left-[-8%] w-[50vw] h-[50vw] rounded-full bg-[#FFEADA]/50 blur-[130px] opacity-70" />
        <div className="absolute top-[30%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#FCE8EA]/40 blur-[140px] opacity-60" />
        <div className="absolute bottom-[10%] left-[-5%] w-[45vw] h-[45vw] rounded-full bg-[#FFF0E6]/50 blur-[130px] opacity-70" />
      </div>

      {/* Top Banner / Hero Header */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 mb-12">
        <div className="bg-[#FADADD] border-2 border-[#4A1525] rounded-[32px] p-8 sm:p-12 shadow-[0_8px_0_#4A1525] text-left relative overflow-hidden">
          
          {/* Floating decorative playful ingredients */}
          <div className="absolute top-4 right-6 hidden sm:block opacity-90 pointer-events-none transform rotate-12">
            <CoxinhaIcon size={48} />
          </div>
          <div className="absolute bottom-6 right-20 hidden md:block opacity-90 pointer-events-none transform -rotate-12">
            <CenouraIcon size={46} />
          </div>
          <div className="absolute top-1/2 right-4 hidden lg:block opacity-80 pointer-events-none">
            <PeixeIcon size={44} />
          </div>

          <div className="max-w-2xl relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 bg-white text-[#8A2E45] border-2 border-[#4A1525] shadow-[0_2px_0_#4A1525] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <BookOpen size={14} className="text-[#8A2E45]" />
              <span>Portal Educativo • Nutrição Veterinária</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#4A1525] tracking-tight leading-tight">
              Blog de Nutrição para Cães e Gatos
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#4A1525]/85 font-medium leading-relaxed">
              Guias técnicos e descomplicados preparados pela <strong>Dra. Thais Vieira (CRMV-SP 55784)</strong> para você alimentar seu pet com saúde, segurança e muita alegria.
            </p>

            {/* Playful Search Bar */}
            <div className="pt-2 max-w-xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A1525]/60" size={20} />
                <input
                  type="text"
                  placeholder="Pesquisar rações, filhotes, alimentação natural, porções..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border-2 border-[#4A1525] rounded-2xl py-3.5 pl-12 pr-10 text-sm font-semibold text-[#4A1525] placeholder-[#4A1525]/45 shadow-[0_4px_0_#4A1525] focus:outline-none focus:shadow-[0_6px_0_#8A2E45] transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F6C4C8] text-[#4A1525] flex items-center justify-center cursor-pointer border-none"
                    aria-label="Limpar busca"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter Bar */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 mb-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-[#8A2E45]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#4A1525]/70">
              Categorias em Destaque:
            </span>
          </div>

        </div>

        {/* Category Pills */}
        <div className="flex flex-nowrap sm:flex-wrap gap-2.5 overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => setSelectedCategory('Todos')}
            className={`shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer border-2 border-[#4A1525] select-none ${
              selectedCategory === 'Todos'
                ? 'bg-[#8A2E45] text-white shadow-[0_4px_0_#4A1525]'
                : 'bg-white text-[#4A1525] shadow-[0_2px_0_#4A1525] hover:bg-[#FADADD]'
            }`}
          >
            Todos os Artigos ({BLOG_ARTICLES.length})
          </button>

          {BLOG_CATEGORIES.map((cat) => {
            const count = BLOG_ARTICLES.filter((a) => a.category === cat).length;
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer border-2 border-[#4A1525] select-none flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#8A2E45] text-white shadow-[0_4px_0_#4A1525]'
                    : 'bg-white text-[#4A1525] shadow-[0_2px_0_#4A1525] hover:bg-[#FADADD]'
                }`}
              >
                <span>{cat}</span>
                {count > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected ? 'bg-white text-[#8A2E45]' : 'bg-[#FADADD] text-[#4A1525]'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Weekly Article (Show when no search is active and category is 'Todos') */}
      {selectedCategory === 'Todos' && !searchQuery && featuredArticle && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-[#EDB64F] text-[#4A1525] border-2 border-[#4A1525] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-[0_2px_0_#4A1525] flex items-center gap-1.5">
              <Sparkles size={13} className="text-[#4A1525]" />
              Artigo em Destaque da Semana
            </span>
          </div>

          <div className="bg-white rounded-[32px] border-2 border-[#4A1525] shadow-[0_8px_0_#4A1525] overflow-hidden grid grid-cols-1 lg:grid-cols-12 text-left group">
            {/* Image Side */}
            <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-full bg-[#FADADD] border-b-2 lg:border-b-0 lg:border-r-2 border-[#4A1525] overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.imageAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-4 left-4 bg-[#EDB64F] text-[#4A1525] border-2 border-[#4A1525] font-bold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-[0_3px_0_#4A1525]">
                {featuredArticle.category}
              </span>
              <span className="absolute bottom-4 right-4 bg-white/95 text-[#4A1525] border border-[#4A1525] font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                <Clock size={13} className="text-[#8A2E45]" />
                {featuredArticle.readTime}
              </span>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-6 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-semibold text-[#4A1525]/70">
                  <span className="flex items-center gap-1">
                    <Calendar size={13} className="text-[#8A2E45]" />
                    {featuredArticle.publishDate}
                  </span>
                  <span>•</span>
                  <span>Por Dra. Thais Vieira (CRMV-SP 55784)</span>
                </div>

                <h2 
                  onClick={() => onSelectArticle(featuredArticle.slug)}
                  className="font-display font-bold text-2xl sm:text-3xl text-[#4A1525] group-hover:text-[#8A2E45] transition-colors leading-tight cursor-pointer"
                >
                  {featuredArticle.title}
                </h2>

                <p className="text-sm sm:text-base text-[#4A1525]/80 leading-relaxed font-normal">
                  {featuredArticle.summary}
                </p>
              </div>

              <div className="pt-4 border-t-2 border-[#FADADD] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#8A2E45] border-2 border-[#4A1525] text-white flex items-center justify-center font-bold shadow-[0_2px_0_#4A1525]">
                    <User size={18} />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-[#4A1525] leading-tight">
                      {featuredArticle.author.name}
                    </span>
                    <span className="text-[11px] text-[#8A2E45] font-bold">
                      {featuredArticle.author.crmv || 'CRMV-SP 55784'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectArticle(featuredArticle.slug)}
                  className="btn-ludico-amarelo px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_0_#4A1525]"
                >
                  <span>Ler Artigo Completo</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Grid of Articles */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 mb-16">
        <div className="flex items-center justify-between mb-8 pb-3 border-b-2 border-[#F6C4C8]">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#4A1525]">
            {selectedCategory === 'Todos' ? 'Todos os Artigos Publicados' : `Artigos em ${selectedCategory}`}
          </h2>
          <span className="text-xs font-bold text-[#8A2E45] bg-[#FADADD] border border-[#F6C4C8] px-3 py-1 rounded-full">
            {filteredArticles.length} {filteredArticles.length === 1 ? 'artigo' : 'artigos'}
          </span>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border-2 border-[#4A1525] shadow-[0_6px_0_#4A1525] space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#FADADD] border-2 border-[#4A1525] mx-auto flex items-center justify-center">
              <Search size={24} className="text-[#8A2E45]" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#4A1525]">
              Nenhum artigo encontrado
            </h3>
            <p className="text-xs sm:text-sm text-[#4A1525]/75">
              Não encontramos nenhum artigo correspondente a &quot;{searchQuery}&quot;. Tente buscar por outros termos como &quot;ração&quot;, &quot;filhote&quot; ou &quot;natural&quot;.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
              className="btn-ludico-amarelo px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Limpar busca e ver todos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article.slug)}
                className="bg-white rounded-3xl border-2 border-[#4A1525] shadow-[0_6px_0_#4A1525] hover:shadow-[0_8px_0_#8A2E45] hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col justify-between text-left cursor-pointer group"
              >
                <div>
                  {/* Image header */}
                  <div className="relative h-48 sm:h-52 overflow-hidden border-b-2 border-[#4A1525] bg-[#FADADD]">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 bg-[#EDB64F] text-[#4A1525] border-2 border-[#4A1525] text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-[0_2px_0_#4A1525]">
                      {article.category}
                    </span>
                    <span className="absolute bottom-3 right-3 bg-white/95 text-[#4A1525] border border-[#4A1525] font-bold text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                      <Clock size={12} className="text-[#8A2E45]" />
                      {article.readTime}
                    </span>
                  </div>

                  {/* Body text */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-[#8A2E45]">
                      <Calendar size={12} />
                      <span>{article.publishDate}</span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-[#4A1525] group-hover:text-[#8A2E45] transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4A1525]/75 leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>
                </div>

                {/* Footer action */}
                <div className="p-6 pt-0 border-t border-[#FADADD] mt-2 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#4A1525]/70">
                    {article.author.name}
                  </span>
                  <span className="text-xs font-bold text-[#8A2E45] group-hover:text-[#6B1F35] flex items-center gap-1.5 transition-colors">
                    <span>Ler artigo</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Signature DogUp Purple CTA Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="bg-[#8A2E45] text-white rounded-[32px] border-2 border-[#4A1525] shadow-[0_8px_0_#4A1525] p-8 sm:p-12 text-center md:text-left relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="space-y-4 max-w-2xl relative z-10">
            <span className="inline-flex items-center gap-1.5 bg-[#EDB64F] text-[#4A1525] border-2 border-[#4A1525] shadow-[0_2px_0_#4A1525] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 size={15} /> Atendimento 100% Online em Todo o Brasil
            </span>

            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white leading-tight">
              Quer uma orientação personalizada para o seu cão ou gato?
            </h2>

            <p className="text-white/95 text-sm sm:text-base font-medium leading-relaxed">
              Agende sua consulta com a <strong>Dra. Thais Vieira (CRMV-SP 55784)</strong> por videochamada. Receba um plano alimentar completo, cálculo em gramas e 30 dias de acompanhamento contínuo no WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-white/80 font-bold">
              <span>✓ Planos em Gramas</span>
              <span>•</span>
              <span>✓ Ração ou Alimentação Natural</span>
              <span>•</span>
              <span>✓ Suporte no WhatsApp</span>
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-center md:items-end gap-3 w-full sm:w-auto relative z-10">
            <button
              onClick={() => onOpenConsulta('online')}
              className="btn-ludico-amarelo px-8 py-4 sm:py-5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-[0_6px_0_#4A1525] w-full sm:w-auto"
            >
              <MessageCircle size={18} />
              <span>AGENDAR NO WHATSAPP • R$ 290</span>
            </button>
            <span className="text-[11px] text-white/80 text-center font-semibold">
              Atendimento por videochamada para todo o Brasil
            </span>
          </div>

          {/* Decorative background paw */}
          <div className="absolute -bottom-10 -right-10 opacity-15 pointer-events-none">
            <TigelaPetIcon size={220} showShadow={false} />
          </div>
        </div>
      </section>

    </div>
  );
};
