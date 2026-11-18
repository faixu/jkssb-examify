import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Lock, LogOut, AlertCircle, X } from 'lucide-react';
import {
  useTelegramAdminAuth,
  TELEGRAM_BOT_USERNAME,
} from '../utils/telegramAdminAuth';

interface TelegramAdminWidgetProps {
  variant?: 'header' | 'footer';
  isDarkMode?: boolean;
}

export const TelegramAdminWidget: React.FC<TelegramAdminWidgetProps> = ({
  variant = 'footer',
  isDarkMode = true,
}) => {
  const {
    isAdmin,
    adminUser,
    logoutAdmin,
    unauthorizedMessage,
    clearUnauthorizedMessage,
  } = useTelegramAdminAuth();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Dynamically inject the official Telegram Login Widget script when the container is visible and !isAdmin
  useEffect(() => {
    if (isAdmin) return;
    if (variant === 'header' && !isPopoverOpen) return;

    const container = widgetContainerRef.current;
    if (!container) return;

    container.innerHTML = '';
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.async = true;
    script.setAttribute('data-telegram-login', TELEGRAM_BOT_USERNAME);
    script.setAttribute('data-size', 'medium');
    script.setAttribute('data-userpic', 'false');
    script.setAttribute('data-onauth', 'onTelegramAuth(user)');
    container.appendChild(script);

    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [isAdmin, variant, isPopoverOpen]);

  // Close header popover on outside click
  useEffect(() => {
    if (variant !== 'header' || !isPopoverOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setIsPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [variant, isPopoverOpen]);

  if (variant === 'header') {
    return (
      <div className="relative" ref={popoverRef}>
        {isAdmin ? (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="hidden lg:inline">
              Admin{adminUser?.first_name ? `: ${adminUser.first_name}` : ''}
            </span>
            <button
              type="button"
              onClick={logoutAdmin}
              className="ml-1 text-[10px] font-semibold underline text-rose-500 hover:text-rose-400 transition cursor-pointer"
              title="Clear sessionStorage tg_admin_session and revoke broadcast access"
            >
              Logout Admin
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsPopoverOpen((prev) => !prev)}
            className={`p-1.5 sm:px-2 sm:py-1.5 rounded-xl border transition cursor-pointer inline-flex items-center gap-1 text-[11px] font-semibold ${
              isDarkMode
                ? 'bg-slate-900 text-slate-400 border-slate-800 hover:text-sky-300 hover:border-sky-500/40'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-sky-700 hover:border-sky-300'
            }`}
            title="Admin Login for Telegram Channel Broadcast"
          >
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden xl:inline">Admin</span>
          </button>
        )}

        {isPopoverOpen && !isAdmin && (
          <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-slate-900 border border-slate-700/90 shadow-2xl p-3.5 z-50 text-xs text-slate-200 space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-1.5 font-bold text-white">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>Telegram Broadcast Admin</span>
              </div>
              <button
                type="button"
                onClick={() => setIsPopoverOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Sign in with your authorized Telegram account to unlock the{' '}
              <span className="text-sky-300 font-semibold">Push to Telegram</span> broadcast controls.
            </p>
            <div
              ref={widgetContainerRef}
              className="min-h-[40px] flex items-center justify-center py-1"
            />
            {unauthorizedMessage && (
              <div className="flex items-start gap-2 p-2 rounded-xl bg-rose-950/90 border border-rose-500/40 text-rose-200 text-[11px]">
                <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                <span className="flex-1">{unauthorizedMessage}</span>
                <button
                  type="button"
                  onClick={clearUnauthorizedMessage}
                  className="text-rose-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Footer variant
  return (
    <div className="pt-2 space-y-2">
      <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
        <span>Telegram Broadcast Admin</span>
      </div>

      {isAdmin ? (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
          <span className="font-semibold">
            Admin Active ({adminUser?.first_name || 'ID: 5542228305'})
          </span>
          <button
            type="button"
            onClick={logoutAdmin}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400 hover:text-rose-300 underline cursor-pointer ml-1"
          >
            <LogOut className="w-3 h-3" />
            <span>Logout Admin</span>
          </button>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div
            ref={widgetContainerRef}
            className="min-h-[36px] flex items-center justify-start"
          />
          {unauthorizedMessage && (
            <div className="flex items-start gap-2 p-2 rounded-xl bg-rose-950/90 border border-rose-500/40 text-rose-200 text-[11px]">
              <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
              <span className="flex-1">{unauthorizedMessage}</span>
              <button
                type="button"
                onClick={clearUnauthorizedMessage}
                className="text-rose-400 hover:text-white cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
