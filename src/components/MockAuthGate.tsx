import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { signInWithGmail } from '../services/firebaseAuth';

interface MockAuthGateProps {
  onBackToPractice?: () => void;
}

export const MockAuthGate: React.FC<MockAuthGateProps> = ({ onBackToPractice }) => {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGmailLogin = async () => {
    setErrorMsg(null);
    setIsSigningIn(true);
    try {
      await signInWithGmail();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in with Gmail.';
      setErrorMsg(msg);
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-4 sm:py-8">
      <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl overflow-hidden">
        {/* Minimal Terminal Header */}
        <div className="px-5 py-3 bg-[#F9FAFB] border-b border-[#E2E8F0] flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#0F172A]">
            <span className="w-2 h-2 rounded-full bg-[#059669]" aria-hidden="true" />
            <span>GMAIL ACCESS REQUIRED</span>
          </div>
          <span className="font-mono text-[11px] text-[#64748B]">
            JKSSB CBT SIMULATOR
          </span>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#0F172A]" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight m-0">
                Sign in with Gmail to Access Mock Tests
              </h2>
              <p className="text-sm text-[#334155] leading-relaxed m-0">
                Sign in once with your Google / Gmail account to unlock all full-length 120-question
                JKSSB CBT mocks, Notification 13/2025 papers, and −0.25 negative marking scorecards.
              </p>
            </div>
          </div>

          {/* Feature Checklist */}
          <div className="bg-[#F9FAFB] border border-[#E2E8F0] rounded-lg p-4 space-y-2.5">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-[#0F172A]">Full CBT Series &amp; Notif. 13/2025:</strong>{' '}
                FAA Series A, Annexures A–H (AHTO, Stock Assistant, Forester, JSA) &amp; section-wise mocks.
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-[#0F172A]">Official +1.00 / −0.25 Analytics:</strong>{' '}
                Live countdown timer, question palette, and subject-wise accuracy breakdown.
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-[#0F172A]">100% Free &amp; Passwordless:</strong>{' '}
                Instant 1-click Google verification; stays signed in across sessions.
              </span>
            </div>
          </div>

          {/* Inline Error Alert */}
          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#DC2626]" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleGmailLogin}
              disabled={isSigningIn}
              className="inline-flex items-center justify-center gap-3 px-5 py-3 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold border border-[#0F172A] cursor-pointer transition-colors"
            >
              {isSigningIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Connecting to Gmail...</span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5"
                      aria-hidden="true"
                    >
                      <path
                        fill="#EA4335"
                        d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.25 2.69 1.25 6.61l3.67 2.84C5.79 6.86 8.65 5 12 5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.71 2.88c2.17-2 3.71-4.94 3.71-8.7z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M4.92 14.55A7.07 7.07 0 0 1 4.55 12c0-.88.15-1.74.37-2.55L1.25 6.61A11.97 11.97 0 0 0 0 12c0 1.92.46 3.74 1.25 5.39l3.67-2.84z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.08.72-2.45 1.16-4.22 1.16-3.35 0-6.21-1.86-7.08-4.82l-3.67 2.84C3.25 21.31 7.31 24 12 24z"
                      />
                    </svg>
                  </span>
                  <span>Continue with Gmail</span>
                </>
              )}
            </button>

            {onBackToPractice && (
              <button
                type="button"
                onClick={onBackToPractice}
                className="btn-ghost text-xs py-2.5 px-4"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Free Practice MCQs</span>
              </button>
            )}
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex items-center gap-2 text-[11px] text-[#64748B]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#059669] shrink-0" aria-hidden="true" />
            <span>
              Secured by Google OAuth via Firebase Authentication. We only read your basic name and
              Gmail address to verify mock test access.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
