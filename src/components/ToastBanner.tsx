import React from 'react';
import { Icon } from './Icon';

interface ToastBannerProps {
  message: string | null;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ message }) => {
  return (
    <div
      aria-live="polite"
      className={`fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-inverse-surface text-inverse-on-surface py-3 px-4 rounded-xl shadow-xl flex items-center gap-2.5 transition-all duration-300 z-[60] pointer-events-none ${
        message ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      <Icon name="check_circle" className="text-primary-fixed text-[20px] shrink-0" />
      <span className="text-[13px] font-medium leading-snug">{message}</span>
    </div>
  );
};
