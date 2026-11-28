import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Smartphone, X } from 'lucide-react';
import { InvitationTheme } from '../data/invitations';
import { InvitationImage } from './InvitationImage';

interface InvitationModalProps {
  theme: InvitationTheme | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  checkoutUrl: string;
}

export function InvitationModal({
  theme,
  onClose,
  onPrev,
  onNext,
  checkoutUrl,
}: InvitationModalProps) {
  const [showBonus, setShowBonus] = useState(false);

  useEffect(() => {
    setShowBonus(false);
  }, [theme?.id]);

  useEffect(() => {
    if (!theme) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [theme, onClose, onPrev, onNext]);

  if (!theme) return null;

  const activeImage = showBonus && theme.bonusImageUrl ? theme.bonusImageUrl : theme.imageUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 sm:p-6 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-theme-title"
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/95 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          aria-label="Fechar visualização"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Preview Stage */}
        <div
          className="md:col-span-6 bg-[#F1F5F9] p-5 sm:p-7 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-slate-200 select-none"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        >
          <div className="w-full max-w-[320px] aspect-[3/4] rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm">
            <InvitationImage
              src={activeImage}
              alt={`Convite infantil tema ${theme.title}`}
              title={theme.title}
              maxWidth={620}
              className="w-full h-full object-cover"
            />
          </div>

          {theme.bonusImageUrl && (
            <div className="mt-4 inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => setShowBonus(false)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  !showBonus
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Modelo Principal
              </button>
              <button
                type="button"
                onClick={() => setShowBonus(true)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  showBonus
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Variação Bônus
              </button>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between w-full max-w-[320px]">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              Tema anterior
            </button>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {theme.numberLabel} / 30
            </span>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              Próximo tema
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Details & Conversion Panel */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="font-mono tabular-nums">Tema {theme.numberLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{theme.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Canva Free</span>
            </div>

            <h3
              id="modal-theme-title"
              className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950"
            >
              {theme.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {theme.summary}
            </p>

            <div className="mt-5 pt-5 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-900">
                Paleta visual do modelo
              </p>
              <p className="mt-1 text-sm text-slate-600">{theme.paletteNote}</p>
            </div>

            <div className="mt-5 pt-5 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-900">
                O que você edita em 3 minutos no Canva gratuito
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>Nome da criança, idade e frase de boas-vindas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>Data, horário, endereço completo e link/WhatsApp de confirmação</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>Fontes, tamanhos e exportação em PNG para WhatsApp ou PDF para gráfica</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-slate-200">
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
              <Smartphone className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Este modelo já faz parte do Pack Completo com todos os 30 temas.</span>
            </div>
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-flex items-center justify-center w-full py-3.5 px-5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              Garantir o Pack com os 30 Convites — R$ 19,99
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
