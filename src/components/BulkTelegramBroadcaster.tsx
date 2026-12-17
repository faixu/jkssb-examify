import React, { useState, useRef, useEffect, useMemo } from 'react';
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
  onClose?: () => void;
}

export const BulkTelegramBroadcaster: React.FC<BulkTelegramBroadcasterProps> = ({
  mcqs,
  batchTitle = 'Flashmind Pro JKSSB Mock Test Drill',
  channelHandle = TELEGRAM_CONFIG.DEFAULT_CHANNEL,
  defaultCount = 20,
  className = '',
  onClose,
}) => {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return getVerifiedTelegramAdminSession() !== null;
  });
  const [adminIdInput, setAdminIdInput] = useState<string>('');
  const [accessDeniedMessage, setAccessDeniedMessage] = useState<string | null>(null);
  const [selectedCount, setSelectedCount] = useState<number>(() =>
    mcqs.length > 0 ? Math.min(defaultCount, mcqs.length) : defaultCount
  );
  const [startFromIndex, setStartFromIndex] = useState<number>(0);
  const [isBroadcasting, setIsBroadcasting] = useState<boolean>(false);
  const [progress, setProgress] = useState<BulkTelegramProgress | null>(null);
  const [completedCount, setCompletedCount] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const widgetContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setStartFromIndex(0);
    if (mcqs.length > 0) {
      setSelectedCount((prev) => (prev > mcqs.length ? mcqs.length : prev || Math.min(defaultCount, mcqs.length)));
    }
    setCompletedCount(null);
    setErrorMessage(null);
  }, [mcqs.length, batchTitle, defaultCount]);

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

  const remainingFromOffset = Math.max(0, mcqs.length - startFromIndex);
  const effectiveCount = Math.min(selectedCount, remainingFromOffset);

  const countPresets = useMemo(() => {
    const base = [10, 20, 25, 30, 50].filter((n) => n < remainingFromOffset);
    if (remainingFromOffset > 0) {
      base.push(remainingFromOffset);
    }
    return Array.from(new Set(base));
  }, [remainingFromOffset]);

  const startOffsetOptions = useMemo(() => {
    const opts: number[] = [];
    for (let idx = 0; idx < mcqs.length; idx += 20) {
      opts.push(idx);
    }
    return opts;
  }, [mcqs.length]);

  const handleStartBulkPush = async () => {
    if (!isAdmin || isBroadcasting || effectiveCount === 0) return;

    const batchToPush = mcqs.slice(startFromIndex, startFromIndex + effectiveCount);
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

    const rangeLabel =
      startFromIndex > 0 || batchToPush.length < mcqs.length
        ? `${batchTitle} (Q${startFromIndex + 1}–Q${startFromIndex + batchToPush.length})`
        : batchTitle;

    const result = await publishBulkMcqsToTelegram(batchToPush, {
      channelHandle,
      batchTitle: rangeLabel,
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
        className={`rounded-xl bg-[#F9FAFB] border border-[#E2E8F0] p-3.5 sm:p-4 text-[#0F172A] flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${className}`}
      >
        <div className="flex items-center gap-2 text-xs text-[#334155]">
          <ShieldCheck className="w-4 h-4 text-[#0F172A] shrink-0" aria-hidden="true" />
          <span>
            <strong className="text-[#0F172A]">
              Bulk Telegram Broadcaster ({channelHandle}):
            </strong>{' '}
            Sign in with authorized admin account to push {mcqs.length} mock MCQs.
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 shrink-0">
          <div ref={widgetContainerRef} className="flex items-center justify-end" />

          <form onSubmit={handleManualIdSubmit} className="flex items-center gap-1.5">
            <div className="relative flex items-center">
              <KeyRound className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 pointer-events-none" />
              <input
                type="password"
                value={adminIdInput}
                onChange={(e) => setAdminIdInput(e.target.value)}
                placeholder="Enter Admin Telegram ID"
                aria-label="Enter Admin Telegram ID"
                className="pl-8 pr-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#0F172A] text-xs text-[#0F172A] placeholder:text-[#64748B] outline-none w-44 font-mono"
              />
            </div>
            <button
              type="submit"
              className="btn-primary py-1.5 px-3 text-xs whitespace-nowrap"
            >
              Admin Sign In
            </button>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Telegram broadcaster"
                className="p-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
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
      className={`rounded-xl bg-[#F9FAFB] border border-[#E2E8F0] p-3.5 sm:p-4 text-[#0F172A] space-y-3 ${className}`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Left Label, Start Offset & Batch Size Selector */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
            <Layers className="w-3.5 h-3.5 text-[#059669] shrink-0" aria-hidden="true" />
            <span>Bulk Push ({channelHandle}):</span>
          </div>

          {startOffsetOptions.length > 1 && (
            <label className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#334155]">
              <span>From:</span>
              <select
                value={startFromIndex}
                disabled={isBroadcasting}
                onChange={(e) => setStartFromIndex(Number(e.target.value))}
                className="px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] font-mono text-[#0F172A] outline-none"
              >
                {startOffsetOptions.map((offset) => (
                  <option key={offset} value={offset}>
                    Q{offset + 1}
                  </option>
                ))}
              </select>
            </label>
          )}

          <div className="flex items-center gap-1 flex-wrap">
            {countPresets.map((cnt) => {
              const isAll = cnt === remainingFromOffset;
              const isSelected = effectiveCount === cnt;
              return (
                <button
                  key={cnt}
                  type="button"
                  disabled={isBroadcasting}
                  onClick={() => setSelectedCount(cnt)}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold font-mono tabular-nums transition cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-[#FFFFFF] text-[#334155] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                  } ${isBroadcasting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isAll && cnt > 50 ? `All (${cnt} Qs)` : `${cnt} Qs`}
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
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-semibold border-0 transition cursor-pointer"
            >
              <Square className="w-3 h-3 fill-white shrink-0" />
              <span>Stop Broadcast</span>
            </button>
          ) : completedCount !== null ? (
            <div className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#ECFDF5] text-[#059669] text-xs font-semibold border border-[#A7F3D0]">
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
              <span>
                Push {effectiveCount} Qs (Q{startFromIndex + 1}–Q{startFromIndex + effectiveCount})
              </span>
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

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Telegram broadcaster"
              className="p-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#64748B] hover:text-[#0F172A] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Live Progress Bar during Bulk Broadcast */}
      {isBroadcasting && progress && (
        <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
          <div className="flex items-center justify-between text-[11px] text-[#0F172A] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0F172A] shrink-0" />
              <span>{progress.statusText}</span>
            </span>
            <span className="font-mono font-semibold text-[#059669] tabular-nums">
              {progress.succeeded} Sent / {progress.total} Total ({progressPercentage}%)
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
            <div
              className="h-full bg-[#059669] transition-all duration-150"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <p className="text-[11px] text-[#64748B] m-0">
            Smart Pacing Active (1 poll every 3.1s to respect Telegram&apos;s 20 messages/minute channel limit).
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
