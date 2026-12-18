import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocKey = 'privacidade' | 'termos';

interface LegalModalProps {
  activeDoc: LegalDocKey | null;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<
  LegalDocKey,
  { title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  privacidade: {
    title: 'Política de Privacidade (LGPD)',
    subtitle: 'FornoGestor · Proteção de dados pessoais',
    sections: [
      {
        heading: '1. Dados informados nesta página',
        body: 'Esta página de apresentação do FornoGestor não coleta dados sensíveis nem solicita cartão de crédito. Ao clicar nos botões de teste grátis ou demonstração, você é direcionado para a plataforma oficial do FornoGestor.',
      },
      {
        heading: '2. Dados usados no cadastro do teste gratuito',
        body: 'Para criar e validar a conta de teste de 7 dias na plataforma, são solicitados e-mail, dados do estabelecimento, CPF/CNPJ e WhatsApp. Essas informações são usadas para identificar a loja, prevenir testes duplicados e prestar suporte.',
      },
      {
        heading: '3. Pagamentos online via Mercado Pago',
        body: 'Quando a pizzaria opta por conectar sua própria conta do Mercado Pago para receber por Pix ou cartão online, o processamento financeiro ocorre diretamente sob as regras e a criptografia do Mercado Pago.',
      },
      {
        heading: '4. Seus direitos',
        body: 'Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), o titular pode solicitar confirmação, correção ou exclusão de seus dados diretamente pelos canais de atendimento disponíveis dentro da plataforma FornoGestor.',
      },
    ],
  },
  termos: {
    title: 'Termos de Uso',
    subtitle: 'FornoGestor · Regras de uso e teste gratuito',
    sections: [
      {
        heading: '1. Teste gratuito de 7 dias',
        body: 'Cada estabelecimento tem direito a 1 (um) período gratuito de 7 dias para avaliar o sistema, mediante confirmação de e-mail e cadastro dos dados básicos (incluindo CPF/CNPJ e WhatsApp). Não é exigido cartão de crédito e não há cobrança automática ao término do prazo.',
      },
      {
        heading: '2. Plano mensal opcional e sem comissão',
        body: 'Ao fim dos 7 dias, caso o responsável deseje manter o cardápio público e o painel ativos, poderá contratar a assinatura mensal fixa de R$ 79,90/mês, sem cobrança de comissão por pedido pelo FornoGestor. Quando ativado o pagamento online, aplicam-se exclusivamente as taxas normais do próprio Mercado Pago. Caso opte por não assinar, o acesso é pausado e os dados cadastrados permanecem salvos.',
      },
      {
        heading: '3. Recursos externos e compatibilidade',
        body: 'A importação de cardápio com IA gera um rascunho que deve ser revisado antes de salvar (limitada a até 2 importações no teste grátis e liberada no plano pago, sujeita à disponibilidade do serviço de IA). A impressão térmica (58 mm e 80 mm) utiliza o recurso de impressão do navegador e depende da compatibilidade da impressora e do dispositivo.',
      },
      {
        heading: '4. Acompanhamento de pedidos',
        body: 'O link individual enviado para que o cliente acompanhe o andamento do pedido permanece disponível por até 6 horas após a finalização. O envio de mensagens no WhatsApp é iniciado manualmente pela equipe da pizzaria.',
      },
    ],
  },
};

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const content = LEGAL_CONTENT[activeDoc];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <X size={20} />
        </button>

        <p className="text-xs font-medium text-slate-500">{content.subtitle}</p>
        <h2
          id="legal-modal-title"
          className="mt-1.5 pr-10 text-2xl font-extrabold tracking-tight text-slate-950"
        >
          {content.title}
        </h2>

        <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="font-bold text-slate-950">{section.heading}</h3>
              <p className="mt-1">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex justify-end border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-950 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
