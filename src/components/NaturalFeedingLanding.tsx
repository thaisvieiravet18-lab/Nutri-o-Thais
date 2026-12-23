import React, { useEffect, useRef } from 'react';
import './naturalLanding.css';
import { Food, Plate, Wave, LineIcon, ICONS } from './LandingArt';

import marmitasPetImg from '../assets/images/foto_marmitinhas.webp';
import fotoNaturalCaseiraImg from '../assets/images/foto_natural_caseira.webp';
import simTigelaImg from '../assets/images/simulador_tigela_natural.webp';
import simRacaoImg from '../assets/images/simulador_racao.webp';
import fotoThaisImg from '../assets/images/foto_thais_remy.webp';
import fotoHeroImg from '../assets/images/foto_thais_hero.webp';
import fotoConsultaImg from '../assets/images/foto_consulta_online.webp';
import fotoEmagrecimentoImg from '../assets/images/foto_plano_emagrecimento.webp';
import fotoClinicoImg from '../assets/images/foto_plano_clinico.webp';
import fotoCaoImg from '../assets/images/foto_cao_comendo.webp';
import fotoGatoImg from '../assets/images/foto_gato_comendo.webp';

interface NaturalFeedingLandingProps {
  openConsulta: (format?: string) => void;
  openWhatsApp: (customMessage?: string, position?: string) => void;
  navigateTo: (path: string) => void;
  photos: Array<{ url: string; alt: string; className: string }>;
  currentPhotoIndex: number;
  setCurrentPhotoIndex: React.Dispatch<React.SetStateAction<number>>;
  setIsPrivacyModalOpen: (open: boolean) => void;
  setPrivacyModalTab: (tab: 'privacy' | 'terms') => void;
}

/* Mensagens prontas do WhatsApp (sem preço) */
const MSG_GERAL = 'Oi, Dra. Thais! Vim pelo site e quero saber qual plano faz sentido para o meu pet.';
const MSG_CONSULTA = 'Oi, Dra. Thais! Vim pelo site e quero saber da Consulta para o meu pet.';
const MSG_EMAGRECIMENTO = 'Oi, Dra. Thais! Vim pelo site e quero saber do Programa Peso Ideal para o meu pet.';
const MSG_CLINICO = 'Oi, Dra. Thais! Vim pelo site e quero saber do Programa Clínico para o meu pet.';

const DROP = 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z';

/* Seção 2 · Pets que eu atendo */
const PETS: Array<[string, string, string]> = [
  ['Acima do peso', 'Não pula mais no sofá, cansa no passeio, parou de brincar? Ele pode emagrecer sem passar fome.', ICONS.scale],
  ['Doença renal', 'A dieta certa para cada estágio da doença, ajustada a cada exame.', ICONS.pulse],
  ['Cálculo renal e urinário', 'Comida e água pensadas para o tipo de cálculo do seu pet.', DROP],
  ['Pancreatite', 'Menos gordura, refeições certas e menos risco de uma nova crise.', ICONS.split],
  ['Gastrite e estômago sensível', 'Vômito e diarreia que vão e voltam? O cuidado começa pelo prato.', ICONS.bowlx],
  ['Diabetes e cardíacos', 'Comida na medida certa para a insulina funcionar e com menos sódio para o coração trabalhar menos.', ICONS.heart],
  ['Alergia e coceira', 'Dieta de exclusão guiada para descobrir o que faz mal.', ICONS.swap],
  ['Seletivo ou com dificuldade para comer', 'Cheira e vira a cara, come pouco ou enjoa de tudo? Monto um cardápio que ele aceita, sem briga na hora de comer.', 'M4 11h16a8 8 0 0 1-16 0zM9 7c0-1.5 1-2 1-3.5M14 7c0-1.5 1-2 1-3.5'],
  ['Comida natural', 'Comida de verdade, sem errar ingrediente, quantidade ou suplemento.', ICONS.leaf],
  ['Filhotes, idosos e gatos exigentes', 'O plano certo para cada fase, e para o gato que cheira e vai embora.', ICONS.cat]
];
const PET_TONES = ['#F6C4C8', '#F2DDB6', '#F0AEB4', '#F6C4C8', '#F6C4C8', '#F2DDB6', '#F0AEB4', '#F6C4C8', '#F6C4C8', '#F2DDB6'];

/* Seção 3 · Planos */
type Plano = {
  id: string; destaque: boolean; selo: string; titulo: string; periodo: string; tagline: string; dor: string;
  ancora?: [string, string]; preco: string; parcela: string; porDia?: string; contagem: string; total: number;
  visiveis: string[]; resto: string[]; nota?: boolean;
  img: string; imgAlt: string; imgPos?: string; botao: string; msg: string; pos: string;
};
const PLANOS: Plano[] = [
  {
    id: 'consulta', destaque: false, selo: '', titulo: 'Consulta Nutricional', periodo: '30 dias',
    tagline: 'Para acertar o pote de uma vez e seguir com segurança.',
    dor: 'Chega de ração no olho, receita da internet e dúvida se está dando demais ou de menos. Você sai com o cardápio completo do seu pet, feito do zero só para ele.',
    preco: '290', parcela: 'investimento único, no Pix ou no cartão',
    porDia: 'Tudo isso para você saber exatamente o que colocar no pote, todos os dias.',
    contagem: '15 ENTREGAS INCLUÍDAS', total: 15,
    visiveis: [
      '1 hora de consulta individual comigo, por vídeo ou WhatsApp',
      'Plano alimentar personalizado, calculado em gramas, refeição por refeição',
      'Receitas com modo de fazer e preparo passo a passo',
      'Cardápio pensado para pets seletivos, que torcem o nariz para a comida',
      'Lista do que ele pode e do que nunca pode comer',
      '**30 dias de dúvidas direto comigo no WhatsApp'
    ],
    resto: [
      'Análise detalhada do histórico, da rotina e dos exames do seu pet',
      'Ração, comida natural ou os dois, do jeito que cabe na sua casa',
      'Alimentos escolhidos a dedo para o corpo e a saúde do seu pet',
      'Substituições prontas para variar o cardápio sem errar',
      'Transição guiada, dia a dia, para o intestino se adaptar',
      'A ração ideal indicada para ele',
      'Petiscos liberados, com nome e quantidade certa',
      'Suplementação personalizada para o seu pet',
      'Enriquecimento ambiental para a hora da comida'
    ],
    nota: true,
    img: fotoConsultaImg, imgAlt: 'Dra. Thais Vieira atendendo uma consulta nutricional online pelo computador', imgPos: 'center 40%',
    botao: 'AGENDAR CONSULTA', msg: MSG_CONSULTA, pos: 'plano_consulta'
  },
  {
    id: 'emagrecimento', destaque: true, selo: 'MAIS PROCURADO', titulo: 'Programa Peso Ideal', periodo: '3 meses',
    tagline: 'Para ele voltar a subir no sofá, sem passar fome.',
    dor: 'Dieta sozinha para no meio, e o seu pet não precisa passar fome para emagrecer. Aqui eu fico junto, ajustando o pote, até ele chegar ao peso ideal.',
    ancora: ['870', '123'], preco: '747', parcela: 'à vista no Pix ou 3x de R$ 249 no cartão',
    porDia: 'Um investimento de menos de R$ 9 por dia para ter alguém cuidando do pote dele com você.',
    contagem: '25 ENTREGAS EM 3 MESES', total: 25,
    visiveis: [
      '**As 15 entregas da Consulta Nutricional',
      'Peso-meta e ritmo de perda seguro, calculados para o corpo dele',
      'Pesagem a cada 15 dias, com o cardápio ajustado',
      'Petisco dentro da dieta: ninguém em casa precisa dizer não',
      'Plano de manutenção no fim, para o peso não voltar',
      '**3 meses de acompanhamento direto comigo no WhatsApp'
    ],
    resto: [
      'Plano novo sempre que o peso estacionar',
      'Troca de alimentos sempre que ele enjoar',
      'Guia para a família inteira seguir a mesma regra',
      'Rotina de passeios e brincadeiras para gastar energia, no ritmo dele',
      'Acompanhamento da evolução do peso, mês a mês'
    ],
    img: fotoEmagrecimentoImg, imgAlt: 'Cachorro golden ao lado do tutor que trabalha no notebook',
    botao: 'QUERO QUE MEU PET EMAGREÇA', msg: MSG_EMAGRECIMENTO, pos: 'plano_emagrecimento'
  },
  {
    id: 'clinico', destaque: false, selo: 'PARA PETS COM DIAGNÓSTICO', titulo: 'Programa Clínico', periodo: '4 meses',
    tagline: 'Para quando a comida virou parte do tratamento.',
    dor: 'Para o pet que precisa de mais atenção no pote: enjoa fácil, come pouco ou não aceita mais a ração terapêutica. Renal, cálculo, pancreatite, gastrite, diabetes, cardiopatia ou alergia. O remédio é do veterinário. O pote, a gente ajusta junto.',
    ancora: ['1.160', '163'], preco: '997', parcela: 'à vista no Pix ou 4x de R$ 249,25 no cartão',
    porDia: 'Um investimento de menos de R$ 9 por dia para não errar no pote de quem não pode errar.',
    contagem: '25 ENTREGAS EM 4 MESES', total: 25,
    visiveis: [
      '**As 15 entregas da Consulta Nutricional',
      'Dieta terapêutica calculada para a doença e o estágio dele',
      'Saída para o pet que recusa a ração terapêutica',
      'Receitas terapêuticas fáceis, que você consegue fazer em casa',
      'Ajuste do cardápio sempre que ele recusar a comida ou enjoar',
      '**4 meses comigo no WhatsApp: na dúvida, pergunte antes de oferecer'
    ],
    resto: [
      'Reavaliação mensal dos exames, com o plano alimentar atualizado',
      'Alimentação mista ou 100% natural, do jeito que ele aceita melhor',
      'Estratégias para o pet que come pouco ou tem dificuldade em se alimentar',
      'Petiscos seguros para a doença dele: carinho sem risco',
      'Suplementação indicada para o caso'
    ],
    img: fotoClinicoImg, imgAlt: 'Cachorro corgi feliz no colo do tutor, ao lado do notebook',
    botao: 'MEU PET TEM UM DIAGNÓSTICO', msg: MSG_CLINICO, pos: 'plano_clinico'
  }
];

const ItemPlano: React.FC<{ t: string }> = ({ t }) => (
  <li><span className="nl-check"><Check /></span><span>{t.startsWith('**') ? <strong>{t.slice(2)}</strong> : t}</span></li>
);

const FAIXA = ['ATENDIMENTO 100% ONLINE', 'CÃES E GATOS', 'FILHOTES, ADULTOS E IDOSOS', 'EMAGRECIMENTO', 'DOENÇA RENAL', 'PANCREATITE', 'GASTRITE', 'DIABETES', 'ALERGIA', 'PETS SELETIVOS', 'RAÇÃO, NATURAL OU MISTA', 'TODO O BRASIL'];
const CREDENCIAIS = ['Dra. Thais Vieira · CRMV-SP 55784', 'Pós-graduada em nutrição animal', '+200 pets atendidos', 'Atendimento em todo o Brasil'];

/* Seção 4 · linha de fotos */
const FOTOS = [
  { src: fotoNaturalCaseiraImg, alt: 'Porções de comida natural feita em casa, separadas em saquinhos para cada refeição', cap: 'Alimentação natural feita em casa', rot: '2deg' },
  { src: fotoCaoImg, alt: 'Cachorro preto e branco comendo no comedouro', cap: 'Cão comendo', rot: '-3deg' },
  { src: fotoGatoImg, alt: 'Gato branco comendo no comedouro', cap: 'Gato comendo', rot: '2deg' },
  { src: marmitasPetImg, alt: 'Marmitinhas de comida natural porcionadas e guardadas no congelador', cap: 'Marmitas prontas', rot: '-2deg' }
];

/* Seção 5 · Como funciona */
const PASSOS = [
  'Você me chama no WhatsApp e conta o caso do seu pet.',
  'Eu te digo qual plano faz sentido para ele.',
  'Consulta online por WhatsApp ou Google Meet, com os exames em mãos.',
  'Você recebe o plano em gramas e eu acompanho cada fase pelo WhatsApp.'
];

const DUVIDAS = [
  'Aceitação da nova comida', 'Quantidade das porções', 'Horários das refeições', 'Substituição de ingredientes',
  'Preparo e armazenamento', 'Petiscos', 'Resultado dos exames', 'Evolução do peso'
];

/* Seção 8 · Perguntas frequentes */
const FAQ: Array<[string, string]> = [
  ['A consulta é online? Atende todo o Brasil?', 'Sim. Atendo por WhatsApp ou Google Meet, em qualquer cidade do Brasil. Você não precisa sair de casa nem levar o pet a lugar nenhum.'],
  ['Qual a diferença entre a consulta e os planos?', 'A consulta entrega o cardápio completo do seu pet com 30 dias de dúvidas pelo WhatsApp. Os programas de 3 e 4 meses incluem tudo isso e mais: pesagens, reavaliações, trocas de alimentos e acompanhamento até o fim.'],
  ['Meu pet tem doença renal, pancreatite ou gastrite. Você atende?', 'Sim, no Programa Clínico. Eu analiso os exames e monto a dieta junto com o tratamento do veterinário dele.'],
  ['Atende gatos?', 'Sim, cães e gatos, de filhotes a idosos.'],
  ['Meu pet não come ração. Posso oferecer comida natural?', 'Sim. O plano pode ser só de comida natural, só de ração ou misto, com tudo calculado.'],
  ['O plano substitui o veterinário?', 'Não. A alimentação faz parte do tratamento, e eu trabalho junto com o veterinário do seu pet.']
];

/* Estilos só desta versão (carrossel no celular, cards de plano, linha de fotos) */
const LOCAL_CSS = `
.nl-pets { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 16px; }
.nl-pets .nl-perfil h3 { font-size: 20px; }
.nl-pets .nl-perfil p { font-size: 15px; }
.nl-pets .nl-perfil { background: #FFFFFF; border: 2px solid #4A1525; box-shadow: 0 8px 0 -2px #4A1525; }
.nl-pets .nl-perfil .blob { opacity: 1; background: #F6C4C8 !important; }
.nl-pets .nl-perfil .nl-ico { background: #F6C4C8 !important; width: 62px; height: 62px; }
.nl-pets .nl-perfil:nth-child(odd) { background: #4A1525; }
.nl-pets .nl-perfil:nth-child(odd) h3 { color: #FFFFFF; }
.nl-pets .nl-perfil:nth-child(odd) p { color: #F6C4C8; }
.nl-pets .nl-perfil:nth-child(odd) .blob { background: #8A2E45 !important; }
.nl-pets .nl-perfil:nth-child(odd) .nl-ico { border-color: #F6C4C8; }
.nl-planos { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 26px; align-items: stretch; }
.nl-plan { display: flex; flex-direction: column; background: #fff; color: #4A1525; border: 2px solid #4A1525; border-radius: 30px; overflow: hidden; box-shadow: 0 12px 0 -2px #4A1525; }
.nl-plan.dest { box-shadow: 0 12px 0 -2px #F6C4C8; outline: 4px solid #F6C4C8; outline-offset: -1px; }
.nl-plan li { display: flex; gap: 10px; align-items: flex-start; font-size: 15.5px; line-height: 1.45; color: #4A1525; }
.nl-fotos-row { display: flex; gap: 18px; justify-content: center; padding: 8px 4px 18px; }
.nl-fotos-row .nl-pola { width: 190px; flex: none; }
@media (min-width: 1024px) {
  .nl-pets { grid-template-columns: repeat(5, 1fr); }
}
#inicio, .nl { overflow-x: clip !important; }
.nl .nl-hero { padding-top: 44px; }
.nl-faixa { position: sticky; top: 76px; z-index: 49; background: #4A1525; color: #F4EAE1; height: 38px; overflow: hidden; display: flex; align-items: center; border-bottom: 2px solid #F6C4C8; }
.nl-faixa-trilho { display: flex; width: max-content; animation: nlFaixa 60s linear infinite; }
.nl-faixa:hover .nl-faixa-trilho { animation-play-state: paused; }
.nl-faixa-grupo { display: flex; align-items: center; gap: 18px; padding-right: 18px; white-space: nowrap; font-weight: 800; font-size: 12.5px; letter-spacing: .1em; }
.nl-faixa-dot { color: #EDB64F; font-size: 16px; }
@keyframes nlFaixa { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .nl-faixa-trilho { animation: none; } }
.nl-faixa { margin-top: 76px; }
.nl-swipe { display: none; }
.nl-hero-foto { -webkit-mask-image: linear-gradient(to bottom, #000 82%, transparent); mask-image: linear-gradient(to bottom, #000 82%, transparent); }
@media (max-width: 640px) {
  .nl .nl-hero { padding-top: 30px; padding-bottom: 28px; }
  .nl .nl-hero-grid { gap: 22px; }
  .nl-hero-foto { max-width: 340px !important; margin: 0 auto; }
  .nl .nl-wave { height: 54px; }
  .nl .nl-ident { padding-top: 36px; padding-bottom: 56px; }
  .nl .nl-plano { padding-top: 32px; padding-bottom: 64px; }
  .nl .nl-mista { padding-top: 36px; padding-bottom: 56px; }
  .nl .nl-30 { padding-bottom: 64px !important; }
  .nl .nl-sobre { padding-top: 56px !important; padding-bottom: 72px; }
  .nl #depoimentos, .nl #duvidas { padding-bottom: 60px !important; }
  .nl .nl-h2 { font-size: 30px; }
  .nl-swipe { display: block; text-align: center; margin: -22px 0 0; font-size: 13px; font-weight: 700; letter-spacing: .04em; color: #8A2E45; }
  .nl-creds { flex-wrap: nowrap !important; justify-content: flex-start !important; align-self: stretch; overflow-x: auto; margin: 0 -24px; padding: 2px 24px 6px; scrollbar-width: none; }
  .nl-creds::-webkit-scrollbar { display: none; }
  .nl-creds > span { flex: none; font-size: 13px !important; padding: 7px 12px !important; }
  .nl-planos { gap: 30px; }
  .nl-plan li { font-size: 15px; }
  .nl-faixa { height: 34px; }
  .nl-faixa-grupo { font-size: 11.5px; gap: 14px; padding-right: 14px; }
}
.nl-mais summary { list-style: none; cursor: pointer; }
.nl-mais summary::-webkit-details-marker { display: none; }
.nl-mais[open] .nl-mais-abrir { display: none; }
.nl-mais:not([open]) .nl-mais-fechar { display: none; }
/* ---------- Movimento ---------- */
.nl-progresso { position: absolute; left: 0; bottom: 0; height: 3px; width: 100%; background: #EDB64F; transform-origin: 0 50%; transform: scaleX(0); z-index: 2; pointer-events: none; }
@keyframes nlHeroFoto { from { opacity: 0; transform: translateX(60px) rotate(3deg) scale(.96); } to { opacity: 1; transform: none; } }
@keyframes nlBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
.nl-hero-foto { animation: nlHeroFoto 1.1s cubic-bezier(.2,.8,.2,1) .35s both, nlBob 7s ease-in-out 1.6s infinite; }
@keyframes nlRisco { from { stroke-dashoffset: 220; } to { stroke-dashoffset: 0; } }
.nl-h1 .u svg path { stroke-dasharray: 220; animation: nlRisco 1s cubic-bezier(.6,0,.2,1) 1.1s both; }
.nl-btn--amarelo { position: relative; overflow: hidden; isolation: isolate; }
.nl-btn--amarelo::after { content: ''; position: absolute; top: 0; bottom: 0; left: -60%; width: 40%; background: linear-gradient(100deg, transparent, rgba(255,255,255,.6), transparent); transform: skewX(-20deg); animation: nlBrilho 4.5s ease-in-out 2s infinite; pointer-events: none; z-index: -1; }
@keyframes nlBrilho { 0% { left: -60%; } 30%, 100% { left: 130%; } }
.nl-anim .nl-card.nl-rv:not(.is-in) { transform: translateY(44px) scale(.93) rotate(-1.5deg); }
.nl-anim .nl-plan.nl-rv:not(.is-in) { transform: translateY(60px) scale(.94); }
.nl-anim .nl-kicker.nl-rv:not(.is-in) { transform: translateX(-28px); }
.nl-anim .nl-pets > .nl-rv.is-in:nth-child(2), .nl-anim .nl-planos > .nl-rv.is-in:nth-child(2), .nl-anim ol > .nl-rv.is-in:nth-child(2), .nl-anim .nl-fotos-row > .nl-rv.is-in:nth-child(2) { transition-delay: .12s; }
.nl-anim .nl-pets > .nl-rv.is-in:nth-child(3), .nl-anim .nl-planos > .nl-rv.is-in:nth-child(3), .nl-anim ol > .nl-rv.is-in:nth-child(3), .nl-anim .nl-fotos-row > .nl-rv.is-in:nth-child(3) { transition-delay: .24s; }
.nl-anim .nl-pets > .nl-rv.is-in:nth-child(4), .nl-anim ol > .nl-rv.is-in:nth-child(4), .nl-anim .nl-fotos-row > .nl-rv.is-in:nth-child(4) { transition-delay: .36s; }
.nl-anim .nl-pets > .nl-rv.is-in:nth-child(5), .nl-anim .nl-fotos-row > .nl-rv.is-in:nth-child(5) { transition-delay: .48s; }
.nl-anim .nl-pets > .nl-rv.is-in:nth-child(6), .nl-anim .nl-fotos-row > .nl-rv.is-in:nth-child(6) { transition-delay: .6s; }
.nl-anim .nl-rv.is-in:hover { transition-delay: 0s; }
.nl-anim .nl-plan.nl-rv.is-in:hover { transform: translateY(-8px); transition-duration: .35s; }
.nl-plan > div:first-child { overflow: hidden; }
.nl-plan img { transition: transform .7s cubic-bezier(.2,.8,.2,1); }
.nl-plan:hover img { transform: scale(1.07); }
@keyframes nlBorda { 0%, 100% { outline-color: #F6C4C8; } 50% { outline-color: #EDB64F; } }
.nl-plan.dest { animation: nlBorda 3s ease-in-out infinite; }
@keyframes nlBalanca { 0%, 30%, 100% { transform: rotate(0); } 8% { transform: rotate(-6deg); } 16% { transform: rotate(5deg); } 24% { transform: rotate(-2deg); } }
.nl-selo { animation: nlBalanca 3.2s ease-in-out 1s infinite; transform-origin: 20% 50%; }
.nl-perfil .nl-ico { transition: transform .4s cubic-bezier(.3,1.5,.5,1); }
.nl-perfil:hover .nl-ico { transform: rotate(8deg) scale(1.1); }
.nl-anim .nl-phone-area .nl-bubble { transition: opacity .45s ease, transform .55s cubic-bezier(.3,1.5,.5,1); }
.nl-anim .nl-phone-area:not(.is-in) .nl-bubble { opacity: 0; transform: translateY(14px) scale(.7); }
.nl-anim .nl-phone-area.is-in .nl-bubble:nth-child(1) { transition-delay: .5s; }
.nl-anim .nl-phone-area.is-in .nl-bubble:nth-child(2) { transition-delay: .75s; }
.nl-anim .nl-phone-area.is-in .nl-bubble:nth-child(3) { transition-delay: 1s; }
.nl-anim .nl-phone-area.is-in .nl-bubble:nth-child(4) { transition-delay: 1.25s; }
.nl-anim .nl-phone-area.is-in .nl-bubble:nth-child(5) { transition-delay: 1.5s; }
.nl-anim .nl-phone-area.is-in .nl-bubble:nth-child(6) { transition-delay: 1.75s; }
.nl-anim .nl-phone-area.is-in .nl-bubble:nth-child(7) { transition-delay: 2s; }
.nl-anim .nl-phone-area.is-in .nl-bubble:nth-child(8) { transition-delay: 2.25s; }
@keyframes nlFone { 0%, 100% { transform: rotate(-3deg) translateY(0); } 50% { transform: rotate(-1.5deg) translateY(-12px); } }
.nl-phone { animation: nlFone 6s ease-in-out infinite; }
.nl-sobre .nl-rv img { transition: transform 1.3s cubic-bezier(.2,.8,.2,1); }
.nl-anim .nl-sobre .nl-rv:not(.is-in) img { transform: scale(1.15) translateY(24px); }
.nl-sobre svg circle[stroke-dasharray] { transform-box: view-box; transform-origin: 50% 50%; animation: nlGira 40s linear infinite; }
@keyframes nlEmpurra { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(8px); } }
.nl-swipe { animation: nlEmpurra 1.6s ease-in-out infinite; }
@media (pointer: fine) {
  .nl, .nl * { cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cg transform='translate%2816 16%29 scale%28.82%29 rotate%28-18%29 translate%28-16 -18.5%29'%3E%3Cg fill='%23F6C4C8' stroke='%234A1525' stroke-width='1.8' stroke-linejoin='round'%3E%3Cellipse cx='6.6' cy='14.2' rx='3.3' ry='4.1' transform='rotate%28-24 6.6 14.2%29'/%3E%3Cellipse cx='12.2' cy='8.6' rx='3.3' ry='4.1' transform='rotate%28-8 12.2 8.6%29'/%3E%3Cellipse cx='19.8' cy='8.6' rx='3.3' ry='4.1' transform='rotate%288 19.8 8.6%29'/%3E%3Cellipse cx='25.4' cy='14.2' rx='3.3' ry='4.1' transform='rotate%2824 25.4 14.2%29'/%3E%3Cpath d='M16 17.2c3.9 0 8.6 4.1 8.6 7.6 0 2.9-2.4 4.4-4.8 4.4-1.5 0-2.5-.7-3.8-.7s-2.3.7-3.8.7c-2.4 0-4.8-1.5-4.8-4.4 0-3.5 4.7-7.6 8.6-7.6z'/%3E%3C/g%3E%3Cg fill='%23fff' stroke='none' opacity='.75'%3E%3Cellipse cx='13.3' cy='21.6' rx='1.7' ry='1.1' transform='rotate%28-25 13.3 21.6%29'/%3E%3Ccircle cx='11.2' cy='7.4' r='.9'/%3E%3Ccircle cx='18.8' cy='7.4' r='.9'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") 15 6, auto; }
  .nl a, .nl button, .nl summary, .nl label, .nl [role=button], .nl input[type=range] { cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cg transform='translate%2816 16%29 scale%28.82%29 rotate%28-18%29 translate%28-16 -18.5%29'%3E%3Cg fill='%23EDB64F' stroke='%234A1525' stroke-width='1.8' stroke-linejoin='round'%3E%3Cellipse cx='6.6' cy='14.2' rx='3.3' ry='4.1' transform='rotate%28-24 6.6 14.2%29'/%3E%3Cellipse cx='12.2' cy='8.6' rx='3.3' ry='4.1' transform='rotate%28-8 12.2 8.6%29'/%3E%3Cellipse cx='19.8' cy='8.6' rx='3.3' ry='4.1' transform='rotate%288 19.8 8.6%29'/%3E%3Cellipse cx='25.4' cy='14.2' rx='3.3' ry='4.1' transform='rotate%2824 25.4 14.2%29'/%3E%3Cpath d='M16 17.2c3.9 0 8.6 4.1 8.6 7.6 0 2.9-2.4 4.4-4.8 4.4-1.5 0-2.5-.7-3.8-.7s-2.3.7-3.8.7c-2.4 0-4.8-1.5-4.8-4.4 0-3.5 4.7-7.6 8.6-7.6z'/%3E%3C/g%3E%3Cg fill='%23fff' stroke='none' opacity='.75'%3E%3Cellipse cx='13.3' cy='21.6' rx='1.7' ry='1.1' transform='rotate%28-25 13.3 21.6%29'/%3E%3Ccircle cx='11.2' cy='7.4' r='.9'/%3E%3Ccircle cx='18.8' cy='7.4' r='.9'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") 15 6, pointer; }
}
.nl-pegada { position: fixed; left: 0; top: 0; width: 20px; height: 20px; margin: -10px 0 0 -10px; pointer-events: none; z-index: 60; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cg transform='translate%2816 16%29 scale%28.82%29 rotate%280%29 translate%28-16 -18.5%29'%3E%3Cg fill='%23F0AEB4' stroke='%23F0AEB4' stroke-width='1.8' stroke-linejoin='round'%3E%3Cellipse cx='6.6' cy='14.2' rx='3.3' ry='4.1' transform='rotate%28-24 6.6 14.2%29'/%3E%3Cellipse cx='12.2' cy='8.6' rx='3.3' ry='4.1' transform='rotate%28-8 12.2 8.6%29'/%3E%3Cellipse cx='19.8' cy='8.6' rx='3.3' ry='4.1' transform='rotate%288 19.8 8.6%29'/%3E%3Cellipse cx='25.4' cy='14.2' rx='3.3' ry='4.1' transform='rotate%2824 25.4 14.2%29'/%3E%3Cpath d='M16 17.2c3.9 0 8.6 4.1 8.6 7.6 0 2.9-2.4 4.4-4.8 4.4-1.5 0-2.5-.7-3.8-.7s-2.3.7-3.8.7c-2.4 0-4.8-1.5-4.8-4.4 0-3.5 4.7-7.6 8.6-7.6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") center / contain no-repeat; animation: nlPegada 1.5s ease-out forwards; }
@keyframes nlPegada { 0% { opacity: 0; scale: .3; } 15% { opacity: .85; scale: 1; } 100% { opacity: 0; scale: .9; } }
@media (max-width: 700px) {
  .nl-pets { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 14px; margin: 0 -24px; padding: 6px 24px 18px; scrollbar-width: none; }
  .nl-pets::-webkit-scrollbar { display: none; }
  .nl-pets .nl-perfil { flex: 0 0 76%; scroll-snap-align: center; }
  .nl-fotos-row { justify-content: flex-start; overflow-x: auto; scroll-snap-type: x mandatory; margin: 0 -24px; padding: 8px 24px 22px; scrollbar-width: none; }
  .nl-fotos-row::-webkit-scrollbar { display: none; }
  .nl-fotos-row .nl-pola { width: 62%; scroll-snap-align: center; }
}
`;

/* Simulador de alimentação mista: arrasta para mudar a parte de ração e de comida natural */
const SIM_PRESETS: Array<[number, string]> = [[0, 'Só comida natural'], [50, 'Meio a meio'], [70, 'Mais ração'], [100, 'Só ração']];

const MixedBowlSim: React.FC = () => {
  const [v, setV] = React.useState(40);
  const [dragging, setDragging] = React.useState(false);
  // a comida ocupa ~19%–79% da largura da foto; a margem extra deixa 0% e 100% limpos
  const x = `${15.5 + v * 0.67}%`;
  return (
    <div
      className={`nl-sim${dragging ? ' dragging' : ''}`}
      style={{ ['--x' as string]: x } as React.CSSProperties}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
    >
      <div className="nl-sim-head">
        <span className="f-display" style={{ fontSize: 20 }}>Monte o comedouro</span>
        <span className="nl-sim-hint">Arraste o controle ↓</span>
      </div>
      <div className="nl-sim-bowl">
        <img src={simTigelaImg} alt={`Comedouro com ${v}% de ração e ${100 - v}% de comida natural`} draggable={false} />
        <div className="nl-sim-food" aria-hidden="true">
          <img className="nl-sim-kibble" src={simRacaoImg} alt="" draggable={false} />
        </div>
        <span className="nl-sim-tag nl-sim-tag-r" aria-hidden="true" style={{ opacity: v < 8 ? 0 : 1 }}>Ração</span>
        <span className="nl-sim-tag nl-sim-tag-n" aria-hidden="true" style={{ opacity: v > 92 ? 0 : 1 }}>Comida natural</span>
      </div>
      <div className="nl-sim-readout" aria-live="polite">
        <div className="nl-sim-part r"><b>{v}%</b><span>ração</span></div>
        <div className="nl-sim-part n"><b>{100 - v}%</b><span>comida natural</span></div>
      </div>
      <div className="nl-sim-range">
        <label htmlFor="nl-mix" className="nl-sr">Quantidade de ração no comedouro</label>
        <input
          id="nl-mix"
          type="range"
          min={0}
          max={100}
          step={5}
          value={v}
          aria-valuetext={`${v}% ração e ${100 - v}% comida natural`}
          style={{ ['--p' as string]: `${v}%` } as React.CSSProperties}
          onPointerDown={() => setDragging(true)}
          onChange={(e) => setV(Number(e.target.value))}
        />
        <div className="nl-sim-ends"><span>← mais comida natural</span><span>mais ração →</span></div>
      </div>
      <div className="nl-sim-presets" role="group" aria-label="Exemplos de proporção">
        {SIM_PRESETS.map(([pv, label]) => (
          <button key={pv} type="button" aria-pressed={v === pv} onClick={() => setV(pv)}>{label}</button>
        ))}
      </div>
      <p className="nl-sim-note">
        Exemplo ilustrativo. <strong>A proporção certa depende da idade, da saúde e da rotina do seu pet.</strong>
      </p>
    </div>
  );
};

const Check: React.FC<{ color?: string; size?: number }> = ({ color = '#4A1525', size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l4 4 10-10" />
  </svg>
);

export const NaturalFeedingLanding: React.FC<NaturalFeedingLandingProps> = ({
  openWhatsApp,
  navigateTo,
  setIsPrivacyModalOpen,
  setPrivacyModalTab
}) => {
  const rootRef = useRef<HTMLDivElement>(null);

  // Revelação suave dos blocos ao rolar a página
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.classList.add('nl-anim');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    root.querySelectorAll('.nl-rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Movimento extra: barra de leitura na faixa e números que sobem ao aparecer */
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === 'undefined') return;
    const barra = root.querySelector<HTMLElement>('.nl-progresso');
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (barra) barra.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const reduz = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let io: IntersectionObserver | undefined;
    if (!reduz && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          obs.unobserve(el);
          const alvo = Number(el.dataset.count);
          if (!alvo) return;
          const t0 = performance.now();
          const passo = (t: number) => {
            const k = Math.min(1, (t - t0) / 1300);
            el.textContent = String(Math.round(alvo * (1 - Math.pow(1 - k, 3))));
            if (k < 1) requestAnimationFrame(passo);
          };
          requestAnimationFrame(passo);
        });
      }, { threshold: 0.6 });
      root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        if (Number(el.dataset.count)) el.textContent = '0';
        obs.observe(el);
      });
      io = obs;
    }
    /* Patinhas: rastro de pegadas atrás do mouse (só com mouse, sem modo de movimento reduzido) */
    let tiraPatas: (() => void) | undefined;
    if (!reduz && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      let ux = 0, uy = 0, lado = 1, temUltimo = false;
      const onMove = (ev: MouseEvent) => {
        if (!temUltimo) { ux = ev.clientX; uy = ev.clientY; temUltimo = true; return; }
        const dx = ev.clientX - ux, dy = ev.clientY - uy;
        if (dx * dx + dy * dy < 75 * 75) return;
        const ang = Math.atan2(dy, dx);
        lado = -lado;
        const p = document.createElement('span');
        p.className = 'nl-pegada';
        p.setAttribute('aria-hidden', 'true');
        const ox = Math.cos(ang + Math.PI / 2) * 7 * lado, oy = Math.sin(ang + Math.PI / 2) * 7 * lado;
        p.style.transform = `translate(${ev.clientX + ox}px, ${ev.clientY + oy + 18}px) rotate(${ang * 180 / Math.PI + 90}deg)`;
        document.body.appendChild(p);
        p.addEventListener('animationend', () => p.remove());
        ux = ev.clientX; uy = ev.clientY;
      };
      root.addEventListener('mousemove', onMove, { passive: true });
      tiraPatas = () => {
        root.removeEventListener('mousemove', onMove);
        document.querySelectorAll('.nl-pegada').forEach((el) => el.remove());
      };
    }
    return () => {
      tiraPatas?.();
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, []);

  const irParaPlanos = () => document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' });
  const ctaGeral = (pos: string) => openWhatsApp(MSG_GERAL, pos);

  return (
    <div className="nl" ref={rootRef}>
      <style>{LOCAL_CSS}</style>

      <div className="nl-faixa" role="region" aria-label="O que eu atendo">
        <span className="nl-progresso" aria-hidden="true" />
        <div className="nl-faixa-trilho">
          {[0, 1].map((g) => (
            <div key={g} className="nl-faixa-grupo" aria-hidden={g === 1 ? true : undefined}>
              {FAIXA.map((w) => (
                <React.Fragment key={w}><span>{w}</span><span className="nl-faixa-dot" aria-hidden="true">•</span></React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ 1 · TOPO ============ */}
      <section className="nl-sec nl-hero" aria-labelledby="nl-h1">
        <svg aria-hidden="true" viewBox="0 0 100 100" style={{ position: 'absolute', top: -120, left: -140, width: 420, height: 420, opacity: .14 }}>
          <circle cx="50" cy="50" r="50" fill="#F0AEB4" />
        </svg>
        <svg aria-hidden="true" className="nl-fl3" viewBox="0 0 10 10" style={{ position: 'absolute', top: 150, left: '40%', width: 18, opacity: .6 }}>
          <circle cx="5" cy="5" r="5" fill="#F6C4C8" />
        </svg>
        <div className="nl-wrap nl-hero-wrap nl-hero-grid">
          <div className="nl-hero-txt">
            <h1 id="nl-h1" className="nl-tag nl-in nl-d1" style={{ margin: 0 }}>NUTRICIONISTA VETERINÁRIA ONLINE · CÃES E GATOS</h1>
            <p className="nl-h1 nl-in nl-d2">
              A comida certa faz seu pet <span className="y">viver mais.</span> Eu calculo{' '}
              <span className="u">
                cada grama.
                <svg aria-hidden="true" viewBox="0 0 200 20" preserveAspectRatio="none">
                  <path d="M3 14C50 4 120 2 197 10" stroke="#F6C4C8" strokeWidth="5" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </p>
            <p className="nl-hero-p1 nl-in nl-d3">
              Plano alimentar personalizado, com ração, comida natural ou os dois, feito para o corpo, os exames e a rotina do <b>seu cão ou gato</b>. Para <b>emagrecimento, doenças renais, pancreatite, gastrite e todas as fases da vida</b>. Sem sair de casa.
            </p>

            <div className="nl-offer nl-in nl-d4">
              <div className="nl-offer-box">
                <div className="nl-offer-price">
                  <span className="lbl">Já atendi</span>
                  <span className="val"><small>+</small><span data-count="200">200</span></span>
                  <span className="sub">pets em todo o Brasil</span>
                </div>
                <ul className="nl-offer-list">
                  <li><span className="nl-check"><Check /></span>Consulta por WhatsApp ou Google Meet</li>
                  <li><span className="nl-check"><Check /></span>Quantidades em gramas, por refeição</li>
                  <li><span className="nl-check"><Check /></span>Acompanhamento direto comigo pelo WhatsApp</li>
                </ul>
              </div>
              <button type="button" className="nl-btn nl-btn--amarelo nl-offer-btn" onClick={irParaPlanos}>
                <span>ESCOLHER O PLANO DO MEU PET</span>
                <LineIcon d={ICONS.arrow} size={22} stroke={2.6} />
              </button>
            </div>

            <button type="button" className="nl-in nl-d4" style={{ alignSelf: 'flex-start', background: 'none', border: 0, padding: 0, cursor: 'pointer', color: '#8A2E45', fontWeight: 700, fontSize: 16, textDecoration: 'underline', textUnderlineOffset: 4 }} onClick={() => openWhatsApp(MSG_CLINICO, 'hero_diagnostico')}>
              Meu pet tem um diagnóstico →
            </button>
          </div>

          <div className="nl-hero-art" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', aspectRatio: 'auto', background: 'none' }}>
            <img className="nl-hero-foto" src={fotoHeroImg} alt="Dra. Thais Vieira em atendimento online, com notebook e tablet" style={{ width: '100%', maxWidth: 560, height: 'auto', display: 'block', position: 'relative', zIndex: 1 }} />
          </div>
        </div>
      </section>
      <Wave from="#F4EAE1" to="#FADADD" variant={0} food="cenoura" side="r" />

      {/* ============ 2 · PETS QUE EU ATENDO ============ */}
      <section id="para-quem-e" className="nl-sec nl-ident" style={{ background: '#FADADD' }}>
        <div className="nl-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div className="nl-head nl-rv">
            <span className="nl-kicker">Pets que eu atendo</span>
            <h2 className="nl-h2" style={{ maxWidth: 820, color: '#4A1525' }}>Cada pet tem um problema. Cada problema pede um prato diferente.</h2>
            <p className="nl-lead" style={{ maxWidth: 680 }}>Não existe dieta pronta que sirva para todos. Eu monto o plano a partir dos exames do seu pet, junto com o tratamento do veterinário dele.</p>
          </div>
          <div className="nl-pets">
            {PETS.map(([t, s, d], i) => (
              <div key={t} className="nl-card nl-perfil nl-rv">
                <span className="blob" aria-hidden="true" style={{ background: PET_TONES[i] }} />
                <span className="nl-ico" style={{ background: PET_TONES[i], color: '#4A1525', position: 'relative' }}><LineIcon d={d} size={26} /></span>
                <h3>{t}</h3>
                <p>{s}</p>
              </div>
            ))}
          </div>
          <p className="nl-swipe" aria-hidden="true">Arraste para o lado →</p>
          <div className="nl-rv" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, textAlign: 'center' }}>
            <p style={{ fontSize: 14, color: '#6B3A47' }}>O plano alimentar faz parte do tratamento e não substitui o veterinário do seu pet.</p>
            <button type="button" className="nl-btn nl-btn--roxo nl-btn--pill" onClick={() => ctaGeral('pets_nao_achei')}>
              NÃO ACHEI O CASO DO MEU PET. QUERO PERGUNTAR →
            </button>
          </div>
        </div>
      </section>
      <Wave from="#FADADD" to="#4A1525" variant={1} food="ossinho" foodColor="#F6C4C8" side="l" />

      {/* ============ 3 · PLANOS ============ */}
      <section id="planos" className="nl-sec nl-plano nl-on-purple">
        <Food kind="ossinho" color="#F6C4C8" className="nl-fl" style={{ position: 'absolute', top: 50, right: '6%', width: 60 }} />
        <Food kind="peixe" color="#F0AEB4" className="nl-fl2" style={{ position: 'absolute', top: 90, left: '4%', width: 54 }} />
        <span id="consulta" aria-hidden="true" />
        <div className="nl-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 44, position: 'relative' }}>
          <div className="nl-head nl-rv">
            <span className="nl-kicker">Planos</span>
            <h2 className="nl-h2" style={{ color: '#fff', maxWidth: 760 }}>Quanto acompanhamento o seu pet precisa?</h2>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: '#FADADD', maxWidth: 640 }}>O primeiro plano raramente é o último. Por isso, além da consulta, eu acompanho de perto quem precisa de ajustes.</p>
          </div>
          <div className="nl-rv" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14 }}>
            <div className="nl-creds" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
              {CREDENCIAIS.map((c) => (
                <span key={c} style={{ background: 'rgba(246, 196, 200, 0.14)', border: '1.5px solid #F6C4C8', color: '#fff', fontWeight: 700, fontSize: 14, padding: '8px 14px', borderRadius: 999 }}>{c}</span>
              ))}
            </div>
            <p style={{ margin: '0 auto', fontSize: 16, lineHeight: 1.55, color: '#FADADD', maxWidth: 720 }}>
              <strong style={{ color: '#fff' }}>Cada plano é feito do zero, por mim, para um pet só.</strong> Nada de dieta pronta ou modelo copiado: eu calculo cada grama a partir do corpo, dos exames e da rotina do seu pet.
            </p>
          </div>
          <div className="nl-planos">
            {PLANOS.map((p) => (
              <article key={p.id} id={`plano-${p.id}`} className={`nl-plan nl-rv${p.destaque ? ' dest' : ''}`}>
                <div style={{ position: 'relative', aspectRatio: '16 / 6', background: '#FADADD' }}>
                  <img src={p.img} alt={p.imgAlt} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.imgPos, display: 'block' }} />
                  {p.selo && (
                    <span className="nl-selo" style={{ position: 'absolute', top: 14, left: 14, background: p.destaque ? '#F6C4C8' : '#fff', color: '#4A1525', border: '2px solid #4A1525', fontWeight: 700, fontSize: 12, letterSpacing: '.06em', padding: '5px 12px', borderRadius: 999 }}>{p.selo}</span>
                  )}
                </div>
                <div style={{ padding: '24px 26px 28px', display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <h3 className="f-display" style={{ fontSize: 26, lineHeight: 1.1, margin: 0 }}>{p.titulo}</h3>
                    <span style={{ flexShrink: 0, background: '#FADADD', color: '#4A1525', fontWeight: 800, fontSize: 12, padding: '5px 10px', borderRadius: 999 }}>{p.periodo}</span>
                  </div>
                  <span style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 6, background: '#EDB64F', color: '#4A1525', fontWeight: 800, fontSize: 13, padding: '6px 12px', borderRadius: 999 }}>
                    <Check size={14} />Plano alimentar personalizado para o seu pet
                  </span>
                  <p style={{ margin: 0, fontSize: 18, lineHeight: 1.35, color: '#4A1525', fontWeight: 700 }}>{p.tagline}</p>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: '#6B3A47' }}>{p.dor}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {p.ancora && (
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#6B3A47' }}>
                        Consulta por consulta: <s>R$ {p.ancora[0]}</s> · <span style={{ color: '#4A1525', background: '#EDB64F', padding: '2px 8px', borderRadius: 999 }}>economize R$ {p.ancora[1]}</span>
                      </span>
                    )}
                    <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: '.1em', color: '#8A2E45' }}>INVESTIMENTO</span>
                    <span className="f-display" style={{ fontWeight: 700, fontSize: 50, lineHeight: 1, color: '#4A1525' }}><small style={{ fontSize: 24, marginRight: 4 }}>R$</small><span data-count={p.preco}>{p.preco}</span></span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#8A2E45' }}>{p.parcela}</span>
                  </div>
                  {p.porDia && (
                    <p style={{ margin: 0, background: '#FADADD', color: '#4A1525', borderRadius: 14, padding: '12px 14px', fontSize: 14.5, lineHeight: 1.4, fontWeight: 700, textAlign: 'center' }}>{p.porDia}</p>
                  )}
                  <ul style={{ listStyle: 'none', margin: '4px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
                    <li style={{ marginBottom: 4 }}>
                      <span style={{ display: 'inline-block', background: '#4A1525', color: '#F4EAE1', fontWeight: 800, fontSize: 12, letterSpacing: '.05em', padding: '6px 12px', borderRadius: 999 }}>{p.contagem}</span>
                    </li>
                    {p.visiveis.map((t) => <ItemPlano key={t} t={t} />)}
                  </ul>
                  <details className="nl-mais" style={{ margin: '2px 0 0' }}>
                    <summary style={{ fontWeight: 800, fontSize: 15, color: '#8A2E45', textDecoration: 'underline', textUnderlineOffset: 4, padding: '6px 0' }}>
                      <span className="nl-mais-abrir">Ver todas as {p.total} entregas ↓</span>
                      <span className="nl-mais-fechar">Mostrar menos ↑</span>
                    </summary>
                    <ul style={{ listStyle: 'none', margin: '4px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
                      {p.resto.map((t) => <ItemPlano key={t} t={t} />)}
                    </ul>
                  </details>
                  <button type="button" className={`nl-btn ${p.destaque ? 'nl-btn--amarelo' : 'nl-btn--roxo'}`} style={{ marginTop: 'auto', justifyContent: 'center', textAlign: 'center', borderRadius: 18, fontSize: 15 }} onClick={() => openWhatsApp(p.msg, p.pos)}>
                    {p.botao}
                  </button>
                </div>
                {p.nota && (
                  <p style={{ margin: '-14px 26px 24px', fontSize: 13.5, lineHeight: 1.45, color: '#6B3A47' }}>
                    Ideal para pet saudável. <strong>Acima do peso ou com diagnóstico?</strong> Um plano só não basta: ele precisa de ajustes até o resultado. Veja os programas de acompanhamento.
                  </p>
                )}
              </article>
            ))}
          </div>
          <p className="nl-rv" style={{ textAlign: 'center', fontSize: 15, color: '#FADADD', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '6px 10px' }}>
            <span>Investimento no Pix ou no cartão · Cães e gatos de todo o Brasil ·</span>
            <button type="button" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', color: '#F6C4C8', fontWeight: 700, fontSize: 15, textDecoration: 'underline', textUnderlineOffset: 4 }} onClick={() => ctaGeral('planos_nao_sei')}>
              Não sabe qual escolher? Me chama que eu te ajudo →
            </button>
          </p>
        </div>
      </section>
      <Wave from="#4A1525" to="#F4EAE1" variant={2} food="cenoura" side="l" />

      {/* ============ 4 · RAÇÃO E COMIDA NATURAL ============ */}
      <section id="o-plano" className="nl-sec nl-mista">
        <span id="alimentacao-mista" aria-hidden="true" />
        <Food kind="ovo" color="#F6C4C8" className="nl-fl3" style={{ position: 'absolute', top: 40, right: '6%', width: 58 }} />
        <div className="nl-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 50 }}>
          <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center' }}>
              <span className="nl-kicker nl-rv">Ração, natural ou os dois</span>
              <h2 className="nl-h2 nl-rv">Você não precisa escolher entre ração e comida natural.</h2>
              <p className="nl-lead nl-rv">
                Tem dia corrido, tem orçamento, tem pet que enjoa. Eu monto o plano na proporção que funciona na sua casa: só ração, só comida natural ou as duas no mesmo prato.
              </p>
              <p className="nl-quote nl-rv" style={{ marginTop: 4, borderLeft: 0, padding: '14px 22px', background: '#F6C4C8', borderRadius: 18 }}>
                Em todo plano: gramas por refeição, modo de preparo, substituições, armazenamento e uma transição sem desconforto.
              </p>
              <button type="button" className="nl-btn nl-btn--amarelo nl-rv" style={{ alignSelf: 'center', borderRadius: 18, fontSize: 16, padding: '16px 22px' }} onClick={irParaPlanos}>
                <span>VER QUAL PLANO É O MEU</span>
                <LineIcon d={ICONS.arrow} size={20} stroke={2.6} />
              </button>
            </div>
          </div>
          <div className="nl-fotos-row" aria-label="Fotos de comida de verdade">
            {FOTOS.map((f) => (
              <figure key={f.cap} className="nl-pola nl-card nl-rv" style={{ transform: `rotate(${f.rot})`, margin: 0, borderColor: '#4A1525' }}>
                <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
                <figcaption>{f.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Wave from="#F4EAE1" to="#FADADD" variant={1} food="folha" side="r" />

      {/* ============ 5 · COMO FUNCIONA ============ */}
      <section id="como-funciona" className="nl-sec nl-30" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <div className="nl-wrap nl-grid2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <span className="nl-kicker nl-rv">Como funciona</span>
            <h2 className="nl-h2 nl-rv">Do WhatsApp ao prato, em 4 passos.</h2>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {PASSOS.map((t, i) => (
                <li key={t} className="nl-rv" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span className="f-display" style={{ flex: 'none', width: 46, height: 46, borderRadius: '50%', border: '2px solid #4A1525', background: i % 2 ? '#4A1525' : '#F6C4C8', color: i % 2 ? '#F6C4C8' : '#4A1525', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 20 }}>{i + 1}</span>
                  <span style={{ fontSize: 17, lineHeight: 1.45, color: '#4A1525' }}>{t}</span>
                </li>
              ))}
            </ol>
            <button type="button" className="nl-btn nl-btn--amarelo nl-rv" style={{ alignSelf: 'flex-start', borderRadius: 18, fontSize: 16, padding: '16px 22px', marginTop: 6 }} onClick={() => ctaGeral('como_funciona')}>
              <span>COMEÇAR AGORA PELO WHATSAPP</span>
              <LineIcon d={ICONS.arrow} size={20} stroke={2.6} />
            </button>
          </div>
          <div className="nl-phone-area nl-rv">
            <Plate style={{ position: 'absolute', top: '50%', left: '50%', width: 520, maxWidth: '120%', transform: 'translate(-50%, -50%)' }} />
            <Food kind="cenoura" className="nl-fl" style={{ position: 'absolute', top: '4%', left: '4%', width: 70, zIndex: 2 }} />
            <Food kind="peixe" className="nl-fl2" style={{ position: 'absolute', bottom: '8%', right: '2%', width: 74, zIndex: 2 }} />
            <Food kind="ossinho" className="nl-fl3" style={{ position: 'absolute', top: '38%', right: '4%', width: 54, zIndex: 2 }} />
            <div className="nl-phone">
              <div className="nl-screen">
                <div style={{ background: '#4A1525', color: '#fff', padding: '14px 18px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <span aria-hidden="true" style={{ alignSelf: 'center', width: 96, height: 26, borderRadius: 999, background: '#4A1525' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ color: '#fff' }}><LineIcon d={ICONS.back} size={20} stroke={2.2} /></span>
                    <span className="f-display" style={{ width: 40, height: 40, borderRadius: '50%', background: '#F6C4C8', color: '#4A1525', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16 }}>TV</span>
                    <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                      <span style={{ fontWeight: 700, fontSize: 15 }}>Dra. Thais Vieira</span>
                      <span style={{ fontSize: 12, color: '#F9DADD' }}>Acompanhamento pelo WhatsApp</span>
                    </span>
                  </div>
                </div>
                <div style={{ padding: '18px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#7A4A56', letterSpacing: '.06em', alignSelf: 'center', background: '#fff', padding: '5px 10px', borderRadius: 999, textAlign: 'center' }}>
                    VOCÊ PODE TIRAR DÚVIDAS SOBRE
                  </span>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {DUVIDAS.map((q, i) => {
                      const right = i % 2 === 1;
                      return (
                        <li key={q} className="nl-bubble" style={{
                          alignSelf: right ? 'flex-end' : 'flex-start',
                          background: right ? '#F2DDB6' : '#F8D3D6',
                          borderRadius: right ? '18px 18px 4px 18px' : '18px 18px 18px 4px'
                        }}>{q}</li>
                      );
                    })}
                  </ul>
                </div>
                <div aria-hidden="true" style={{ padding: '10px 12px 12px', display: 'flex', gap: 8, alignItems: 'center', background: '#fff', borderTop: '1px solid #F8D3D6' }}>
                  <span style={{ flex: 1, background: '#FADADD', color: '#9A6E78', fontSize: 13, padding: '10px 14px', borderRadius: 999 }}>Mensagem</span>
                  <span style={{ width: 38, height: 38, flex: 'none', borderRadius: '50%', background: '#F6C4C8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4A1525' }}>
                    <LineIcon d={ICONS.send} size={18} stroke={2.2} />
                  </span>
                </div>
                <span aria-hidden="true" style={{ alignSelf: 'center', width: 110, height: 5, borderRadius: 999, background: '#4A1525', margin: '4px 0 10px' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Wave from="#FADADD" to="#FFFFFF" variant={0} food="folha" side="l" />

      {/* ============ 6 · AVALIAÇÕES (Google, via Elfsight) ============ */}
      <section id="depoimentos" className="nl-sec" style={{ background: '#FFFFFF', padding: '40px 24px 90px' }}>
        <div className="nl-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div className="nl-head nl-rv">
            <span className="nl-kicker">Avaliações</span>
            <h2 className="nl-h2">Quem já confiou o prato do pet a mim.</h2>
          </div>
          <div className="nl-reviews nl-rv">
            <div className="elfsight-app-05fb4d38-1440-4995-b350-6b4cdd19706a" data-elfsight-app-lazy></div>
          </div>
        </div>
      </section>
      <Wave from="#FFFFFF" to="#F4EAE1" variant={1} food="coxinha" side="r" />

      {/* ============ 7 · SOBRE ============ */}
      <section id="sobre" className="nl-sec nl-sobre" style={{ paddingTop: 70 }}>
        <div className="nl-wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 56, alignItems: 'center', position: 'relative' }}>
          <div className="nl-rv" style={{ position: 'relative', width: '100%', maxWidth: 440, aspectRatio: '1 / 1', justifySelf: 'center' }}>
            <Plate fill="#4A1525" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
            <span aria-hidden="true" style={{ position: 'absolute', inset: '14%', borderRadius: '50%', background: '#4A1525', border: '4px solid #fff' }} />
            <div style={{ position: 'absolute', left: '14%', right: '14%', top: '-8%', bottom: '14%', overflow: 'hidden', borderRadius: '0 0 50% 50% / 0 0 38% 38%', zIndex: 1 }}>
              <img
                src={fotoThaisImg}
                alt="Dra. Thais Vieira, médica veterinária nutricionista, abraçada com o Remy, seu cachorro"
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              />
            </div>
            <Food kind="cenoura" className="nl-fl" style={{ position: 'absolute', top: '6%', right: '0%', width: '15%', zIndex: 2 }} />
            <Food kind="ossinho" className="nl-fl2" style={{ position: 'absolute', bottom: '4%', left: 0, width: '15%', zIndex: 2 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <span className="nl-kicker nl-rv">Quem cuida do seu pet</span>
            <h2 className="nl-h2 nl-rv" style={{ fontSize: 'clamp(30px, 3.6vw, 44px)', lineHeight: 1.1 }}>
              Sou a Dra. Thais Vieira, médica veterinária pós-graduada em nutrição animal.
            </h2>
            <div className="nl-rv" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <span className="nl-pill" style={{ background: '#F6C4C8', color: '#4A1525', fontWeight: 700 }}>CRMV-SP 55784</span>
              <span className="nl-pill" style={{ background: '#FADADD', color: '#4A1525' }}>+200 pets atendidos</span>
              <span className="nl-pill" style={{ background: '#FADADD', color: '#4A1525' }}>Online para todo o Brasil</span>
            </div>
            <p className="nl-rv">A alimentação é a única parte do tratamento que acontece todos os dias, várias vezes por dia. E é justamente a que mais fica sem orientação. É aí que eu entro: calculo, explico e acompanho, junto com você e o veterinário do seu pet. Trabalho com ração, comida natural e dieta mista, de filhotes a pacientes idosos.</p>
            <p className="nl-quote nl-rv">Meu objetivo é um só: mais anos de vida boa ao lado do seu pet.</p>
            <a className="nl-rv" href="https://www.instagram.com/thaisvieiravet" target="_blank" rel="noopener noreferrer" style={{ color: '#8A2E45', fontWeight: 700, fontSize: 16, textDecoration: 'none' }}>
              Siga no Instagram @thaisvieiravet →
            </a>
          </div>
        </div>
      </section>
      <Wave from="#F4EAE1" to="#FADADD" variant={2} food="peixe" foodColor="#F0AEB4" side="l" />

      {/* ============ 8 · PERGUNTAS FREQUENTES ============ */}
      <section id="duvidas" className="nl-sec nl-faq" style={{ background: '#FADADD', padding: '50px 24px 90px', overflow: 'hidden' }}>
        <Food kind="folha" className="nl-fl3" style={{ position: 'absolute', top: 40, left: '8%', width: 64 }} />
        <Food kind="ovo" color="#F6C4C8" className="nl-fl" style={{ position: 'absolute', top: 70, right: '9%', width: 52 }} />
        <div style={{ maxWidth: 880, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 40, position: 'relative' }}>
          <div className="nl-head nl-rv">
            <span className="nl-kicker">Dúvidas</span>
            <h2 className="nl-h2">Perguntas frequentes</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {FAQ.map(([q, a]) => (
              <details key={q} className="nl-rv">
                <summary>
                  <span>{q}</span>
                  <span className="pl" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A1525" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </summary>
                <p className="ans">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Wave from="#FADADD" to="#F6C4C8" variant={1} food="pera" foodColor="#8A2E45" side="l" />

      {/* ============ 9 · CHAMADA FINAL ============ */}
      <section className="nl-sec" style={{ background: '#F6C4C8', padding: '60px 24px 80px', overflow: 'hidden' }}>
        <Food kind="ossinho" className="nl-fl2" style={{ position: 'absolute', right: '6%', top: '18%', width: 90, opacity: .55 }} />
        <Food kind="peixe" color="#FFFFFF" className="nl-fl" style={{ position: 'absolute', left: '6%', bottom: '18%', width: 80, opacity: .55 }} />
        <div className="nl-rv" style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center', position: 'relative' }}>
          <h2 className="f-display" style={{ fontSize: 'clamp(32px, 4.2vw, 52px)', lineHeight: 1.06 }}>Seu pet merece comer certo por muitos anos.</h2>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: '#4A1525', maxWidth: 720 }}>Me conta o caso dele que eu te digo qual plano faz sentido.</p>
          <button type="button" className="nl-btn nl-btn--amarelo" style={{ marginTop: 6 }} onClick={() => ctaGeral('fechamento')}>
            <span>FALAR COM A DRA. THAIS NO WHATSAPP</span>
            <LineIcon d={ICONS.arrow} size={22} stroke={2.6} />
          </button>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px 26px', fontSize: 15, fontWeight: 600 }}>
            {['Atendimento online', 'Cães e gatos', 'Todo o Brasil'].map((t) => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Check color="#4A1525" size={18} />{t}</span>
            ))}
          </div>
        </div>
      </section>
      <Wave from="#F6C4C8" to="#4A1525" variant={0} food="ossinho" side="r" />

      {/* ============ RODAPÉ ============ */}
      <footer className="nl-foot">
        <div className="nl-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 28, fontSize: 15 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span className="f-display" style={{ fontSize: 22, color: '#fff' }}>Dra. Thais Vieira</span>
              <span>Médica veterinária · Pós-graduada em nutrição animal</span>
              <span style={{ color: '#F6C4C8', fontWeight: 700 }}>CRMV-SP 55784</span>
            </div>
            <nav aria-label="Links do rodapé" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 22px', maxWidth: 640 }}>
              <a href="https://www.instagram.com/thaisvieiravet" target="_blank" rel="noopener noreferrer" style={{ color: '#F6C4C8' }}>@thaisvieiravet</a>
              <button type="button" className="lnk" onClick={() => navigateTo('/blog')}>Blog</button>
              <button type="button" className="lnk" onClick={() => navigateTo('/alimentacao-natural-para-caes/')}>Alimentação natural para cães</button>
              <button type="button" className="lnk" onClick={() => navigateTo('/alimentacao-natural-para-gatos/')}>Alimentação natural para gatos</button>
              <button type="button" className="lnk" onClick={() => navigateTo('/como-escolher-a-melhor-racao/')}>Como escolher ração</button>
              <button type="button" className="lnk" onClick={() => { setPrivacyModalTab('privacy'); setIsPrivacyModalOpen(true); }}>Privacidade (LGPD)</button>
              <button type="button" className="lnk" onClick={() => { setPrivacyModalTab('terms'); setIsPrivacyModalOpen(true); }}>Termos de uso</button>
            </nav>
          </div>
          <p style={{ paddingTop: 22, borderTop: '1px solid rgba(246,196,200,.2)', fontSize: 13, lineHeight: 1.6, color: '#E7C3C7' }}>
            As orientações nutricionais não substituem o atendimento veterinário presencial em urgências e emergências.
            <br />© {new Date().getFullYear()} Dra. Thais Vieira · CRMV-SP 55784
          </p>
        </div>
      </footer>
    </div>
  );
};
