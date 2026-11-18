import React, { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle2, Loader2, AlertCircle, X, LogOut, ShieldAlert, KeyRound } from 'lucide-react';
import {
  publishMcqToTelegram,
  TelegramMcqPayload,
  TelegramAuthUser,
  TELEGRAM_CONFIG,
  TG_ADMIN_AUTH_EVENT,
  getVerifiedTelegramAdminSession,
  clearTelegramAdminSession,
} from '../services/telegramService';

declare global {
  interface Window {
    onTelegramAuth?: (user: TelegramAuthUser) => void;
  }
}

const AUTHORIZED_TELEGRAM_ID = '5542228305';
const BOT_USERNAME = 'FlashMindQuizBot';

interface PushToTelegramButtonProps {
  mcq: TelegramMcqPayload;
  channelHandle?: string;
  compact?: boolean;
  className?: string;
}

type BroadcastStatus = 'idle' | 'loading' | 'success' | 'error';

export const PushToTelegramButton: React.FC<PushToTelegramButtonProps> = ({
  mcq,
  channelHandle = TELEGRAM_CONFIG.DEFAULT_CHANNEL,
  compact = false,
  className = '',
}) => {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return getVerifiedTelegramAdminSession() !== null;
  });
  const [showIdPrompt, setShowIdPrompt] = useState<boolean>(false);
  const [adminIdInput, setAdminIdInput] = useState<string>('');
  const [status, setStatus] = useState<BroadcastStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [accessDeniedMessage, setAccessDeniedMessage] = useState<string | null>(null);
  const widgetContainerRef = useRef<HTMLDivElement>(null);

  // Verify sessionStorage on mount and register window.onTelegramAuth(user)
  useEffect(() => {
    const verifySessionFromStorage = () => {
      try {
        const stored = sessionStorage.getItem('tg_admin_session');
        if (stored) {
          const parsedUser = JSON.parse(stored) as TelegramAuthUser;
          if (parsedUser && String(parsedUser.id) === AUTHORIZED_TELEGRAM_ID) {
            setIsAdmin(true);
            setAccessDeniedMessage(null);
            return;
          }
        }
      } catch {
        // ignore parse errors
      }
      setIsAdmin(false);
    };

    verifySessionFromStorage();

    window.onTelegramAuth = (user: TelegramAuthUser) => {
      if (user && String(user.id).trim() === AUTHORIZED_TELEGRAM_ID) {
        sessionStorage.setItem('tg_admin_session', JSON.stringify(user));
        setIsAdmin(true);
        setShowIdPrompt(false);
        setAccessDeniedMessage(null);
        window.dispatchEvent(new CustomEvent(TG_ADMIN_AUTH_EVENT));
      } else {
        setIsAdmin(false);
        const deniedMsg = 'Access Denied: Your Telegram account is not authorized for admin broadcasting.';
        setAccessDeniedMessage(deniedMsg);
        window.dispatchEvent(
          new CustomEvent(TG_ADMIN_AUTH_EVENT, { detail: { deniedMsg } })
        );
      }
    };

    const handleAuthChange = (evt: Event) => {
      const customEvt = evt as CustomEvent<{ deniedMsg?: string }>;
      if (customEvt.detail?.deniedMsg) {
        setAccessDeniedMessage(customEvt.detail.deniedMsg);
      }
      verifySessionFromStorage();
    };

    window.addEventListener(TG_ADMIN_AUTH_EVENT, handleAuthChange);
    return () => {
      window.removeEventListener(TG_ADMIN_AUTH_EVENT, handleAuthChange);
    };
  }, []);

  // Dynamically load https://telegram.org/js/telegram-widget.js?22 when not authenticated
  useEffect(() => {
    if (isAdmin || !widgetContainerRef.current) return;

    const container = widgetContainerRef.current;
    container.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.async = true;
    script.setAttribute('data-telegram-login', BOT_USERNAME);
    script.setAttribute('data-size', 'medium');
    script.setAttribute('data-userpic', 'false');
    script.setAttribute('data-onauth', 'onTelegramAuth(user)');

    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, [isAdmin]);

  // Reset broadcast status when the active question changes
  useEffect(() => {
    setStatus('idle');
    setErrorMessage(null);
  }, [mcq.question]);

  const handleBroadcast = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!isAdmin || status === 'loading') return;

    setStatus('loading');
    setErrorMessage(null);

    const result = await publishMcqToTelegram(mcq, channelHandle);

    if (result.ok) {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
      }, 3000);
    } else {
      setErrorMessage(result.error || 'Failed to broadcast poll to Telegram.');
      setStatus('idle');
    }
  };

  const handleAdminLogout = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    sessionStorage.removeItem('tg_admin_session');
    clearTelegramAdminSession();
    setIsAdmin(false);
    setStatus('idle');
    setErrorMessage(null);
    setAdminIdInput('');
  };

  const handleManualIdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!adminIdInput.trim()) return;
    if (window.onTelegramAuth) {
      window.onTelegramAuth({
        id: adminIdInput.trim(),
        first_name: 'Admin',
        auth_date: Math.floor(Date.now() / 1000),
      });
    }
  };

  return (
    <div className={`inline-flex flex-col items-end gap-1.5 ${className}`}>
      {isAdmin ? (
        <div className="inline-flex items-center gap-1.5 flex-wrap justify-end">
          <button
            type="button"
            onClick={handleBroadcast}
            disabled={status === 'loading'}
            title={`Broadcast this MCQ as an interactive Quiz Poll to ${channelHandle}`}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-bold transition-all duration-200 select-none border shadow-sm ${
              compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
            } ${
              status === 'success'
                ? 'bg-emerald-600 text-white border-emerald-400 shadow-emerald-500/25 cursor-default'
                : status === 'loading'
                ? 'bg-sky-600/60 text-sky-100 border-sky-400/40 cursor-not-allowed opacity-80'
                : 'bg-gradient-to-r from-[#229ED9] to-sky-600 hover:from-sky-500 hover:to-blue-600 text-white border-sky-400/40 hover:shadow-md hover:shadow-sky-500/20 active:scale-95 cursor-pointer'
            }`}
          >
            {status === 'loading' && (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                <span>Broadcasting...</span>
              </>
            )}

            {status === 'success' && (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>✅ Sent to {channelHandle}!</span>
              </>
            )}

            {status === 'idle' && (
              <>
                <Send className="w-3 h-3 shrink-0" />
                <span>✈️ Push to Telegram</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleAdminLogout}
            title="Clear Telegram Admin Session"
            className={`inline-flex items-center justify-center gap-1 rounded-xl font-bold transition-all duration-200 border bg-slate-800 hover:bg-rose-950/80 text-slate-300 hover:text-rose-200 border-slate-700 hover:border-rose-500/50 cursor-pointer ${
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
            }`}
          >
            <LogOut className="w-3 h-3 shrink-0" />
            <span>Admin Logout</span>
          </button>
        </div>
      ) : (
        <div
          onClick={(e) => e.stopPropagation()}
          className="inline-flex flex-col items-end gap-1"
        >
          <div className="inline-flex items-center gap-1.5 flex-wrap justify-end">
            <div ref={widgetContainerRef} className="flex items-center justify-end" />
            {!showIdPrompt ? (
              <button
                type="button"
                onClick={() => setShowIdPrompt(true)}
                className={`inline-flex items-center gap-1 rounded-xl font-bold border bg-slate-900 hover:bg-slate-800 text-sky-300 border-sky-500/40 transition cursor-pointer ${
                  compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
                }`}
              >
                <KeyRound className="w-3 h-3 text-sky-400 shrink-0" />
                <span>Admin Sign In</span>
              </button>
            ) : (
              <form onSubmit={handleManualIdSubmit} className="inline-flex items-center gap-1">
                <input
                  type="password"
                  value={adminIdInput}
                  onChange={(e) => setAdminIdInput(e.target.value)}
                  placeholder="Telegram ID"
                  className="px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 focus:border-sky-400 text-xs text-white w-28 font-mono outline-none"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold cursor-pointer"
                >
                  Unlock
                </button>
                <button
                  type="button"
                  onClick={() => setShowIdPrompt(false)}
                  className="p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
          {accessDeniedMessage && (
            <div
              role="alert"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-950/95 border border-rose-500/50 text-rose-200 text-[11px] shadow-md"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>{accessDeniedMessage}</span>
              <button
                type="button"
                onClick={() => setAccessDeniedMessage(null)}
                className="text-rose-400 hover:text-white transition cursor-pointer ml-1"
                aria-label="Dismiss access denied alert"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2 px-3 py-2 rounded-xl bg-rose-950/95 border border-rose-500/50 text-rose-200 text-[11px] max-w-xs sm:max-w-sm shadow-lg animate-in fade-in duration-150"
        >
          <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
          <span className="flex-1 leading-snug text-left">{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            className="text-rose-400 hover:text-white transition cursor-pointer shrink-0"
            aria-label="Dismiss Telegram error"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
