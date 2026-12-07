import {
  ArrowRight,
  ExternalLink,
  Check,
  ChefHat,
  ClipboardList,
  Clock3,
  Smartphone,
  Store,
  Truck,
  Utensils,
  WalletCards,
  Zap,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  MessageCircle,
  Printer,
} from 'lucide-react';
import { useState } from 'react';

const APP_URL = 'https://fornogestor-phi.vercel.app';
const DEMO_URL = 'https://fornogestor-phi.vercel.app/demonstracao';

const features = [
  {
    icon: Utensils,
    title: 'Cardápio digital',
    description: 'Apresente pizzas, tamanhos, sabores, adicionais e preços em uma página simples de navegar.',
  },
  {
    icon: ClipboardList,
    title: 'Pedidos organizados',
    description: 'Receba os pedidos feitos pelo cardápio diretamente no painel da sua pizzaria.',
  },
  {
    icon: Clock3,
    title: 'Acompanhamento do pedido',
    description: 'Ao finalizar a compra, o cliente recebe um link para consultar o andamento do próprio pedido.',
  },
  {
    icon: Store,
    title: 'Sua loja, do seu jeito',
    description: 'Gerencie as informações do estabelecimento e mantenha o cardápio atualizado.',
  },
  {
    icon: Truck,
    title: 'Configuração de entrega',
    description: 'Apresente as opções e taxas de entrega configuradas para o seu atendimento.',
  },
  {
    icon: Smartphone,
    title: 'Experiência no celular',
    description: 'Seus clientes acessam o cardápio pelo celular, sem precisar instalar aplicativo.',
  },
  {
    icon: MessageCircle,
    title: 'Confirmação com o cliente',
    description: 'Consulte os dados do pedido e entre em contato para confirmar o atendimento.',
  },
  {
    icon: Printer,
    title: 'Impressão térmica de pedidos',
    description: 'Imprima os pedidos diretamente pelo painel, em bobinas térmicas de 58 mm ou 80 mm. Ideal para organizar a produção e facilitar o trabalho da equipe.',
  },
];

const steps = [
  ['01', 'Compartilhe seu cardápio', 'Envie o link da sua loja aos clientes pelas redes sociais e pelo WhatsApp.'],
  ['02', 'O cliente escolhe', 'Ele consulta os produtos, personaliza o pedido e informa os dados para entrega ou retirada.'],
  ['03', 'Você recebe no painel', 'O pedido fica disponível no FornoGestor para sua equipe acompanhar e dar continuidade ao atendimento.'],
  ['04', 'O cliente acompanha', 'Depois de finalizar o pedido, o cliente recebe um link exclusivo para acompanhar o andamento.'],
];

function Logo() {
  return (
    <a href="#inicio" className="flex items-center gap-2.5" aria-label="FornoGestor - início">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
        <ChefHat size={23} strokeWidth={2.3} />
      </span>
      <span className="text-xl font-extrabold tracking-tight text-slate-950">
        Forno<span className="text-orange-500">Gestor</span>
      </span>
    </a>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[570px]">
      <div className="absolute -inset-5 rounded-[2.5rem] bg-orange-400/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-slate-900 p-3 shadow-2xl shadow-slate-950/40 sm:p-4">
        <div className="flex items-center justify-between border-b border-white/10 px-2 pb-4">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-orange-500 text-white"><ChefHat size={17} /></span>
            <div>
              <p className="text-xs font-bold text-white">Painel da pizzaria</p>
              <p className="text-[10px] text-slate-400">Visão geral</p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">● Loja ativa</span>
        </div>
        <div className="grid grid-cols-2 gap-3 py-4">
          <div className="rounded-2xl bg-white/[0.06] p-3">
            <div className="mb-3 flex items-center justify-between text-slate-400"><span className="text-[10px]">Pedidos recebidos</span><ClipboardList size={15} /></div>
            <p className="text-2xl font-extrabold text-white">Painel</p>
            <p className="mt-1 text-[10px] text-slate-400">Acompanhe seus pedidos</p>
          </div>
          <div className="rounded-2xl bg-white/[0.06] p-3">
            <div className="mb-3 flex items-center justify-between text-slate-400"><span className="text-[10px]">Seu cardápio</span><Utensils size={15} /></div>
            <p className="text-2xl font-extrabold text-white">Digital</p>
            <p className="mt-1 text-[10px] text-slate-400">Sempre à mão do cliente</p>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <div><p className="text-xs font-extrabold text-slate-900">Fluxo de atendimento</p><p className="text-[10px] text-slate-500">Do cardápio ao painel</p></div>
            <span className="rounded-lg bg-orange-50 p-2 text-orange-500"><Zap size={16} /></span>
          </div>
          <div className="space-y-2.5">
            {[
              ['01', 'Cliente acessa o cardápio', 'Escolhe produtos e adicionais'],
              ['02', 'Pedido chega ao painel', 'Dados organizados para sua equipe'],
              ['03', 'Sua equipe confirma', 'Entre em contato com o cliente'],
              ['04', 'Cliente acompanha', 'Acesse o link de acompanhamento do pedido'],
            ].map(([number, title, subtitle]) => (
              <div key={number} className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-orange-100 text-xs font-extrabold text-orange-600">{number}</span>
                <div className="min-w-0"><p className="text-[11px] font-bold text-slate-800">{title}</p><p className="text-[10px] text-slate-500">{subtitle}</p></div>
                <Check className="ml-auto shrink-0 text-emerald-500" size={16} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between px-2 pt-3 text-[10px] text-slate-500">
          <span>FornoGestor</span><span>Gestão simples para sua pizzaria</span>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl sm:flex">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><ShieldCheck size={19} /></span>
        <div><p className="text-xs font-extrabold text-slate-900">Mais organização</p><p className="text-[10px] text-slate-500">Em cada etapa do pedido</p></div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="inicio" className="overflow-hidden bg-white text-slate-900">
      <header className="relative z-30 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a className="transition hover:text-orange-500" href="#funcionalidades">Funcionalidades</a>
            <a className="transition hover:text-orange-500" href="#como-funciona">Como funciona</a>
            <a className="transition hover:text-orange-500" href="#perguntas">Dúvidas</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <a href={DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-orange-200 px-5 py-3 text-sm font-bold text-orange-600 transition hover:bg-orange-50">Ver demonstração <ExternalLink size={15} /></a>
            <a href={APP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-500">
              Acessar plataforma <ArrowRight size={16} />
            </a>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700 md:hidden" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && <nav className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm font-semibold text-slate-700">
            <a onClick={closeMenu} href="#funcionalidades">Funcionalidades</a>
            <a onClick={closeMenu} href="#como-funciona">Como funciona</a>
            <a onClick={closeMenu} href="#perguntas">Dúvidas</a>
            <a onClick={closeMenu} href={DEMO_URL} target="_blank" rel="noreferrer" className="rounded-full border border-orange-200 px-5 py-3 text-center font-bold text-orange-600">Ver demonstração</a>
            <a onClick={closeMenu} href={APP_URL} target="_blank" rel="noreferrer" className="rounded-full bg-orange-500 px-5 py-3 text-center font-bold text-white">Acessar plataforma</a>
          </div>
        </nav>}
      </header>

      <section className="relative isolate bg-slate-950">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-orange-500/20 blur-[100px]" />
          <div className="absolute -bottom-64 left-0 h-[30rem] w-[30rem] rounded-full bg-red-500/10 blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-400/10 px-4 py-2 text-xs font-bold tracking-wide text-orange-300">
              <span className="h-2 w-2 rounded-full bg-orange-400" /> TECNOLOGIA PARA PIZZARIAS
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.65rem]">
              Sua pizzaria mais organizada. Seu atendimento mais <span className="text-orange-400">profissional.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Cardápio digital e painel de pedidos em uma única plataforma. Facilite a experiência do cliente e tenha mais controle sobre a rotina da sua pizzaria.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={APP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-400">
                Conhecer o FornoGestor <ArrowRight size={18} />
              </a>
              <a href={DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:border-orange-300 hover:bg-white/5">
                Ver demonstração <ExternalLink size={17} />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-2"><Check size={15} className="text-orange-400" /> Acesso pelo navegador</span>
              <span className="flex items-center gap-2"><Check size={15} className="text-orange-400" /> Cardápio responsivo</span>
              <span className="flex items-center gap-2"><Check size={15} className="text-orange-400" /> Pedidos centralizados</span>
              <span className="flex items-center gap-2"><Check size={15} className="text-orange-400" /> Link de acompanhamento para o cliente</span>
              <span className="flex items-center gap-2"><Check size={15} className="text-orange-400" /> Impressão térmica 58 mm e 80 mm</span>
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white py-8">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-5 text-center sm:grid-cols-3 lg:px-8">
          <div className="flex items-center justify-center gap-3"><Smartphone className="text-orange-500" size={22} /><span className="text-sm font-bold text-slate-700">Cardápio acessível pelo celular</span></div>
          <div className="flex items-center justify-center gap-3"><ClipboardList className="text-orange-500" size={22} /><span className="text-sm font-bold text-slate-700">Pedidos em um só painel</span></div>
          <div className="flex items-center justify-center gap-3"><Clock3 className="text-orange-500" size={22} /><span className="text-sm font-bold text-slate-700">Cliente acompanha o pedido por link</span></div>
        </div>
      </section>

      <section id="funcionalidades" className="scroll-mt-20 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-500">Tudo conectado</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">As ferramentas essenciais para o dia a dia da sua pizzaria</h2>
            <p className="mt-5 text-base leading-7 text-slate-500">Organize a apresentação dos produtos e acompanhe os pedidos sem complicar a rotina da equipe.</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article key={title} className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-slate-900/5">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white"><Icon size={23} /></span>
                <h3 className="mt-6 text-lg font-extrabold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-orange-100 bg-orange-50 py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 px-5 text-center sm:flex-row sm:text-left lg:px-8">
          <div><p className="text-lg font-extrabold text-slate-950">Quer ver o FornoGestor funcionando?</p><p className="mt-1 text-sm text-slate-600">Explore a loja de demonstração e conheça a experiência do cliente.</p></div>
          <a href={DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600">Ver demonstração <ArrowRight size={17}/></a>
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-20 bg-slate-50 py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-500">Simples para sua equipe</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Um fluxo claro, do primeiro clique à confirmação do pedido.</h2>
            <p className="mt-5 text-base leading-7 text-slate-500">O cliente faz o pedido pelo cardápio, sua equipe recebe as informações no painel e, ao finalizar a compra, o cliente recebe um link para acompanhar o andamento do pedido.</p>
            <a href={APP_URL} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-orange-600 transition hover:gap-3">Acessar o FornoGestor <ArrowRight size={17} /></a>
          </div>
          <div className="space-y-4">
            {steps.map(([number, title, description]) => (
              <div key={number} className="flex gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <span className="text-2xl font-black tracking-tight text-orange-500">{number}</span>
                <div><h3 className="text-lg font-extrabold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-white py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-3 px-5 text-center sm:flex-row">
          <p className="text-sm font-semibold text-slate-600">Ainda está conhecendo a plataforma?</p>
          <a href={DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-extrabold text-orange-600 hover:text-orange-700">Acessar demonstração gratuita <ExternalLink size={15}/></a>
        </div>
      </div>

      <section id="investimento" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-400">Comece a organizar sua pizzaria</p>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Tudo isso por um valor que cabe na rotina do seu negócio.</h2>
          <div className="mx-auto mt-9 max-w-md rounded-3xl border border-white/10 bg-white/[.06] p-8 shadow-2xl">
            <p className="text-sm font-bold text-slate-300">Plano FornoGestor</p>
            <p className="mt-4"><span className="text-5xl font-black">R$ 79,90</span><span className="text-slate-300"> / mês</span></p>
            <p className="mt-3 text-sm text-slate-300">Cardápio digital, painel de pedidos e impressão térmica em 58 mm ou 80 mm para sua operação.</p><p className="mt-3 text-xs font-semibold text-orange-200">Assinatura mensal recorrente. Nesta fase inicial, contratação e configuração são acompanhadas.</p>
            <a href="https://pay.cakto.com.br/ra7h5t6_1424242" target="_blank" rel="noreferrer" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-orange-400">Quero assinar o FornoGestor <ArrowRight size={17}/></a>
            <a href={DEMO_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-300 hover:text-white">Antes, quero testar a demonstração <ExternalLink size={15}/></a>
          </div>
          <p className="mt-5 text-xs text-slate-400">Demonstração gratuita com dados fictícios. Ações de alteração ficam bloqueadas.</p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-orange-500 px-7 py-14 text-center sm:px-14 sm:py-16">
            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-36 -left-20 h-72 w-72 rounded-full border-[45px] border-white/10" />
            <div className="relative">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/15 text-white"><WalletCards size={27} /></span>
              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Dê o próximo passo na organização da sua pizzaria.</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-orange-50 sm:text-base">Conheça o FornoGestor e veja como o cardápio digital e o painel de pedidos podem ajudar na sua operação.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href="https://pay.cakto.com.br/ra7h5t6_1424242" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-slate-800">Assinar por R$ 79,90/mês <ArrowRight size={18} /></a>
                <a href={DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 px-7 py-4 text-sm font-extrabold text-white transition hover:bg-white/10">Ver demonstração <ExternalLink size={17}/></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="perguntas" className="scroll-mt-20 bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="text-center"><p className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-500">Dúvidas frequentes</p><h2 className="mt-3 text-3xl font-extrabold text-slate-950">Antes de começar</h2></div>
          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {[
              ['Preciso instalar algum programa?', 'Não. O FornoGestor funciona pelo navegador. Sua equipe pode acessar o painel em um dispositivo conectado à internet, e os clientes abrem o cardápio pelo link da loja.'],
              ['O cliente precisa criar uma conta?', 'O fluxo do cardápio permite que o cliente informe os dados necessários para o pedido durante a finalização, sem precisar instalar um aplicativo.'],
              ['Como recebo e confirmo os pedidos?', 'Os pedidos feitos pelo cardápio ficam disponíveis no painel do estabelecimento. A equipe consulta os dados e pode entrar em contato com o cliente para confirmar o atendimento.'],
              ['O cliente consegue acompanhar o pedido?', 'Sim. Ao finalizar o pedido, o cliente recebe um link exclusivo para acompanhar o andamento do pedido. O link fica disponível por um período limitado.'],
              ['Posso acessar pelo celular?', 'Sim. O cardápio público e o painel foram pensados para uso em telas de diferentes tamanhos, incluindo celulares e computadores.'],
              ['O FornoGestor permite impressão de pedidos?', 'Sim. Pelo painel de pedidos, você pode imprimir ou reimprimir os pedidos em impressoras térmicas de 58 mm ou 80 mm, usando a impressão do navegador.'],
            ].map(([question, answer]) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-extrabold text-slate-800">{question}<ChevronDown className="shrink-0 text-orange-500 transition group-open:rotate-180" size={18} /></summary>
                <p className="max-w-2xl pt-4 text-sm leading-7 text-slate-500">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:text-left lg:px-8">
          <div><Logo /><p className="mt-3 text-xs text-slate-400">Gestão e cardápio digital para pizzarias.</p></div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-slate-400"><a className="hover:text-white" href="#funcionalidades">Funcionalidades</a><a className="hover:text-white" href="#como-funciona">Como funciona</a><a className="hover:text-white" href={DEMO_URL} target="_blank" rel="noreferrer">Ver demonstração</a><a className="hover:text-white" href={APP_URL} target="_blank" rel="noreferrer">Plataforma</a></div>
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} FornoGestor. Todos os direitos reservados.</p>
        </div>
      </footer>
      <a href={DEMO_URL} target="_blank" rel="noreferrer" aria-label="Abrir demonstração do FornoGestor" className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-2xl shadow-orange-900/30 transition hover:-translate-y-1 hover:bg-orange-600">
        <ExternalLink size={16}/> Ver demonstração
      </a>
    </main>
  );
}
