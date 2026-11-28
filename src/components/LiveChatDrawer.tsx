import React, { useState } from 'react';
import { ChatMessage } from '../types';
import { Icon } from './Icon';
import { SmartImage } from './SmartImage';

interface LiveChatDrawerProps {
  open: boolean;
  onClose: () => void;
  peerName: string;
  peerAvatar: string;
  peerSubtitle: string;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
}

export const LiveChatDrawer: React.FC<LiveChatDrawerProps> = ({
  open,
  onClose,
  peerName,
  peerAvatar,
  peerSubtitle,
  messages,
  onSendMessage,
}) => {
  const [draft, setDraft] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  const quickReplies = [
    '¡Hola! ¿Confirmamos horario?',
    'El timbre es 4B en recepción',
    '¿Llevas insumos eco-friendly?',
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 bg-surface-container-low flex items-center justify-between border-b border-outline-variant/20">
          <div className="flex items-center gap-3 min-w-0">
            <SmartImage
              src={peerAvatar}
              alt={peerName}
              className="w-10 h-10 rounded-full object-cover shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <h3 className="text-[15px] font-bold text-on-surface truncate">{peerName}</h3>
                <Icon name="verified" filled className="text-primary text-[16px]" />
              </div>
              <p className="text-[12px] text-on-surface-variant truncate">{peerSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar chat"
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-surface">
          <div className="text-center">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary bg-primary-fixed/40 px-2.5 py-1 rounded-full">
              <Icon name="lock" className="text-[13px]" />
              Canal seguro LimpiaHogar
            </span>
          </div>

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-primary text-on-primary rounded-br-sm'
                    : 'bg-surface-container-lowest text-on-surface rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-outline mt-1 px-1">{msg.time}</span>
            </div>
          ))}
        </div>

        <div className="px-3 pt-2 pb-1 bg-surface-container-lowest border-t border-outline-variant/20 flex gap-1.5 overflow-x-auto no-scrollbar">
          {quickReplies.map((qr) => (
            <button
              key={qr}
              type="button"
              onClick={() => onSendMessage(qr)}
              className="shrink-0 text-[11px] font-semibold text-primary bg-surface-container-low hover:bg-surface-container px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap"
            >
              {qr}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-3 bg-surface-container-lowest flex items-center gap-2 pb-safe"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Escribe un mensaje..."
            className="flex-1 h-11 px-3.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface placeholder:text-outline outline-none focus:bg-surface-container transition-colors"
          />
          <button
            type="submit"
            aria-label="Enviar mensaje"
            className="w-11 h-11 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0 active:bg-primary-container transition-colors shadow-sm"
          >
            <Icon name="send" className="text-[20px]" />
          </button>
        </form>
      </div>
    </div>
  );
};
