import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  Lock,
  Search,
  ShieldCheck,
  Smartphone,
  Printer,
  Layers,
} from 'lucide-react';
import {
  INVITATION_THEMES,
  InvitationCategory,
  InvitationTheme,
} from './data/invitations';
import { InvitationImage } from './components/InvitationImage';
import { InvitationModal } from './components/InvitationModal';
import {
  WhatsAppFeedback,
  WhatsAppFeedbackCard,
} from './components/WhatsAppFeedbackCard';
import { PolicyKey, PolicyModal } from './components/PolicyModal';

const CHECKOUT_URL = 'https://pay.cakto.com.br/a6tvouy_1379256';

type FilterOption = 'todos' | InvitationCategory;

const HERO_SHOWCASE_IDS = [3, 14, 21, 4, 18, 7];

const FAQ_ITEMS = [
  {
    question: 'Preciso pagar o Canva Pro para editar os convites?',
    answer:
      'Não. Todos os 30 modelos e as 2 artes bônus foram montados exclusivamente com elementos gratuitos do Canva. Basta ter uma conta gratuita (pode criar em segundos com seu e-mail ou Google) para abrir, editar e baixar sem marca d’água.',
  },
  {
    question: 'Consigo editar tudo pelo celular?',
    answer:
      'Sim. Você pode editar tanto pelo aplicativo gratuito do Canva no Android ou iPhone quanto pelo navegador no computador. Os campos de texto (nome, idade, data, horário, endereço e confirmação) já vêm posicionados para troca rápida.',
  },
  {
    question: 'Como recebo acesso aos 30 convites após a compra?',
    answer:
      'A entrega é imediata e automática por e-mail assim que o pagamento for confirmado (no Pix libera em segundos). Você recebe o link organizado por categorias (Neutros, Meninas e Meninos) para duplicar direto na sua conta do Canva.',
  },
  {
    question: 'Posso enviar no WhatsApp e também imprimir na gráfica?',
    answer:
      'Sim. Os modelos têm proporção vertical ideal para visualizar na tela do celular via WhatsApp e Instagram Stories, e podem ser exportados diretamente do Canva em PNG de alta resolução ou em PDF para Impressão.',
  },
  {
    question: 'Posso usar os convites para vender para clientes da minha papelaria?',
    answer:
      'Sim. Além de usar nas festas dos seus filhos, afilhados e sobrinhos, profissionais de papelaria, decoradoras e buffets podem personalizar os modelos para entregar convites digitais ou impressos aos seus próprios clientes.',
  },
  {
    question: 'E se eu tiver dificuldade ou não gostar do material?',
    answer:
      'Você conta com garantia incondicional de 7 dias corridos. Se achar que o pack não atende ao que você precisa, basta solicitar o reembolso dentro do prazo e devolvemos 100% do valor pago.',
  },
];

const WHATSAPP_FEEDBACKS: WhatsAppFeedback[] = [
  {
    name: 'Juliana Mendes',
    initials: 'JM',
    role: 'Mãe da Sofia (3 anos) · SP',
    avatarBg: 'bg-rose-600',
    statusTime: '20:42',
    dateLabel: 'Ontem',
    messages: [
      {
        id: 'j1',
        sender: 'client',
        text: 'Oi! Passando pra agradecer pelo pack dos convites 😊',
        time: '20:38',
      },
      {
        id: 'j2',
        sender: 'client',
        text: 'Eu tava cotando um convite avulso por R$ 45 e ia demorar dias. Abri o da Fazendinha no Canva do celular e em 5 min já mandei pra família toda no grupo!',
        time: '20:39',
      },
      {
        id: 'j3',
        sender: 'store',
        text: 'Que alegria saber disso, Juliana! A festinha da Sofia vai ficar linda 🎉',
        time: '20:41',
      },
    ],
  },
  {
    name: 'Camila Rocha',
    initials: 'CR',
    role: 'Papelaria Doce Festa · MG',
    avatarBg: 'bg-emerald-700',
    statusTime: '14:18',
    dateLabel: 'Hoje',
    messages: [
      {
        id: 'c1',
        sender: 'client',
        text: 'Gente, comprei o pack por R$ 19,99 e já me salvou hoje mesmo kkk',
        time: '14:12',
      },
      {
        id: 'c2',
        sender: 'client',
        text: 'Entrou um pedido urgente de convite de Sereia aqui na papelaria, só troquei nome e endereço no Canva Free e entreguei na hora. Já paguei o pack no primeiro atendimento!',
        time: '14:13',
      },
      {
        id: 'c3',
        sender: 'store',
        text: 'Show demais, Camila! Muito sucesso nas encomendas por aí 🚀',
        time: '14:16',
      },
    ],
  },
  {
    name: 'Rafael Teixeira',
    initials: 'RT',
    role: 'Pai do Lucas e Davi · PR',
    avatarBg: 'bg-blue-700',
    statusTime: '19:05',
    dateLabel: 'Hoje',
    messages: [
      {
        id: 'r1',
        sender: 'client',
        text: 'Boa noite! Nunca tinha mexido no Canva e achei bem tranquilo de editar.',
        time: '19:01',
      },
      {
        id: 'r2',
        sender: 'client',
        text: 'Usei o dos Dinossauros pros 4 anos do Lucas e minha esposa já deixou o de Circo salvo pro irmãozinho. Pelo preço vale muito a pena.',
        time: '19:02',
      },
      {
        id: 'r3',
        sender: 'store',
        text: 'Obrigado pelo retorno, Rafael! Aproveitem bastante os 30 temas 😊',
        time: '19:04',
      },
    ],
  },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<InvitationTheme | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [bonusPreviewIds, setBonusPreviewIds] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const hasModifier = e.ctrlKey || e.metaKey;
      const isDevToolsShortcut =
        e.key === 'F12' ||
        (hasModifier && e.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        (hasModifier && ['u', 's'].includes(key));

      if (isDevToolsShortcut) {
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const heroThemes = useMemo(
    () =>
      HERO_SHOWCASE_IDS.map((id) => INVITATION_THEMES.find((t) => t.id === id)).filter(
        (t): t is InvitationTheme => Boolean(t),
      ),
    [],
  );

  const filteredThemes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return INVITATION_THEMES.filter((theme) => {
      const matchesCategory =
        activeFilter === 'todos' || theme.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        theme.title.toLowerCase().includes(query) ||
        theme.summary.toLowerCase().includes(query) ||
        theme.categoryLabel.toLowerCase().includes(query) ||
        theme.numberLabel.includes(query)
      );
    });
  }, [activeFilter, searchQuery]);

  const handleOpenPrevTheme = () => {
    if (!selectedTheme) return;
    const currentIndex = INVITATION_THEMES.findIndex((t) => t.id === selectedTheme.id);
    const prevIndex =
      (currentIndex - 1 + INVITATION_THEMES.length) % INVITATION_THEMES.length;
    setSelectedTheme(INVITATION_THEMES[prevIndex]);
  };

  const handleOpenNextTheme = () => {
    if (!selectedTheme) return;
    const currentIndex = INVITATION_THEMES.findIndex((t) => t.id === selectedTheme.id);
    const nextIndex = (currentIndex + 1) % INVITATION_THEMES.length;
    setSelectedTheme(INVITATION_THEMES[nextIndex]);
  };

  const toggleCardBonus = (id: number) => {
    setBonusPreviewIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToOffer = () => {
    const el = document.getElementById('oferta');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="topo" className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand logo & wordmark */}
          <a
            href="#topo"
            className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          >
            <img
              src="/assets/aistudio/MP_Designer_-_logo_f3c65960.webp"
              alt="Logo MP Designer"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-lg object-cover border border-slate-200 shrink-0"
            />
            <span>MP Designer</span>
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#temas"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              30 Temas
            </a>
            <a
              href="#como-funciona"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Como Editar
            </a>
            <a
              href="#depoimentos"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Depoimentos
            </a>
            <a
              href="#duvidas"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Dúvidas
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={scrollToOffer}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              Garantir o Pack
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Section */}
        <section className="pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Value Proposition */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  Pack Digital · 30 Modelos Prontos · Editável no Canva Free
                </p>

                <h1 className="mt-3 font-display text-[clamp(2.15rem,4vw,3.45rem)] font-bold tracking-tight leading-[1.08] text-slate-950 text-balance">
                  30 convites infantis prontos para editar em minutos no Canva gratuito
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Tenha em mãos os 30 temas mais pedidos para festas infantis — divididos entre
                  Neutros, Meninas e Meninos. Personalize nome, idade, data e local pelo celular ou
                  computador, envie no WhatsApp ou imprima sem pagar Canva Pro.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToOffer}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    Quero o Pack com 30 Convites
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#temas"
                    className="inline-flex items-center justify-center px-4 py-3.5 text-sm font-semibold text-slate-700 hover:text-slate-950 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Ver todos os 30 temas
                  </a>
                </div>

                <p className="mt-5 text-xs sm:text-sm text-slate-600">
                  Por apenas <strong className="font-semibold text-slate-950">R$ 19,99</strong> (ou 3x de R$ 7,36) · Acesso imediato · Garantia de 7 dias
                </p>
              </div>

              {/* Dominant Visual Showcase of Real Uploaded Invitations */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div
                  className="grid grid-cols-3 gap-3 sm:gap-4 select-none"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                >
                  {heroThemes.map((theme, idx) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setSelectedTheme(theme)}
                      className={`group relative text-left rounded-xl overflow-hidden border border-slate-200 bg-slate-100 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        idx % 2 === 1 ? 'sm:translate-y-3' : ''
                      }`}
                      aria-label={`Visualizar convite tema ${theme.title}`}
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden">
                        <InvitationImage
                          src={theme.imageUrl}
                          alt={`Convite infantil tema ${theme.title}`}
                          title={theme.title}
                          maxWidth={360}
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-2.5 pt-8">
                        <p className="text-[11px] sm:text-xs font-medium text-white truncate">
                          {theme.title}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
                <p className="mt-6 text-xs text-slate-500 text-center lg:text-right">
                  Clique em qualquer modelo acima para ampliar e ver o que você pode editar
                </p>
              </div>
            </div>

            {/* 4-Column Quantitative Proof Strip */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
                  30 temas
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  10 Neutros, 10 Meninas e 10 Meninos (+2 bônus)
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
                  100% Free
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Editável na conta gratuita do Canva sem marca d’água
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
                  3 minutos
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Tempo médio para trocar nome, data e baixar
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
                  R$ 0,62
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Custo médio por arte dentro do pack completo
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interactive Catalog of All 30 Themes */}
        <section id="temas" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#2563EB]">
                  Catálogo completo incluso no pack
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                  Veja todos os 30 temas que você vai receber hoje
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Filtre por categoria ou pesquise pelo tema da festa. Clique em qualquer convite
                  para ampliar os detalhes.
                </p>
              </div>

              <div className="w-full md:w-72 shrink-0">
                <label htmlFor="theme-search" className="sr-only">
                  Buscar tema de convite
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="theme-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar tema (ex.: sereia, dino)..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filtrar convites por categoria"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
              >
                {(
                  [
                    { key: 'todos', label: 'Todos (30)' },
                    { key: 'neutro', label: 'Neutros / Unissex (10)' },
                    { key: 'meninas', label: 'Meninas (10)' },
                    { key: 'meninos', label: 'Meninos (10)' },
                  ] as const
                ).map((tab) => {
                  const isActive = activeFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.key)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-white text-slate-950 shadow-sm'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs sm:text-sm text-slate-500 font-mono tabular-nums">
                Exibindo {filteredThemes.length} de 30 temas
              </p>
            </div>

            {/* Themes Grid */}
            {filteredThemes.length > 0 ? (
              <div
                className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 select-none"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              >
                {filteredThemes.map((theme) => {
                  const showingBonus = Boolean(bonusPreviewIds[theme.id] && theme.bonusImageUrl);
                  const currentSrc = showingBonus && theme.bonusImageUrl ? theme.bonusImageUrl : theme.imageUrl;

                  return (
                    <article
                      key={theme.id}
                      className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedTheme(theme)}
                        className="relative block w-full aspect-[3/4] bg-[#F1F5F9] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                        aria-label={`Ampliar convite ${theme.title}`}
                      >
                        <InvitationImage
                          src={currentSrc}
                          alt={`Convite infantil editável tema ${theme.title}`}
                          title={theme.title}
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-950/80 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          <Eye className="w-3.5 h-3.5" />
                          Ampliar
                        </span>
                      </button>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono tabular-nums font-medium text-slate-700">
                              {theme.numberLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{theme.categoryLabel}</span>
                          </div>

                          <h3 className="mt-1.5 text-base font-semibold text-slate-950 leading-snug">
                            {theme.title}
                          </h3>

                          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                            {theme.summary}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedTheme(theme)}
                            className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                          >
                            Ver modelo
                          </button>

                          {theme.bonusImageUrl && (
                            <button
                              type="button"
                              onClick={() => toggleCardBonus(theme.id)}
                              className="text-xs font-medium text-slate-600 hover:text-slate-950 underline underline-offset-2 transition-colors whitespace-nowrap"
                            >
                              {showingBonus ? 'Ver arte 1' : '+ Arte bônus'}
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="mt-10 bg-white border border-slate-200 rounded-xl p-10 text-center">
                <p className="text-base font-semibold text-slate-900">
                  Nenhum tema encontrado para “{searchQuery}”
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Tente outro termo ou limpe os filtros para ver todos os 30 modelos.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('todos');
                  }}
                  className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  Mostrar todos os 30 temas
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 3. How it Works & Mechanism */}
        <section id="como-funciona" className="py-16 sm:py-20 bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Simples mesmo para quem nunca usou editor
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                Do clique ao convite pronto em 3 passos no Canva Free
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="pt-5 border-t border-slate-200">
                <p className="font-mono text-sm font-semibold text-[#2563EB] tabular-nums">
                  01.
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-950">
                  Acesse os links imediatos
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Logo após a confirmação do pagamento, você recebe por e-mail o painel organizado
                  com os links dos 30 temas e das 2 variações extras.
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <p className="font-mono text-sm font-semibold text-[#2563EB] tabular-nums">
                  02.
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-950">
                  Edite na sua conta gratuita
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Escolha o tema da festa, clique em usar modelo no Canva gratuito e altere nome,
                  idade, data, horário e endereço no celular ou computador.
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <p className="font-mono text-sm font-semibold text-[#2563EB] tabular-nums">
                  03.
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-950">
                  Baixe e envie sem limites
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Exporte em imagem PNG para mandar nos grupos e listas de transmissão do WhatsApp,
                  ou em PDF de alta qualidade para imprimir.
                </p>
              </div>
            </div>

            {/* Asymmetric Bento Capabilities */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-slate-200 bg-[#F8FAFC]">
                <div className="flex items-center gap-2.5 text-slate-900">
                  <Smartphone className="w-5 h-5 text-[#2563EB]" />
                  <h3 className="text-lg font-semibold">
                    Pensado para abrir perfeito no WhatsApp dos convidados
                  </h3>
                </div>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Todos os 30 modelos usam diagramação vertical com leitura confortável na tela do
                  celular, tipografia legível e campos bem espaçados para que nenhum convidado
                  tenha dúvida sobre dia, horário e endereço da festa.
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>Zero marca d’água ao baixar no Canva Free</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>Edite quantas vezes quiser com acesso vitalício</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl border border-slate-200 bg-[#F8FAFC] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 text-slate-900">
                    <Printer className="w-5 h-5 text-[#2563EB]" />
                    <h3 className="text-lg font-semibold">
                      Pronto também para papelaria e impressão
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    Quer entregar convites físicos na escolinha ou guardar de recordação? No Canva
                    você escolhe “PDF para Impressão” em um clique com cores nítidas.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center gap-2.5 text-xs text-slate-600">
                  <Layers className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Ilustrações e textos em camadas separadas para ajuste fino</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Target Audience + WhatsApp iPhone 15 Feedbacks */}
        <section id="depoimentos" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#2563EB]">
                  Para uso pessoal ou profissional
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance">
                  Quem compra o pack economiza tempo e dinheiro desde a primeira festa
                </h2>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-slate-600 leading-relaxed">
                <div>
                  <h3 className="font-semibold text-slate-950">
                    Para mães, pais e familiares
                  </h3>
                  <p className="mt-1.5">
                    Em vez de pagar de R$ 35 a R$ 60 em um único convite personalizado, você resolve
                    todas as próximas festas e alterna temas conforme a criança cresce.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950">
                    Para papelarias, buffets e renda extra
                  </h3>
                  <p className="mt-1.5">
                    Tenha um catálogo com os 30 temas infantis mais procurados pronto para atender
                    clientes no mesmo dia e lucrar em cada encomenda.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
              {WHATSAPP_FEEDBACKS.map((feedback) => (
                <WhatsAppFeedbackCard key={feedback.name} feedback={feedback} />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Pricing / Special Offer Section */}
        <section id="oferta" className="py-16 sm:py-20 bg-white border-t border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-[#2563EB]">
                  Oferta especial por tempo limitado
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                  Leve os 30 convites editáveis + 2 variações bônus hoje
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Um único pagamento, sem mensalidades e com acesso vitalício para editar no Canva
                  gratuito quando precisar.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>
                      <strong>10 Temas Neutros / Unissex:</strong> Fazendinha, Fundo do Mar, Safari,
                      Circo Vintage, Aquarela e Balões, Piquenique, Espaço, Arco-Íris Boho, Música e
                      Carrossel
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>
                      <strong>10 Temas para Meninas:</strong> Jardim Encantado, Unicórnio, Princesas,
                      Sereia, Borboletas, Confeitaria, Coelhinha, Bailarina, Fada e Chá de Bonecas
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>
                      <strong>10 Temas para Meninos:</strong> Dinossauros, Futebol, Carros,
                      Super-Heróis, Piratas, Aviãozinho, Robôs, Construção, Acampamento e Dragões
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>
                      <strong>Bônus Inclusos:</strong> 2 artes extras exclusivas (Sereia Submarina e
                      T-Rex Alegre) + Guia rápido de edição no celular e PC
                    </span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <p className="text-xs font-medium text-slate-500">
                  Valor normal do pack avulso:{' '}
                  <span className="line-through font-mono tabular-nums">R$ 97,00</span>
                </p>

                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-sm font-semibold text-slate-700 mr-1">Por apenas</span>
                  <span className="font-mono text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 tabular-nums">
                    R$ 19
                  </span>
                  <span className="font-mono text-lg font-semibold text-slate-950 tabular-nums">
                    ,99
                  </span>
                </div>

                <p className="mt-1 text-xs sm:text-sm text-slate-600 font-mono tabular-nums">
                  ou em até 3x de R$ 7,36 no cartão
                </p>

                <a
                  href={CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center w-full py-4 px-5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm sm:text-base font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Garantir Acesso Imediato
                </a>

                <div className="mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>Garantia incondicional de 7 dias para testar sem risco</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Pagamento seguro via Pix ou Cartão · Entrega por e-mail</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FAQ Accordion */}
        <section id="duvidas" className="py-16 sm:py-20 border-t border-slate-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold text-[#2563EB]">Dúvidas frequentes</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950">
                Tudo o que você precisa saber antes de comprar
              </h2>
            </div>

            <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-xl border px-5 sm:px-6">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:text-[#2563EB]"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-950">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-6 text-sm text-slate-600 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs sm:text-sm text-slate-500">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/aistudio/MP_Designer_-_logo_f3c65960.webp"
                alt="Logo MP Designer"
                referrerPolicy="no-referrer"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0 protected-media"
              />
              <div>
                <p className="font-display font-bold text-slate-950 text-base">MP Designer</p>
                <p className="mt-0.5">
                  Pack 30 Convites Infantis Editáveis no Canva Free · Todos os direitos reservados.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a href="#temas" className="hover:text-slate-950 transition-colors">
                Catálogo dos 30 Temas
              </a>
              <a href="#como-funciona" className="hover:text-slate-950 transition-colors">
                Como Editar
              </a>
              <a href="#oferta" className="hover:text-slate-950 transition-colors">
                Garantir o Pack
              </a>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setActivePolicy('privacidade')}
                className="hover:text-slate-950 underline underline-offset-4 transition-colors"
              >
                Política de Privacidade (LGPD)
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setActivePolicy('termos')}
                className="hover:text-slate-950 underline underline-offset-4 transition-colors"
              >
                Termos de Uso
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setActivePolicy('reembolso')}
                className="hover:text-slate-950 underline underline-offset-4 transition-colors"
              >
                Política de Reembolso (7 dias)
              </button>
            </div>
            <p className="text-slate-400">
              Pagamento processado em ambiente seguro via Cakto.
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <InvitationModal
        theme={selectedTheme}
        onClose={() => setSelectedTheme(null)}
        onPrev={handleOpenPrevTheme}
        onNext={handleOpenNextTheme}
        checkoutUrl={CHECKOUT_URL}
      />

      <PolicyModal
        activePolicy={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
