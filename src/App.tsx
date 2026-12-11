import {
  ArrowRight, Check, ChevronDown, ChefHat, Clock3, CreditCard, FileImage,
  MessageCircle, Printer, QrCode, ShieldCheck, Smartphone, Sparkles,
  Store, Truck, Utensils, ClipboardList, WalletCards, Zap, Menu, X,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';

const APP_URL = 'https://fornogestor-phi.vercel.app';
const DEMO_URL = 'https://fornogestor-phi.vercel.app/demonstracao';

const benefits = [
  { icon: Utensils, title: 'Cardápio digital completo', text: 'Mostre pizzas, tamanhos, sabores, meio a meio, bordas, adicionais, bebidas e outros produtos em uma página feita para celular.' },
  { icon: ClipboardList, title: 'Pedidos em um só lugar', text: 'Receba os pedidos do cardápio em um painel organizado por etapas: recebido, confirmado, preparando, pronto, saiu para entrega e concluído.' },
  { icon: QrCode, title: 'Pix online com confirmação', text: 'Conecte o Mercado Pago da pizzaria e ofereça pagamento por Pix com QR Code. O sistema consulta a confirmação do pagamento.' },
  { icon: CreditCard, title: 'Cartão online', text: 'Habilite o pagamento com cartão diretamente no cardápio, separado da opção de cartão na maquininha.' },
  { icon: Printer, title: 'Impressão térmica', text: 'Imprima e reimprima os pedidos em impressoras térmicas de 58 mm ou 80 mm, direto pelo painel.' },
  { icon: Clock3, title: 'Acompanhamento por link', text: 'Cada pedido recebe um link para o cliente acompanhar as atualizações. O acesso fica disponível por até 6 horas.' },
  { icon: Sparkles, title: 'Cardápio criado com IA', text: 'Envie fotos, PDF ou texto do seu cardápio. A IA organiza categorias, tamanhos, sabores e preços para você revisar antes de salvar.' },
  { icon: Truck, title: 'Entrega sob suas regras', text: 'Configure bairros, regiões, taxas específicas e taxa padrão. O cálculo é aplicado no checkout.' },
  { icon: Store, title: 'Identidade da sua pizzaria', text: 'Personalize nome, logo, capa, cores, horários e informações da loja. O cardápio fica com a cara do seu negócio.' },
];

const steps = [
  ['01', 'Monte ou importe seu cardápio', 'Cadastre os itens manualmente ou comece enviando uma foto, PDF ou texto para a IA organizar.'],
  ['02', 'Compartilhe seu link', 'Coloque o cardápio na bio, envie pelo WhatsApp ou divulgue nas redes sociais. Seu cliente abre sem instalar aplicativo.'],
  ['03', 'Receba e organize os pedidos', 'Os pedidos chegam ao painel com itens, personalizações, endereço, entrega e forma de pagamento.'],
  ['04', 'Prepare, imprima e atualize', 'Sua equipe acompanha cada etapa, imprime o pedido e atualiza o status para o cliente.'],
];

function Logo() {
  return <a href="#inicio" className="flex items-center gap-2.5" aria-label="FornoGestor - início">
    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20"><ChefHat size={23} strokeWidth={2.3} /></span>
    <span className="text-xl font-extrabold tracking-tight text-slate-950">Forno<span className="text-orange-500">Gestor</span></span>
  </a>;
}

function TrialButton({ className = '', children = 'Quero testar grátis por 7 dias' }: { className?: string; children?: ReactNode }) {
  return <a href={APP_URL} className={className}>{children}</a>;
}

function DashboardPreview() {
  const rows = [
    ['#1048', 'Mariana Costa', 'Recebido', 'R$ 86,90', 'bg-sky-100 text-sky-700'],
    ['#1047', 'Rafael Lima', 'Preparando', 'R$ 64,00', 'bg-amber-100 text-amber-700'],
    ['#1046', 'Camila Souza', 'Pronto', 'R$ 112,50', 'bg-emerald-100 text-emerald-700'],
  ];
  return <div className="relative mx-auto w-full max-w-[590px]">
    <div className="absolute -inset-6 rounded-[3rem] bg-orange-400/20 blur-3xl" />
    <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-slate-900 p-3 shadow-2xl shadow-slate-950/50 sm:p-4">
      <div className="flex items-center justify-between border-b border-white/10 px-2 pb-4">
        <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-xl bg-orange-500 text-white"><ChefHat size={17}/></span><div><p className="text-xs font-bold text-white">FornoGestor · Pedidos</p><p className="text-[10px] text-slate-400">Painel da pizzaria</p></div></div>
        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">● Operação ativa</span>
      </div>
      <div className="grid grid-cols-3 gap-2 py-4">
        { [['Recebidos','12'],['Em preparo','04'],['Concluídos','28']].map(([label,value]) => <div key={label} className="rounded-xl bg-white/[.06] p-3"><p className="text-[10px] text-slate-400">{label}</p><p className="mt-1 text-xl font-extrabold text-white">{value}</p></div>) }
      </div>
      <div className="overflow-hidden rounded-2xl bg-white p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between"><div><p className="text-xs font-extrabold text-slate-900">Pedidos recentes</p><p className="text-[10px] text-slate-500">Exemplo ilustrativo do painel</p></div><span className="rounded-lg bg-orange-50 p-2 text-orange-500"><ClipboardList size={16}/></span></div>
        <div className="space-y-2">{rows.map(([id,name,status,value,color]) => <div key={id} className="flex items-center gap-2 rounded-xl border border-slate-100 p-2.5"><div className="min-w-0 flex-1"><p className="text-[11px] font-bold text-slate-800">{id} · {name}</p><p className="mt-0.5 text-[10px] text-slate-500">{value}</p></div><span className={`rounded-full px-2 py-1 text-[9px] font-bold ${color}`}>{status}</span></div>)}</div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-white/[.04] px-3 py-2.5"><span className="text-[10px] text-slate-300">Impressão térmica pronta</span><span className="flex items-center gap-1 text-[10px] font-bold text-emerald-300"><Check size={13}/> 58 mm · 80 mm</span></div>
      <p className="px-2 pt-3 text-center text-[9px] text-slate-500">Prévia ilustrativa · Conheça a demonstração real</p>
    </div>
  </div>;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-500">{children}</p>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const cta = 'inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-400';
  return <main id="inicio" className="overflow-hidden bg-white text-slate-900">
    <div className="bg-orange-500 px-4 py-2 text-center text-xs font-extrabold text-white sm:text-sm">7 DIAS GRÁTIS · SEM CARTÃO DE CRÉDITO · SEM COBRANÇA AUTOMÁTICA AO FINAL DO TESTE</div>
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Logo/>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex"><a className="hover:text-orange-500" href="#problema">O problema</a><a className="hover:text-orange-500" href="#solucao">A solução</a><a className="hover:text-orange-500" href="#recursos">Recursos</a><a className="hover:text-orange-500" href="#duvidas">Dúvidas</a></nav>
        <div className="hidden items-center gap-3 md:flex"><a href={DEMO_URL} target="_blank" rel="noreferrer" className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-orange-300 hover:text-orange-600">Ver demonstração</a><TrialButton className="rounded-full bg-orange-500 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600">Testar 7 dias grátis <ArrowRight size={15}/></TrialButton></div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700 md:hidden" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
      {menuOpen && <nav className="border-t border-slate-100 bg-white px-5 py-4 md:hidden"><div className="flex flex-col gap-4 text-sm font-semibold text-slate-700"><a onClick={closeMenu} href="#problema">O problema</a><a onClick={closeMenu} href="#solucao">A solução</a><a onClick={closeMenu} href="#recursos">Recursos</a><a onClick={closeMenu} href="#duvidas">Dúvidas</a><a onClick={closeMenu} href={DEMO_URL} target="_blank" rel="noreferrer" className="rounded-full border border-orange-200 px-5 py-3 text-center text-orange-600">Ver demonstração</a><TrialButton className="rounded-full bg-orange-500 px-5 py-3 text-center font-extrabold text-white">Começar teste grátis</TrialButton></div></nav>}
    </header>

    <section className="relative isolate bg-slate-950">
      <div className="absolute inset-0 -z-10 overflow-hidden"><div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-orange-500/20 blur-[100px]"/><div className="absolute -bottom-64 left-0 h-[30rem] w-[30rem] rounded-full bg-red-500/10 blur-[100px]"/><div className="absolute inset-0 opacity-[.07]" style={{backgroundImage:'linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)',backgroundSize:'48px 48px'}}/></div>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-400/10 px-4 py-2 text-xs font-bold tracking-wide text-orange-300"><span className="h-2 w-2 rounded-full bg-orange-400"/> PARA DONOS DE PIZZARIAS</div>
          <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.7rem]">Sua pizzaria não precisa de mais trabalho. Precisa de um <span className="text-orange-400">processo que funciona.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">Chega de depender de conversas espalhadas, pedidos anotados às pressas e informações desencontradas. Coloque cardápio, pedidos, pagamentos e acompanhamento em um só fluxo.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><TrialButton className={cta}>Quero 7 dias grátis <ArrowRight size={18}/></TrialButton><a href={DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:border-orange-300 hover:bg-white/5">Ver o sistema funcionando</a></div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold text-slate-400"><span className="flex items-center gap-2"><Check size={14} className="text-orange-400"/> 7 dias sem pagar</span><span className="flex items-center gap-2"><Check size={14} className="text-orange-400"/> Sem cadastrar cartão</span><span className="flex items-center gap-2"><Check size={14} className="text-orange-400"/> Acesso pelo navegador</span></div>
        </div>
        <DashboardPreview/>
      </div>
    </section>

    <section id="problema" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8">
        <div><SectionLabel>Você conhece essa rotina?</SectionLabel><h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Quando a pizzaria enche, a desorganização aparece.</h2><p className="mt-5 text-base leading-8 text-slate-600">Um pedido chega no WhatsApp, outro por mensagem, alguém pergunta o preço de um sabor, a equipe tenta localizar o endereço e a cozinha precisa entender o que foi combinado.</p><p className="mt-4 text-base leading-8 text-slate-600">O problema não é falta de esforço. É tentar controlar uma operação inteira com ferramentas que não foram feitas para trabalhar juntas.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">{[['Pedidos espalhados','Informações em conversas diferentes.'],['Erros de anotação','Sabores, tamanhos e adicionais confundidos.'],['Taxas no improviso','Dificuldade para manter bairros e valores organizados.'],['Cliente sem atualização','A equipe precisa responder repetidamente sobre o pedido.']].map(([title,text])=><div key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5"><span className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-orange-100 text-orange-600"><Zap size={18}/></span><h3 className="font-extrabold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></div>)}</div>
      </div>
    </section>

    <section id="solucao" className="scroll-mt-24 bg-slate-950 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-5xl px-5 text-center lg:px-8"><SectionLabel>Conheça o FornoGestor</SectionLabel><h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Do primeiro clique à entrega: tudo conectado em um único lugar.</h2><p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-300">O cliente escolhe no seu cardápio digital. O pedido chega organizado ao painel. Sua equipe acompanha, imprime, atualiza o andamento e oferece formas de pagamento online. Você mantém o controle da operação.</p>
        <div className="mt-12 grid gap-4 text-left sm:grid-cols-4">{[['1','Cliente escolhe','Cardápio digital e personalização'],['2','Pedido chega','Painel com etapas e detalhes'],['3','Equipe prepara','Impressão e atualização do status'],['4','Cliente acompanha','Link individual por até 6 horas']].map(([n,t,d])=><div key={n} className="rounded-2xl border border-white/10 bg-white/[.05] p-5"><span className="text-3xl font-black text-orange-400">{n}</span><h3 className="mt-3 font-extrabold">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{d}</p></div>)}</div>
        <div className="mt-10"><TrialButton className={cta}>Quero organizar minha pizzaria <ArrowRight size={18}/></TrialButton></div>
      </div>
    </section>

    <section id="recursos" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="mx-auto max-w-3xl text-center"><SectionLabel>Mais do que um cardápio</SectionLabel><h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">As ferramentas que fazem diferença na rotina.</h2><p className="mt-5 text-base leading-7 text-slate-500">Recursos para apresentar melhor seus produtos, receber pedidos com clareza e acompanhar a operação.</p></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{benefits.map(({icon:Icon,title,text})=><article key={title} className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-slate-900/5"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-orange-600"><Icon size={23}/></span><h3 className="mt-5 text-lg font-extrabold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{text}</p></article>)}</div>
      </div>
    </section>

    <section className="border-y border-orange-100 bg-orange-50 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
        <div><SectionLabel>Uma das novidades</SectionLabel><h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950">Seu cardápio pode começar com uma foto ou PDF.</h2><p className="mt-4 text-base leading-8 text-slate-600">Em vez de cadastrar tudo do zero, envie imagens, páginas em PDF ou cole o texto do cardápio. A IA ajuda a estruturar categorias, tamanhos, sabores e preços. Você revisa as informações antes de salvar.</p><p className="mt-3 text-xs leading-6 text-slate-500">No teste grátis, estão incluídas até 2 importações com IA. O plano pago libera uso ilimitado, sujeito à disponibilidade do serviço de IA.</p></div>
        <div className="rounded-3xl border border-orange-200 bg-white p-6 shadow-xl shadow-orange-900/5"><div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-100 text-orange-600"><FileImage size={24}/></span><div><p className="font-extrabold text-slate-900">Importar cardápio com IA</p><p className="text-xs text-slate-500">Foto · PDF · Texto</p></div></div><div className="mt-6 grid grid-cols-3 gap-3">{[['Pizzas','12 sabores'],['Bebidas','8 itens'],['Adicionais','6 opções']].map(([a,b])=><div key={a} className="rounded-xl bg-slate-50 p-3 text-center"><p className="text-xs font-bold text-slate-800">{a}</p><p className="mt-1 text-[10px] text-slate-500">{b}</p></div>)}</div><div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-xs text-emerald-800"><span className="flex items-center gap-2 font-bold"><Check size={14}/> Rascunho pronto para revisar</span><p className="mt-1 text-emerald-700">Você confere nomes e preços antes de importar.</p></div></div>
      </div>
    </section>

    <section className="py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 lg:px-8"><div className="mx-auto max-w-3xl text-center"><SectionLabel>Comece sem complicação</SectionLabel><h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Em quatro etapas, sua operação ganha um fluxo mais claro.</h2></div><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([n,title,text])=><div key={n} className="rounded-3xl border border-slate-200 p-6"><span className="text-3xl font-black text-orange-500">{n}</span><h3 className="mt-4 font-extrabold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{text}</p></div>)}</div></div></section>

    <section className="bg-slate-50 py-16"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:text-left lg:px-8"><div><h2 className="text-2xl font-extrabold text-slate-950">Não fique só na promessa. Veja o sistema funcionando.</h2><p className="mt-2 text-sm text-slate-600">Explore a demonstração com dados fictícios e conheça a experiência na prática.</p></div><a href={DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-orange-300 bg-white px-6 py-3.5 text-sm font-extrabold text-orange-600 transition hover:bg-orange-50">Abrir demonstração <ArrowRight size={17}/></a></div></section>

    <section id="oferta" className="scroll-mt-24 bg-slate-950 py-20 text-white sm:py-24"><div className="mx-auto max-w-5xl px-5 text-center lg:px-8"><SectionLabel>Experimente na sua pizzaria</SectionLabel><h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Use por 7 dias. Sem cartão. Sem compromisso de continuar.</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">Cadastre sua pizzaria, configure o cardápio e experimente o fluxo de pedidos com sua equipe. Se fizer sentido para sua operação, você decide se quer continuar.</p>
      <div className="mx-auto mt-10 max-w-lg rounded-[2rem] border border-white/10 bg-white/[.06] p-7 text-left shadow-2xl sm:p-9"><div className="text-center"><span className="inline-flex rounded-full bg-emerald-400/10 px-4 py-2 text-xs font-extrabold text-emerald-300">7 DIAS DE ACESSO GRÁTIS</span><p className="mt-5 text-5xl font-black">R$ 0</p><p className="mt-2 text-sm text-slate-300">durante os primeiros 7 dias</p></div><div className="my-7 space-y-3 border-y border-white/10 py-6 text-sm text-slate-200">{['Cardápio digital e painel de pedidos','Impressão térmica e acompanhamento','Pix e cartão online via Mercado Pago (após conectar sua conta)','Importação de cardápio com IA: até 2 vezes no teste'].map(t=><p key={t} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-400"/>{t}</p>)}</div><TrialButton className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-orange-500/20 transition hover:bg-orange-400">Começar meus 7 dias grátis <ArrowRight size={18}/></TrialButton><p className="mt-4 text-center text-xs leading-6 text-slate-400">Não pedimos cartão. Ao final do teste, nada é cobrado automaticamente. Para continuar com a loja ativa, você escolhe assinar por R$ 79,90/mês.</p></div>
      <p className="mx-auto mt-6 max-w-2xl text-xs leading-6 text-slate-400">Para validar o teste, é necessário confirmar o e-mail e cadastrar os dados do estabelecimento, incluindo CPF/CNPJ e WhatsApp. Um teste por estabelecimento.</p>
    </div></section>

    <section id="duvidas" className="scroll-mt-24 bg-white py-20"><div className="mx-auto max-w-3xl px-5"><div className="text-center"><SectionLabel>Respostas diretas</SectionLabel><h2 className="mt-4 text-3xl font-extrabold text-slate-950">Perguntas frequentes</h2></div><div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">{[
      ['Preciso cadastrar cartão para testar?','Não. Os 7 dias são gratuitos e não exigem cartão. Ao final, não existe cobrança automática: você decide se quer contratar a assinatura.'],
      ['O que acontece depois dos 7 dias?','Se decidir continuar, a assinatura custa R$ 79,90 por mês. Se não assinar, o acesso ao painel e o cardápio público são pausados; seus dados e histórico permanecem salvos.'],
      ['Preciso instalar aplicativo?','Não. O FornoGestor funciona pelo navegador. Você acessa o painel e seus clientes abrem o cardápio por um link.'],
      ['Como funcionam os pagamentos online?','Você conecta a conta Mercado Pago da própria pizzaria e pode ativar Pix e cartão online separadamente. Os pagamentos são processados pelo Mercado Pago. A conexão da conta é necessária para habilitar o recurso.'],
      ['O WhatsApp é enviado automaticamente?','Não. O pedido chega ao painel e a equipe pode abrir uma mensagem pronta no WhatsApp para revisar e enviar pelo próprio dispositivo.'],
      ['A IA monta o cardápio inteiro sozinha?','A IA lê fotos, PDFs ou texto e prepara uma estrutura inicial de categorias, tamanhos, sabores e preços. Você revisa os dados antes de salvar.'],
      ['Quais impressoras são compatíveis?','O painel oferece impressão pelo navegador em formatos térmicos de 58 mm e 80 mm. A compatibilidade final depende do navegador, dispositivo e impressora.'],
      ['O cliente consegue acompanhar o pedido?','Sim. Após finalizar, ele recebe um link individual para acompanhar as mudanças de status por até 6 horas.'],
    ].map(([q,a])=><details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-extrabold text-slate-800">{q}<ChevronDown className="shrink-0 text-orange-500 transition group-open:rotate-180" size={18}/></summary><p className="max-w-2xl pt-4 text-sm leading-7 text-slate-500">{a}</p></details>)}</div></div></section>

    <section className="bg-orange-500 px-5 py-16 text-center text-white"><h2 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">Sua próxima noite de movimento pode ser muito mais organizada.</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-orange-50">Experimente o FornoGestor na sua pizzaria por 7 dias, sem cadastrar cartão.</p><div className="mt-8"><TrialButton className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-8 py-4 text-sm font-extrabold text-white transition hover:bg-slate-800">Quero começar agora <ArrowRight size={18}/></TrialButton></div></section>

    <footer className="bg-slate-950 py-9 text-white"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-center sm:flex-row sm:text-left lg:px-8"><div><Logo/><p className="mt-3 text-xs text-slate-400">Gestão e cardápio digital para pizzarias.</p></div><div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-slate-400"><a className="hover:text-white" href="#recursos">Recursos</a><a className="hover:text-white" href="#duvidas">Dúvidas</a><a className="hover:text-white" href={DEMO_URL} target="_blank" rel="noreferrer">Demonstração</a></div><p className="text-xs text-slate-500">© {new Date().getFullYear()} FornoGestor. Todos os direitos reservados.</p></div></footer>
    <TrialButton className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3.5 text-xs font-extrabold text-white shadow-2xl shadow-orange-900/30 transition hover:-translate-y-1 hover:bg-orange-600 sm:bottom-5 sm:right-5 sm:text-sm"><Zap size={15}/> Testar 7 dias grátis</TrialButton>
  </main>;
}
