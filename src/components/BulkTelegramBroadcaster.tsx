import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Square,
  X,
  Layers,
  LogOut,
  ShieldCheck,
  ShieldAlert,
  KeyRound,
} from 'lucide-react';
import {
  publishBulkMcqsToTelegram,
  TelegramMcqPayload,
  TelegramAuthUser,
  BulkTelegramProgress,
  TELEGRAM_CONFIG,
  TG_ADMIN_AUTH_EVENT,
  getVerifiedTelegramAdminSession,
  clearTelegramAdminSession,
} from '../services/telegramService';

const AUTHORIZED_TELEGRAM_ID = '5542228305';
const BOT_USERNAME = 'FlashMindQuizBot';

interface BulkTelegramBroadcasterProps {
  mcqs: TelegramMcqPayload[];
  batchTitle?: string;
  channelHandle?: string;
  defaultCount?: number;
  className?: string;
}

export const BulkTelegramBroadcaster: React.FC<BulkTelegramBroadcasterProps> = ({
  mcqs,
  batchTitle = 'FlashMind JKSSB & J&K Daily Drill',
  channelHandle = TELEGRAM_CONFIG.DEFAULT_CHANNEL,
  defaultCount = 20,
  className = '',
}) => {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return getVerifiedTelegramAdminSession() !== null;
  });
  const [adminIdInput, setAdminIdInput] = useState<string>('');
  const [accessDeniedMessage, setAccessDeniedMessage] = useState<string | null>(null);
  const [selectedCount, setSelectedCount] = useState<number>(defaultCount);
  const [isBroadcasting, setIsBroadcasting] = useState<boolean>(false);
  const [progress, setProgress] = useState<BulkTelegramProgress | null>(null);
  const [completedCount, setCompletedCount] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const widgetContainerRef = useRef<HTMLDivElement>(null);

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
        setAccessDeniedMessage(null);
        window.dispatchEvent(new CustomEvent(TG_ADMIN_AUTH_EVENT));
      } else {
        setIsAdmin(false);
        const deniedMsg = 'Access Denied: Your Telegram ID is not authorized for admin broadcasting.';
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

  const handleManualIdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminIdInput.trim()) return;
    if (window.onTelegramAuth) {
      window.onTelegramAuth({
        id: adminIdInput.trim(),
        first_name: 'Admin',
        auth_date: Math.floor(Date.now() / 1000),
      });
    }
  };

  const availableCount = mcqs.length;
  const effectiveCount = Math.min(selectedCount, availableCount);

  const handleStartBulkPush = async () => {
    if (!isAdmin || isBroadcasting || effectiveCount === 0) return;

    const batchToPush = mcqs.slice(0, effectiveCount);
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsBroadcasting(true);
    setCompletedCount(null);
    setErrorMessage(null);
    setProgress({
      current: 1,
      total: batchToPush.length,
      succeeded: 0,
      failed: 0,
      statusText: `Starting ${batchToPush.length}-question broadcast to ${channelHandle}...`,
    });

    const result = await publishBulkMcqsToTelegram(batchToPush, {
      channelHandle,
      batchTitle,
      delayMs: 3100, // Respects Telegram's 20 messages/minute channel limit
      onProgress: (p) => setProgress(p),
      signal: controller.signal,
    });

    setIsBroadcasting(false);
    abortControllerRef.current = null;

    if (result.ok) {
      setCompletedCount(result.succeeded);
      setTimeout(() => {
        setCompletedCount(null);
        setProgress(null);
      }, 6000);
    } else {
      setErrorMessage(result.error || 'Failed to broadcast batch to Telegram.');
      setProgress(null);
    }
  };

  const handleStopBulkPush = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  const handleAdminLogout = () => {
    handleStopBulkPush();
    sessionStorage.removeItem('tg_admin_session');
    clearTelegramAdminSession();
    setIsAdmin(false);
    setAdminIdInput('');
  };

  const progressPercentage =
    progress && progress.total > 0
      ? Math.round((progress.current / progress.total) * 100)
      : 0;

  if (!isAdmin) {
    return (
      <div
        className={`rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 sm:p-3.5 text-[#0F172A] flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${className}`}
      >
        <div className="flex items-center gap-2 text-xs text-[#475569]">
          <ShieldCheck className="w-4 h-4 text-[#1D4ED8] shrink-0" />
          <span>
            <strong className="text-[#0F172A]">Telegram Channel Broadcaster ({channelHandle}):</strong> Sign in with authorized admin account to push MCQs.
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 shrink-0">
          {/* Official Telegram Login Widget container */}
          <div ref={widgetContainerRef} className="flex items-center justify-end" />

          {/* Direct Admin Telegram ID Login */}
          <form onSubmit={handleManualIdSubmit} className="flex items-center gap-1.5">
            <div className="relative flex items-center">
              <KeyRound className="w-3.5 h-3.5 text-[#475569] absolute left-2.5 pointer-events-none" />
              <input
                type="password"
                value={adminIdInput}
                onChange={(e) => setAdminIdInput(e.target.value)}
                placeholder="Enter Admin Telegram ID"
                aria-label="Enter Admin Telegram ID"
                className="pl-8 pr-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#1D4ED8] text-xs text-[#0F172A] placeholder:text-[#64748B] outline-none w-44 font-mono"
              />
            </div>
            <button
              type="submit"
              className="btn-primary py-1.5 px-3 text-xs whitespace-nowrap"
            >
              Admin Sign In
            </button>
          </form>

          {accessDeniedMessage && (
            <div
              role="alert"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-[11px]"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#B91C1C] shrink-0" />
              <span>{accessDeniedMessage}</span>
              <button
                type="button"
                onClick={() => setAccessDeniedMessage(null)}
                className="text-[#B91C1C] hover:text-[#7F1D1D] transition cursor-pointer ml-1"
                aria-label="Dismiss alert"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 sm:p-3.5 text-[#0F172A] space-y-2.5 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Left Label & Batch Size Selector */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
            <Layers className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
            <span>Bulk Telegram Push ({channelHandle}):</span>
          </div>

          <div className="flex items-center gap-1 flex-wrap">
            {[10, 20, 25, 30, 50].map((cnt) => {
              const isSelected = selectedCount === cnt;
              return (
                <button
                  key={cnt}
                  type="button"
                  disabled={isBroadcasting}
                  onClick={() => setSelectedCount(cnt)}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold font-mono tabular-nums transition cursor-pointer border ${
                    isSelected
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                  } ${isBroadcasting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {cnt} Qs
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Action Button (Start / Stop / Completed) + Admin Logout */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {isBroadcasting ? (
            <button
              type="button"
              onClick={handleStopBulkPush}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-semibold transition cursor-pointer"
            >
              <Square className="w-3 h-3 fill-white shrink-0" />
              <span>Stop Broadcast</span>
            </button>
          ) : completedCount !== null ? (
            <div className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F0FDF4] text-[#15803D] text-xs font-semibold border border-[#BBF7D0]">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Sent {completedCount} Polls to {channelHandle}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleStartBulkPush}
              disabled={effectiveCount === 0}
              className="btn-primary w-full sm:w-auto py-1.5 px-3.5 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>Push {effectiveCount} Questions at Once</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleAdminLogout}
            title="Clear Telegram Admin Session"
            className="btn-ghost py-1.5 px-2.5 text-xs"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span>Admin Logout</span>
          </button>
        </div>
      </div>

      {/* Live Progress Bar during Bulk Broadcast */}
      {isBroadcasting && progress && (
        <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
          <div className="flex items-center justify-between text-[11px] text-[#0F172A] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#1D4ED8] shrink-0" />
              <span>{progress.statusText}</span>
            </span>
            <span className="font-mono font-semibold text-[#15803D] tabular-nums">
              {progress.succeeded} Sent / {progress.total} Total ({progressPercentage}%)
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
            <div
              className="h-full bg-[#1D4ED8] transition-all duration-150"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <p className="text-[11px] text-[#475569]">
            Smart Pacing Active (1 poll every 3s to respect Telegram&apos;s 20 messages/minute channel limit).
          </p>
        </div>
      )}

      {/* Error Banner */}
      {errorMessage && (
        <div
          role="alert"
          className="flex items-start justify-between gap-2 px-3 py-2 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-xs"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            className="text-[#B91C1C] hover:text-[#7F1D1D] transition cursor-pointer shrink-0"
            aria-label="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
