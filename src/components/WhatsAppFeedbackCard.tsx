import {
  BatteryFull,
  Camera,
  CheckCheck,
  ChevronLeft,
  Mic,
  Phone,
  Plus,
  Video,
  Wifi,
} from 'lucide-react';

export interface ChatMessage {
  id: string;
  sender: 'client' | 'store';
  text: string;
  time: string;
}

export interface WhatsAppFeedback {
  name: string;
  initials: string;
  role: string;
  avatarBg: string;
  statusTime: string;
  dateLabel: string;
  messages: ChatMessage[];
}

interface WhatsAppFeedbackCardProps {
  feedback: WhatsAppFeedback;
}

export function WhatsAppFeedbackCard({ feedback }: WhatsAppFeedbackCardProps) {
  return (
    <div className="mx-auto w-full max-w-[360px] rounded-2xl overflow-hidden bg-[#EFEAE2] text-slate-900 border border-slate-200 shadow-sm flex flex-col">
      {/* iOS Screenshot Status Bar */}
      <div className="bg-[#F6F6F6] px-4 pt-2.5 pb-1 flex items-center justify-between text-[11px] font-semibold text-slate-950 select-none">
        <span className="font-mono tabular-nums tracking-tight">
          {feedback.statusTime}
        </span>

        <div className="flex items-center gap-1.5 text-slate-900" aria-hidden="true">
          <Wifi className="w-3.5 h-3.5" strokeWidth={2.2} />
          <BatteryFull className="w-4 h-4" strokeWidth={2.2} />
        </div>
      </div>

        {/* WhatsApp iOS Header */}
        <div className="bg-[#F6F6F6] border-b border-slate-200/90 px-2.5 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <ChevronLeft className="w-5 h-5 text-[#007AFF] shrink-0" strokeWidth={2.2} />
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${feedback.avatarBg}`}
            >
              {feedback.initials}
            </div>
            <div className="min-w-0 pl-0.5">
              <p className="text-[13px] font-semibold text-slate-950 leading-tight truncate">
                {feedback.name}
              </p>
              <p className="text-[10.5px] text-slate-500 leading-tight truncate">
                {feedback.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 pr-1.5 text-[#007AFF] shrink-0" aria-hidden="true">
            <Video className="w-4 h-4" strokeWidth={1.8} />
            <Phone className="w-3.5 h-3.5" strokeWidth={1.8} />
          </div>
        </div>

        {/* Chat Wallpaper & Conversation */}
        <div
          className="px-3 py-3.5 space-y-2.5 min-h-[290px] flex flex-col justify-between bg-[radial-gradient(rgba(15,23,42,0.045)_1px,transparent_0)] bg-[length:14px_14px]"
        >
          <div className="space-y-2.5">
            <div className="flex justify-center">
              <span className="px-2.5 py-0.5 rounded-md bg-white/85 text-[10px] font-medium text-slate-600 shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
                {feedback.dateLabel}
              </span>
            </div>

            {feedback.messages.map((msg) => {
              const isStore = msg.sender === 'store';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isStore ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-xl px-3 py-2 text-[12.5px] leading-[1.38] shadow-[0_1px_1px_rgba(0,0,0,0.08)] ${
                      isStore
                        ? 'bg-[#D9FDD3] text-slate-900 rounded-tr-sm'
                        : 'bg-white text-slate-900 rounded-tl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500 font-mono tabular-nums">
                      <span>{msg.time}</span>
                      {isStore && (
                        <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" strokeWidth={2.2} />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* WhatsApp iOS Bottom Composer */}
        <div className="bg-[#F6F6F6] border-t border-slate-200/80 px-2.5 pt-2 pb-1.5">
          <div className="flex items-center gap-2 text-[#007AFF]">
            <Plus className="w-5 h-5 shrink-0" strokeWidth={2} />
            <div className="flex-1 h-7 rounded-full bg-white border border-slate-200 px-3 flex items-center justify-between text-[11px] text-slate-400">
              <span>Mensagem</span>
            </div>
            <Camera className="w-4 h-4 shrink-0" strokeWidth={1.9} />
            <Mic className="w-4 h-4 shrink-0" strokeWidth={1.9} />
          </div>

          {/* iOS Home Indicator */}
          <div className="mt-2.5 mb-0.5 flex justify-center" aria-hidden="true">
            <span className="h-1 w-24 rounded-full bg-slate-900/75" />
          </div>
        </div>
    </div>
  );
}
