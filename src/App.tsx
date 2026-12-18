import {
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardList,
  Clock3,
  CreditCard,
  ExternalLink,
  FileImage,
  Flame,
  Menu,
  MessageCircle,
  Printer,
  QrCode,
  Sparkles,
  Store,
  Truck,
  Utensils,
  X,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { LegalModal, type LegalDocKey } from './components/LegalModal';

const APP_URL = 'https://fornogestor-phi.vercel.app';
const DEMO_URL = 'https://fornogestor-phi.vercel.app/demonstracao';
const WHATSAPP_URL =
  'https://wa.me/5571997305744?text=Ol%C3%A1!%20Vim%20pelo%20site%20do%20FornoGestor%20e%20tenho%20uma%20d%C3%BAvida%20sobre%20o%20teste%20gr%C3%A1tis%20de%207%20dias.';

const painPoints = [
  {
    number: '01.',
    title: 'Pedidos espalhados',
    text: 'Informações perdidas entre áudios, mensagens soltas e várias conversas abertas ao mesmo tempo.',
  },
  {
    number: '02.',
    title: 'Erros de anotação',
    text: 'Sabores meio a meio, tamanhos, bordas e adicionais confundidos na correria do horário de pico.',
  },
  {
    number: '03.',
    title: 'Taxas no improviso',
    text: 'Dificuldade para conferir rapidamente o bairro do cliente e manter os valores de entrega corretos.',
  },
  {
    number: '04.',
    title: 'Cliente sem atualização',
    text: 'A equipe precisa parar o atendimento para responder repetidamente se o pedido já saiu.',
  },
];

const comparisonRows = [
  {
    topic: 'Recebimento dos pedidos',
    manual: 'Mensagens soltas no WhatsApp e anotações manuais em papel.',
    platform: 'Painel único organizado por etapas, com itens, bordas e endereço.',
  },
  {
    topic: 'Cálculo de entrega',
    manual: 'Consulta manual de bairro e risco de cobrar taxa errada.',
    platform: 'Regras por bairro, região ou taxa padrão aplicadas no checkout.',
  },
  {
    topic: 'Status para o cliente',
    manual: 'Equipe interrompida toda hora para responder "já saiu?".',
    platform: 'Link individual de acompanhamento disponível por até 6 horas.',
  },
  {
    topic: 'Envio para a cozinha',
    manual: 'Comandas escritas à mão, difíceis de ler no pico.',
    platform: 'Impressão e reimpressão térmica em 58 mm ou 80 mm direto no painel.',
  },
  {
    topic: 'Pagamentos online',
    manual: 'Envio manual de chave Pix e conferência em meio às conversas.',
    platform: 'Pix com QR Code e cartão online via conta Mercado Pago da pizzaria.',
  },
  {
    topic: 'Cadastro do cardápio',
    manual: 'Digitação demorada item por item para começar.',
    platform: 'Importação assistida por IA a partir de fotos, PDF ou texto.',
  },
];

const benefits = [
  {
    icon: Utensils,
    title: 'Cardápio digital completo',
    text: 'Mostre pizzas, tamanhos, sabores, meio a meio, bordas, adicionais, bebidas e outros produtos em uma página feita para celular.',
  },
  {
    icon: ClipboardList,
    title: 'Pedidos em um só lugar',
    text: 'Receba os pedidos do cardápio em um painel organizado por etapas: recebido, confirmado, preparando, pronto, saiu para entrega e concluído.',
  },
  {
    icon: QrCode,
    title: 'Pix online com confirmação',
    text: 'Conecte o Mercado Pago da pizzaria e ofereça pagamento por Pix com QR Code. O sistema consulta a confirmação do pagamento.',
  },
  {
    icon: CreditCard,
    title: 'Cartão online',
    text: 'Habilite o pagamento com cartão diretamente no cardápio, separado da opção de cartão na maquininha.',
  },
  {
    icon: Printer,
    title: 'Impressão térmica',
    text: 'Imprima e reimprima os pedidos em impressoras térmicas de 58 mm ou 80 mm, direto pelo painel.',
  },
  {
    icon: Clock3,
    title: 'Acompanhamento por link',
    text: 'Cada pedido recebe um link para o cliente acompanhar as atualizações. O acesso fica disponível por até 6 horas.',
  },
  {
    icon: Sparkles,
    title: 'Cardápio criado com IA',
    text: 'Envie fotos, PDF ou texto do seu cardápio. A IA organiza categorias, tamanhos, sabores e preços para você revisar antes de salvar.',
  },
  {
    icon: Truck,
    title: 'Entrega sob suas regras',
    text: 'Configure bairros, regiões, taxas específicas e taxa padrão. O cálculo é aplicado no checkout.',
  },
  {
    icon: Store,
    title: 'Identidade da sua pizzaria',
    text: 'Personalize nome, logo, capa, cores, horários e informações da loja. O cardápio fica com a cara do seu negócio.',
  },
];

const steps = [
  {
    number: '01.',
    title: 'Monte ou importe seu cardápio',
    text: 'Cadastre os itens manualmente ou comece enviando uma foto, PDF ou texto para a IA organizar.',
  },
  {
    number: '02.',
    title: 'Compartilhe seu link',
    text: 'Coloque o cardápio na bio, envie pelo WhatsApp ou divulgue nas redes sociais. Seu cliente abre sem instalar aplicativo.',
  },
  {
    number: '03.',
    title: 'Receba e organize os pedidos',
    text: 'Os pedidos chegam ao painel com itens, personalizações, endereço, entrega e forma de pagamento.',
  },
  {
    number: '04.',
    title: 'Prepare, imprima e atualize',
    text: 'Sua equipe acompanha cada etapa, imprime o pedido e atualiza o status para o cliente.',
  },
];

const faqs = [
  {
    question: 'Preciso cadastrar cartão para testar?',
    answer:
      'Não. Os 7 dias são gratuitos e não exigem cartão. Ao final, não existe cobrança automática: você decide se quer contratar a assinatura.',
  },
  {
    question: 'O FornoGestor cobra comissão por pedido?',
    answer:
      'Não. Após o teste gratuito, o valor é uma mensalidade fixa de R$ 79,90 por mês, sem porcentagem sobre as suas vendas. Caso você ative Pix ou cartão online, aplicam-se apenas as taxas normais do próprio Mercado Pago.',
  },
  {
    question: 'O que acontece depois dos 7 dias?',
    answer:
      'Se decidir continuar, a assinatura custa R$ 79,90 por mês, sem comissão por pedido. Se não assinar, o acesso ao painel e o cardápio público são pausados; seus dados e histórico permanecem salvos.',
  },
  {
    question: 'Preciso instalar aplicativo?',
    answer:
      'Não. O FornoGestor funciona pelo navegador. Você acessa o painel e seus clientes abrem o cardápio por um link.',
  },
  {
    question: 'Como funcionam os pagamentos online?',
    answer:
      'Você conecta a conta Mercado Pago da própria pizzaria e pode ativar Pix e cartão online separadamente. Os pagamentos são processados pelo Mercado Pago, sujeitos às taxas da sua conta na plataforma.',
  },
  {
    question: 'O WhatsApp é enviado automaticamente?',
    answer:
      'Não. O pedido chega ao painel e a equipe pode abrir uma mensagem pronta no WhatsApp para revisar e enviar pelo próprio dispositivo.',
  },
  {
    question: 'A IA monta o cardápio inteiro sozinha?',
    answer:
      'A IA lê fotos, PDFs ou texto e prepara uma estrutura inicial de categorias, tamanhos, sabores e preços. Você revisa os dados antes de salvar.',
  },
  {
    question: 'Quais impressoras são compatíveis?',
    answer:
      'O painel oferece impressão pelo navegador em formatos térmicos de 58 mm ou 80 mm. A compatibilidade final depende do navegador, dispositivo e impressora.',
  },
  {
    question: 'O cliente consegue acompanhar o pedido?',
    answer:
      'Sim. Após finalizar, ele recebe um link individual para acompanhar as mudanças de status por até 6 horas.',
  },
];

function Logo({ variant }: { variant: 'light' | 'dark' }) {
  const isLight = variant === 'light';
  return (
    <a
      href="#inicio"
      className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      aria-label="FornoGestor - início"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-brand text-white">
        <Flame size={21} strokeWidth={2} />
      </span>
      <span
        className={`font-display text-xl font-extrabold tracking-tight ${
          isLight ? 'text-slate-950' : 'text-white'
        }`}
      >
        Forno
        <span className={isLight ? 'text-brand' : 'text-brand-soft'}>Gestor</span>
      </span>
    </a>
  );
}

function TrialButton({
  className = '',
  onClick,
  children = 'Quero testar grátis por 7 dias',
}: {
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
}) {
  return (
    <a
      href={APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${className}`}
    >
      {children}
    </a>
  );
}

function DashboardPreview() {
  const rows = [
    {
      id: '#1048',
      name: 'Mariana Costa',
      detail: 'Meia Calabresa / Marguerita',
      status: 'Recebido',
      value: 'R$ 86,90',
      tone: 'text-sky-700',
    },
    {
      id: '#1047',
      name: 'Rafael Lima',
      detail: 'Grande Frango c/ Catupiry',
      status: 'Preparando',
      value: 'R$ 64,00',
      tone: 'text-amber-700',
    },
    {
      id: '#1046',
      name: 'Camila Souza',
      detail: '2x Grande · Borda cheddar',
      status: 'Pronto',
      value: 'R$ 112,50',
      tone: 'text-emerald-700',
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[580px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-brand/20 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-4 shadow-2xl shadow-slate-950/60 sm:p-5">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand text-white">
              <Flame size={17} strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-white">FornoGestor · Pedidos</p>
              <p className="truncate text-[11px] text-slate-400">Painel da pizzaria</p>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-emerald-300">
            Operação ativa
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 py-4">
          {[
            ['Recebidos', '12'],
            ['Em preparo', '04'],
            ['Concluídos', '28'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <p className="text-[11px] text-slate-400">{label}</p>
              <p className="mt-1 text-xl font-extrabold tabular-nums text-white">{value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-slate-900">Pedidos recentes</p>
              <p className="text-[11px] text-slate-500">Exemplo ilustrativo do painel</p>
            </div>
            <ClipboardList size={17} className="shrink-0 text-brand" aria-hidden="true" />
          </div>
          <div className="divide-y divide-slate-100">
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold tabular-nums text-slate-900">
                    {row.id} · {row.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500">{row.detail}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-xs font-bold tabular-nums text-slate-900">{row.value}</p>
                  <p className={`mt-0.5 text-[11px] font-semibold ${row.tone}`}>{row.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[11px]">
          <span className="text-slate-300">Impressão térmica 58 mm e 80 mm</span>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-brand-soft underline-offset-4 hover:text-white hover:underline"
          >
            Abrir demonstração real
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  const closeMenu = () => setMenuOpen(false);
  const primaryCta =
    'rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-950/25 transition-colors hover:bg-brand-hover';

  return (
    <div id="inicio" className="min-h-screen overflow-x-clip bg-white text-slate-900">
      {/* Top Announcement Strip */}
      <div className="bg-brand px-4 py-2 text-center text-xs font-semibold text-white">
        7 dias grátis · Sem cartão de crédito · Mensalidade fixa sem comissão por pedido
      </div>

      {/* Sticky 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <Logo variant="light" />

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
          >
            <a
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-slate-950 hover:underline"
              href="#problema"
            >
              O problema
            </a>
            <a
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-slate-950 hover:underline"
              href="#comparativo"
            >
              Comparativo
            </a>
            <a
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-slate-950 hover:underline"
              href="#recursos"
            >
              Recursos
            </a>
            <a
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-slate-950 hover:underline"
              href="#oferta"
            >
              Preço
            </a>
            <a
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-slate-950 hover:underline"
              href="#duvidas"
            >
              Dúvidas
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <TrialButton className="hidden rounded-lg bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover md:inline-flex">
              Testar 7 dias grátis
              <ArrowRight size={15} />
            </TrialButton>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:hidden"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Menu móvel"
            className="border-t border-slate-200 bg-white px-4 py-5 md:hidden"
          >
            <div className="flex flex-col gap-3.5 text-sm font-semibold text-slate-700">
              <a onClick={closeMenu} className="py-1 hover:text-brand" href="#problema">
                O problema
              </a>
              <a onClick={closeMenu} className="py-1 hover:text-brand" href="#comparativo">
                Comparativo
              </a>
              <a onClick={closeMenu} className="py-1 hover:text-brand" href="#recursos">
                Recursos
              </a>
              <a onClick={closeMenu} className="py-1 hover:text-brand" href="#oferta">
                Preço
              </a>
              <a onClick={closeMenu} className="py-1 hover:text-brand" href="#duvidas">
                Dúvidas
              </a>
              <div className="mt-2 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                <TrialButton
                  onClick={closeMenu}
                  className="w-full rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-hover"
                >
                  Começar 7 dias grátis
                  <ArrowRight size={16} />
                </TrialButton>
                <a
                  onClick={closeMenu}
                  href={DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Ver demonstração
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 1. Hero */}
        <section className="relative isolate bg-slate-950">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand/20 blur-[100px]" />
            <div className="absolute -bottom-56 left-0 h-[28rem] w-[28rem] rounded-full bg-brand/10 blur-[100px]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.07]" />
          </div>

          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-brand-soft sm:text-sm">
                Para donos de pizzarias · Acesso direto pelo navegador
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-white text-balance">
                Sua pizzaria não precisa de mais trabalho. Precisa de um{' '}
                <span className="text-brand-soft">processo que funciona.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Chega de depender de conversas espalhadas, pedidos anotados às pressas e
                informações desencontradas. Coloque cardápio, pedidos, pagamentos e acompanhamento
                em um só fluxo.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrialButton className={primaryCta}>
                  Quero 7 dias grátis
                  <ArrowRight size={17} />
                </TrialButton>
                <a
                  href={DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-brand-soft/60 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
                >
                  Ver sistema funcionando
                  <ExternalLink size={15} />
                </a>
              </div>

              <p className="mt-6 text-xs font-medium text-slate-400 tabular-nums sm:text-sm">
                7 dias sem pagar <span aria-hidden="true">·</span> Sem cartão{' '}
                <span aria-hidden="true">·</span> Depois, R$ 79,90/mês fixo, sem comissão por
                pedido
              </p>
            </div>

            <div className="lg:col-span-6">
              <DashboardPreview />
            </div>
          </div>
        </section>

        {/* 2. The Operational Problem */}
        <section id="problema" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-brand">Você conhece essa rotina?</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-4xl">
                Quando a pizzaria enche, a desorganização aparece.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                Um pedido chega no WhatsApp, outro por mensagem, alguém pergunta o preço de um
                sabor, a equipe tenta localizar o endereço e a cozinha precisa entender o que foi
                combinado.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-600">
                O problema não é falta de esforço. É tentar controlar uma operação inteira com
                ferramentas que não foram feitas para trabalhar juntas.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {painPoints.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6"
                >
                  <p className="text-sm font-extrabold tabular-nums text-brand">{item.number}</p>
                  <h3 className="mt-2.5 text-base font-extrabold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Manual Routine vs FornoGestor Comparison */}
        <section id="comparativo" className="scroll-mt-20 bg-slate-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold text-brand-soft">Antes e depois</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
                O que muda na prática saindo do improviso no WhatsApp
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Menos retrabalho para quem atende e mais clareza para a cozinha e para o cliente em
                cada pedido.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <div className="hidden grid-cols-12 border-b border-white/10 px-6 py-4 text-xs font-bold text-slate-400 md:grid">
                <div className="col-span-3">Etapa da rotina</div>
                <div className="col-span-4">WhatsApp e anotação manual</div>
                <div className="col-span-5 text-brand-soft">Com o FornoGestor</div>
              </div>

              <div className="divide-y divide-white/10">
                {comparisonRows.map((row) => (
                  <div
                    key={row.topic}
                    className="grid grid-cols-1 gap-3 px-5 py-5 sm:px-6 md:grid-cols-12 md:items-center md:gap-4"
                  >
                    <p className="text-sm font-bold text-white md:col-span-3">{row.topic}</p>
                    <p className="flex items-start gap-2.5 text-sm leading-6 text-slate-400 md:col-span-4">
                      <X size={16} className="mt-1 shrink-0 text-slate-500" aria-hidden="true" />
                      <span>{row.manual}</span>
                    </p>
                    <p className="flex items-start gap-2.5 text-sm leading-6 text-slate-100 md:col-span-5">
                      <Check
                        size={16}
                        className="mt-1 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{row.platform}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 text-center">
              <TrialButton className={primaryCta}>
                Quero organizar minha pizzaria
                <ArrowRight size={17} />
              </TrialButton>
            </div>
          </div>
        </section>

        {/* 4. Full Feature Set */}
        <section id="recursos" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold text-brand">Mais do que um cardápio</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-4xl">
                As ferramentas que fazem diferença na rotina
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Recursos pensados para apresentar melhor seus produtos, receber pedidos com clareza
                e acompanhar a operação.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-brand-border"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-tint text-brand">
                    <Icon size={21} strokeWidth={2} />
                  </span>
                  <h3 className="mt-5 text-base font-extrabold text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. AI Menu Import Spotlight */}
        <section className="border-y border-brand-border bg-brand-tint py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-brand-dark">Comece muito mais rápido</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance">
                Seu cardápio pode começar com uma foto ou PDF.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Em vez de cadastrar tudo do zero, envie imagens, páginas em PDF ou cole o texto do
                cardápio. A IA ajuda a estruturar categorias, tamanhos, sabores e preços. Você
                revisa as informações antes de salvar.
              </p>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                No teste grátis, estão incluídas até 2 importações com IA. O plano pago libera uso
                ilimitado, sujeito à disponibilidade do serviço de IA.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm sm:p-7">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                    <FileImage size={22} />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-slate-950">
                      Importar cardápio com IA
                    </p>
                    <p className="text-xs text-slate-500">Foto · PDF · Texto</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    ['Pizzas', '12 sabores'],
                    ['Bebidas', '8 itens'],
                    ['Adicionais', '6 opções'],
                  ].map(([category, count]) => (
                    <div
                      key={category}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-center"
                    >
                      <p className="text-xs font-bold text-slate-900">{category}</p>
                      <p className="mt-1 text-xs tabular-nums text-slate-500">{count}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                  <Check size={15} className="mt-0.5 shrink-0 text-emerald-700" />
                  <div>
                    <p className="font-bold">Rascunho pronto para revisar</p>
                    <p className="mt-0.5 text-emerald-800">
                      Você confere nomes, descrições e preços antes de publicar na loja.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. How It Works */}
        <section id="como-funciona" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-brand">Comece sem complicação</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-4xl">
                Em quatro etapas, sua operação ganha um fluxo mais claro.
              </h2>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number} className="border-t border-slate-200 pt-5">
                  <p className="text-lg font-extrabold tabular-nums text-brand">{step.number}</p>
                  <h3 className="mt-2.5 text-base font-extrabold text-slate-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Pricing & 7-Day Free Trial */}
        <section id="oferta" className="scroll-mt-20 bg-slate-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-sm font-semibold text-brand-soft">
              Sem comissão por pedido · Preço fixo
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              Use por 7 dias. Sem cartão. Sem compromisso de continuar.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Cadastre sua pizzaria, configure o cardápio e experimente o fluxo de pedidos com sua
              equipe. Se fizer sentido para sua operação, você paga apenas a mensalidade fixa —
              sem porcentagem sobre as vendas.
            </p>

            <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-white/10 bg-white/[0.05] p-7 text-left shadow-2xl sm:p-9">
              <div className="text-center">
                <p className="text-xs font-bold tracking-wide text-emerald-300">
                  7 dias grátis · Sem comissão por pedido
                </p>
                <p className="mt-3 font-display text-5xl font-extrabold tabular-nums text-white">
                  R$ 0
                </p>
                <p className="mt-2 text-sm text-slate-300 tabular-nums">
                  durante 7 dias · depois <strong className="font-bold text-white">R$ 79,90/mês</strong> fixo
                </p>
              </div>

              <ul className="my-7 space-y-3 border-y border-white/10 py-6 text-sm text-slate-200">
                {[
                  'Sem comissão por pedido: fique com o valor das suas vendas',
                  'Cardápio digital e painel de pedidos por etapas',
                  'Impressão térmica (58 mm e 80 mm) e link de acompanhamento',
                  'Pix e cartão online via Mercado Pago (após conectar sua conta)',
                  'Importação de cardápio com IA: até 2 vezes no teste',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand-soft" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <TrialButton className="w-full rounded-xl bg-brand px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-brand-hover">
                Começar meus 7 dias grátis
                <ArrowRight size={17} />
              </TrialButton>

              <p className="mt-4 text-center text-xs leading-6 text-slate-400 tabular-nums">
                Não pedimos cartão e não há cobrança automática ao final do teste. Caso ative
                pagamentos online, aplicam-se apenas as taxas normais do próprio Mercado Pago.
              </p>
            </div>

            <p className="mx-auto mt-6 max-w-2xl text-xs leading-6 text-slate-400">
              Para validar o teste, é necessário confirmar o e-mail e cadastrar os dados do
              estabelecimento, incluindo CPF/CNPJ e WhatsApp. Um teste por estabelecimento.
            </p>
          </div>
        </section>

        {/* 8. FAQ */}
        <section id="duvidas" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-sm font-semibold text-brand">Respostas diretas</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950">
                Perguntas frequentes
              </h2>
            </div>

            <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-bold text-slate-900 sm:text-base">
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="max-w-2xl pt-3.5 text-sm leading-7 text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5 text-center sm:flex-row sm:text-left">
              <div>
                <p className="text-sm font-bold text-slate-950">
                  Ficou alguma dúvida antes de começar os 7 dias grátis?
                </p>
                <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                  Converse com a nossa equipe pelo WhatsApp para tirar dúvidas sobre impressora,
                  Mercado Pago ou cardápio.
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-emerald-600 bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <MessageCircle size={17} />
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* 9. Final CTA */}
        <section className="bg-brand px-4 py-16 text-center text-white sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              Sua próxima noite de movimento pode ser muito mais organizada.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/90 sm:text-base">
              Experimente o FornoGestor na sua pizzaria por 7 dias, sem cadastrar cartão e sem
              comissão por pedido.
            </p>
            <div className="mt-8">
              <TrialButton className="rounded-xl bg-slate-950 px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-slate-800">
                Quero começar agora
                <ArrowRight size={17} />
              </TrialButton>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer with Legal Links */}
      <footer className="bg-slate-950 py-10 pb-20 text-white sm:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <Logo variant="dark" />
              <p className="mt-2.5 text-xs text-slate-400">
                Cardápio digital e gestão de pedidos para pizzarias.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-300">
              <a className="transition-colors hover:text-white" href="#recursos">
                Recursos
              </a>
              <a className="transition-colors hover:text-white" href="#como-funciona">
                Como funciona
              </a>
              <a className="transition-colors hover:text-white" href="#oferta">
                Preço
              </a>
              <a className="transition-colors hover:text-white" href="#duvidas">
                Dúvidas
              </a>
              <a
                className="transition-colors hover:text-white"
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Demonstração
              </a>
              <a
                className="inline-flex items-center gap-1.5 text-emerald-400 transition-colors hover:text-emerald-300"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={14} />
                Suporte no WhatsApp
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveLegalDoc('privacidade')}
                className="underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Política de Privacidade
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setActiveLegalDoc('termos')}
                className="underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Termos de Uso
              </button>
            </div>
            <p className="text-slate-500">
              © {new Date().getFullYear()} FornoGestor. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* High-contrast Floating Action Button */}
      <TrialButton className="fixed bottom-4 right-4 z-40 rounded-xl border border-white/15 bg-slate-950 px-4 py-2.5 text-xs font-bold text-white shadow-xl shadow-slate-950/30 transition-colors hover:bg-slate-800 sm:bottom-5 sm:right-5 sm:px-5 sm:py-3 sm:text-sm">
        Testar 7 dias grátis
        <ArrowRight size={15} className="text-brand-soft" />
      </TrialButton>

      <LegalModal activeDoc={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
    </div>
  );
}
