import { useEffect } from 'react';
import { X } from 'lucide-react';

export type PolicyKey = 'privacidade' | 'termos' | 'reembolso';

interface PolicyModalProps {
  activePolicy: PolicyKey | null;
  onClose: () => void;
}

const POLICY_CONTENT: Record<
  PolicyKey,
  { title: string; updatedAt: string; sections: { heading: string; body: string }[] }
> = {
  privacidade: {
    title: 'Política de Privacidade (LGPD)',
    updatedAt: 'Atualizada em novembro de 2026',
    sections: [
      {
        heading: '1. Coleta e uso de dados',
        body: 'Esta página de apresentação (MP Designer) não coleta nem armazena dados pessoais sensíveis durante a navegação. Ao clicar nos botões de compra, você é direcionado ao ambiente seguro da plataforma de pagamentos Cakto para concluir o pedido.',
      },
      {
        heading: '2. Dados informados no pagamento',
        body: 'Os dados preenchidos no checkout (nome, e-mail para entrega dos links e informações de pagamento) são processados exclusivamente pela Cakto sob criptografia para liberar o acesso imediato aos 30 modelos no Canva e emitir suporte pós-venda.',
      },
      {
        heading: '3. Seus direitos',
        body: 'Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar a atualização ou exclusão de seus dados de contato a qualquer momento pelos canais oficiais de suporte informados no e-mail de compra.',
      },
    ],
  },
  termos: {
    title: 'Termos de Uso — MP Designer',
    updatedAt: 'Atualizados em novembro de 2026',
    sections: [
      {
        heading: '1. O que está incluído no Pack',
        body: 'Ao adquirir o Pack 30 Convites Infantis MP Designer, você recebe acesso vitalício aos links de modelo editáveis no Canva gratuito (10 temas Neutros/Unissex, 10 temas para Meninas, 10 temas para Meninos e 2 variações bônus).',
      },
      {
        heading: '2. Licença de uso pessoal e comercial',
        body: 'Você pode personalizar os convites para festas da sua família ou prestar serviços de personalização de convites finais (em PNG, JPG ou PDF) para clientes da sua papelaria ou buffet. É proibida a revenda, doação ou redistribuição dos links editáveis originais do pack como pacote concorrente.',
      },
      {
        heading: '3. Requisitos técnicos',
        body: 'Para editar os modelos é necessário possuir uma conta gratuita no Canva (aplicativo no celular ou navegador). O valor pago refere-se exclusivamente aos modelos digitais criados pela MP Designer; não há cobrança de mensalidade.',
      },
    ],
  },
  reembolso: {
    title: 'Política de Reembolso e Garantia',
    updatedAt: 'Garantia incondicional de 7 dias',
    sections: [
      {
        heading: '1. Direito de arrependimento (7 dias)',
        body: 'Conforme o artigo 49 do Código de Defesa do Consumidor, você tem até 7 (sete) dias corridos após a confirmação da compra para testar os modelos e solicitar o cancelamento integral, sem burocracia.',
      },
      {
        heading: '2. Como solicitar',
        body: 'O pedido de reembolso pode ser feito diretamente pela plataforma Cakto utilizando o e-mail cadastrado na compra ou através do suporte informado no comprovante do pedido. O estorno segue o prazo do meio de pagamento utilizado (Pix ou cartão).',
      },
    ],
  },
};

export function PolicyModal({ activePolicy, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!activePolicy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePolicy, onClose]);

  if (!activePolicy) return null;

  const content = POLICY_CONTENT[activePolicy];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          aria-label="Fechar política"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-medium text-slate-500">{content.updatedAt}</p>
        <h3
          id="policy-modal-title"
          className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-950 pr-8"
        >
          {content.title}
        </h3>

        <div className="mt-6 space-y-5 text-sm text-slate-600 leading-relaxed">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h4 className="font-semibold text-slate-950">{section.heading}</h4>
              <p className="mt-1.5">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 pt-4 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
