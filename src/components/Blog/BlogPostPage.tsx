import React, { useEffect } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Sparkles, 
  CheckCircle2, 
  ShieldAlert, 
  ArrowRight, 
  Share2, 
  Bookmark,
  MessageCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { BLOG_ARTICLES } from '../../data/blogArticles';
import { BlogArticle } from '../../types/blog';
import {
  TigelaPetIcon,
  CoxinhaIcon,
  CenouraIcon
} from '../PlayfulIllustrations';

interface BlogPostPageProps {
  slug: string;
  onNavigateBlog: () => void;
  onSelectArticle: (slug: string) => void;
  onOpenConsulta: (format: 'online' | 'presencial' | 'insurance') => void;
  onNavigateInternalLink: (url: string) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  slug,
  onNavigateBlog,
  onSelectArticle,
  onOpenConsulta,
  onNavigateInternalLink,
}) => {
  const cleanSlug = slug.replace(/\/$/, '');
  const article = BLOG_ARTICLES.find(
    (a) => a.slug === cleanSlug || (a.aliases && a.aliases.includes(cleanSlug))
  ) || BLOG_ARTICLES[0];

  // Update Page SEO Document Title and Meta Description
  useEffect(() => {
    if (article) {
      document.title = article.metaTitle || `${article.title} | Blog Dra. Thais Vieira`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', article.metaDescription);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article, slug]);

  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  // Helper to convert markdown content into styled HTML blocks with internal links
  const renderFormattedMarkdown = (markdown: string) => {
    const lines = markdown.split('\n');
    const elements: React.ReactNode[] = [];
    let currentList: string[] = [];
    let keyIdx = 0;

    const flushList = () => {
      if (currentList.length > 0) {
        elements.push(
          <ul key={`ul-${keyIdx++}`} className="space-y-2.5 my-5 pl-6 list-disc text-[#2E1048]/90 text-base md:text-lg leading-relaxed font-medium">
            {currentList.map((item, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: parseInlineFormatting(item) }} />
            ))}
          </ul>
        );
        currentList = [];
      }
    };

    lines.forEach((line) => {
      const trimmed = line.trim();

      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        currentList.push(trimmed.substring(2));
        return;
      } else {
        flushList();
      }

      if (!trimmed) {
        return;
      }

      if (trimmed.startsWith('## ')) {
        elements.push(
          <h2 key={`h2-${keyIdx++}`} className="font-display font-bold text-2xl sm:text-3xl text-[#2E1048] mt-10 mb-4 pt-6 border-t-2 border-[#F4EAFB] text-left leading-tight">
            {trimmed.replace('## ', '')}
          </h2>
        );
      } else if (trimmed.startsWith('### ')) {
        elements.push(
          <h3 key={`h3-${keyIdx++}`} className="font-display font-bold text-xl sm:text-2xl text-[#A338B9] mt-8 mb-3 text-left">
            {trimmed.replace('### ', '')}
          </h3>
        );
      } else if (trimmed.startsWith('> ')) {
        elements.push(
          <blockquote key={`bq-${keyIdx++}`} className="bg-[#FAF2FF] border-l-4 border-[#A338B9] p-5 rounded-r-2xl my-6 text-[#2E1048] text-base md:text-lg font-medium italic text-left shadow-sm">
            <span dangerouslySetInnerHTML={{ __html: parseInlineFormatting(trimmed.replace('> ', '')) }} />
          </blockquote>
        );
      } else if (trimmed === '---') {
        elements.push(<hr key={`hr-${keyIdx++}`} className="my-8 border-t-2 border-[#E4CCF2]" />);
      } else {
        elements.push(
          <p key={`p-${keyIdx++}`} className="text-[#2E1048]/90 text-base md:text-lg leading-relaxed mb-5 text-left font-sans">
            <span dangerouslySetInnerHTML={{ __html: parseInlineFormatting(trimmed) }} />
          </p>
        );
      }
    });

    flushList();
    return elements;
  };

  const parseInlineFormatting = (text: string) => {
    // Bold formatting **text**
    let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-[#2E1048]">$1</strong>');
    // Italic formatting *text*
    formatted = formatted.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
    // Internal markdown links [anchor](url)
    formatted = formatted.replace(
      /\[(.*?)\]\((.*?)\)/g,
      '<a href="$2" class="text-[#A338B9] font-bold underline hover:text-[#6A1FB0] transition-colors internal-blog-link">$1</a>'
    );
    return formatted;
  };

  // Intercept click on internal links
  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const link = target.closest('a');
    if (link && link.classList.contains('internal-blog-link')) {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (href) {
        onNavigateInternalLink(href);
      }
    }
  };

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
        <div className="flex items-center gap-2 text-xs font-semibold text-[#2E1048]/70 mb-8 text-left flex-wrap">
          <button
            onClick={onNavigateBlog}
            className="btn-ludico-branco text-xs font-bold py-1.5 px-3.5 rounded-full flex items-center gap-1.5 border-2 border-[#2E1048] shadow-[0_2px_0_#2E1048] cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Voltar ao Blog</span>
          </button>
          <span>/</span>
          <span className="bg-[#F4EAFB] text-[#A338B9] border border-[#E4CCF2] font-bold px-2.5 py-0.5 rounded-full text-[11px]">
            {article.category}
          </span>
          <span>/</span>
          <span className="text-[#2E1048] font-bold truncate max-w-[240px]">
            {article.title}
          </span>
        </div>

        {/* Featured Hero Banner Image */}
        <div className="rounded-[32px] overflow-hidden border-2 border-[#2E1048] shadow-[0_8px_0_#2E1048] mb-8 bg-[#F4EAFB] aspect-[16/9] max-h-[460px] relative">
          <img
            src={article.image}
            alt={article.imageAlt}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
          />
          <span className="absolute top-4 left-4 bg-[#FFD447] text-[#2E1048] border-2 border-[#2E1048] font-bold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-[0_3px_0_#2E1048]">
            {article.category}
          </span>
        </div>

        {/* Article Meta Header */}
        <header className="text-left space-y-4 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold text-[#A338B9] bg-[#F4EAFB] border border-[#E4CCF2] px-3 py-1 rounded-full flex items-center gap-1.5">
              <Calendar size={13} /> {article.publishDate}
            </span>
            <span className="text-xs font-bold text-[#2E1048]/80 bg-white border border-[#2E1048]/30 px-3 py-1 rounded-full flex items-center gap-1.5">
              <Clock size={13} className="text-[#A338B9]" /> {article.readTime}
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#2E1048] tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#2E1048]/85 font-medium leading-relaxed">
            {article.summary}
          </p>

          {/* Author Card */}
          <div className="flex items-center justify-between gap-4 p-4 sm:p-5 bg-[#FAF2FF] border-2 border-[#2E1048] rounded-2xl shadow-[0_4px_0_#2E1048] my-6">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#A338B9] text-white border-2 border-[#2E1048] shadow-[0_2px_0_#2E1048] flex items-center justify-center font-bold">
                <User size={22} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold text-[#2E1048]">
                  {article.author.name} <span className="text-xs font-semibold text-[#A338B9]">• {article.author.crmv || 'CRMV-SP 55784'}</span>
                </span>
                <span className="text-xs font-bold text-[#6A1FB0]">
                  {article.author.role}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.share) {
                    navigator.share({ title: article.title, url: window.location.href });
                  } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copiado para a área de transferência!');
                  }
                }}
                className="btn-ludico-branco p-2.5 rounded-xl border-2 border-[#2E1048] shadow-[0_2px_0_#2E1048] text-[#2E1048] cursor-pointer"
                title="Compartilhar Artigo"
              >
                <Share2 size={16} />
              </button>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div
          onClick={handleContainerClick}
          className="bg-white border-2 border-[#2E1048] rounded-[32px] p-6 sm:p-10 md:p-12 shadow-[0_8px_0_#2E1048] mb-12"
        >
          {renderFormattedMarkdown(article.contentMarkdown)}
        </div>

        {/* Playful DogUp Consultation Conversion Card */}
        <section className="bg-[#A338B9] text-white rounded-[32px] border-2 border-[#2E1048] shadow-[0_8px_0_#2E1048] p-8 sm:p-10 my-10 text-left relative overflow-hidden">
          
          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 bg-[#FFD447] text-[#2E1048] border-2 border-[#2E1048] shadow-[0_2px_0_#2E1048] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Consulta Nutricional Online • CRMV-SP 55784</span>
            </div>

            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
              Precisa de ajuda profissional para a rotina do seu pet?
            </h3>

            <p className="text-white/95 text-sm sm:text-base font-medium leading-relaxed">
              {article.ctaText}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => onOpenConsulta('online')}
                className="btn-ludico-amarelo px-8 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_4px_0_#2E1048]"
              >
                <MessageCircle size={17} />
                <span>AGENDAR NO WHATSAPP • R$ 200</span>
              </button>

              <button
                onClick={() => onNavigateInternalLink('/escolha-de-racao')}
                className="btn-ludico-branco px-6 py-4 rounded-full text-xs font-bold uppercase tracking-wider border-2 border-[#2E1048] shadow-[0_4px_0_#2E1048]"
              >
                Orientação de Ração (R$ 150)
              </button>
            </div>
          </div>

          {/* Decorative bowl watermark */}
          <div className="absolute -bottom-10 -right-10 opacity-15 pointer-events-none">
            <TigelaPetIcon size={200} showShadow={false} />
          </div>
        </section>

        {/* Veterinary Responsibility Disclaimer */}
        <section className="bg-[#FFF9E6] border-2 border-[#2E1048] rounded-2xl p-5 mb-12 text-left flex items-start gap-3.5 shadow-[0_3px_0_#2E1048]">
          <ShieldAlert size={22} className="text-[#A338B9] shrink-0 mt-0.5" />
          <div className="text-xs text-[#2E1048] font-medium leading-relaxed space-y-1">
            <p className="font-bold uppercase tracking-wider text-[#2E1048]">
              Aviso de Responsabilidade Veterinária:
            </p>
            <p className="text-[#2E1048]/85">
              Este conteúdo tem finalidade estritamente informativa e educativa sobre manejo alimentar de cães e gatos. As orientações não substituem o atendimento presencial de emergência em clínicas ou hospitais veterinários.
            </p>
          </div>
        </section>

        {/* Related Articles */}
        <section className="mt-16 text-left space-y-6">
          <div className="flex items-center justify-between pb-3 border-b-2 border-[#E4CCF2]">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#2E1048]">
              Outros artigos recomendados no Blog
            </h3>
            <button
              onClick={onNavigateBlog}
              className="text-xs font-bold text-[#A338B9] hover:underline flex items-center gap-1 cursor-pointer border-none bg-transparent"
            >
              <span>Ver todos</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <article
                key={rel.id}
                onClick={() => onSelectArticle(rel.slug)}
                className="bg-white border-2 border-[#2E1048] rounded-3xl p-5 shadow-[0_5px_0_#2E1048] hover:shadow-[0_7px_0_#A338B9] hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between text-left group"
              >
                <div className="space-y-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#2E1048] bg-[#FFD447] border border-[#2E1048] px-2.5 py-1 rounded-full inline-block shadow-sm">
                    {rel.category}
                  </span>
                  <h4 className="font-display font-bold text-sm text-[#2E1048] group-hover:text-[#A338B9] transition-colors leading-snug line-clamp-2">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-[#2E1048]/75 line-clamp-3 leading-relaxed">
                    {rel.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F4EAFB] mt-4 flex items-center justify-between text-xs font-bold text-[#A338B9]">
                  <span>Ler artigo</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};
