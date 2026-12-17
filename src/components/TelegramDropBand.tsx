import React, { useState } from 'react';
import { Check, Send } from 'lucide-react';

interface PollOption {
  id: string;
  label: string;
  baseVotes: number;
}

const NIGHTLY_POLL_OPTIONS: PollOption[] = [
  { id: 'a', label: 'A. Section 13 of J&K Reorganisation Act', baseVotes: 64 },
  { id: 'b', label: 'B. Section 57 (Legislative Council)', baseVotes: 118 },
  { id: 'c', label: 'C. Section 32 (High Court of J&K)', baseVotes: 19 },
  { id: 'd', label: 'D. Fifth Schedule (Central Laws)', baseVotes: 15 },
];

export const TelegramDropBand: React.FC = () => {
  const [selectedVote, setSelectedVote] = useState<string | null>(null);

  const totalVotes =
    NIGHTLY_POLL_OPTIONS.reduce((sum, opt) => sum + opt.baseVotes, 0) +
    (selectedVote ? 1 : 0);

  return (
    <section
      id="telegram-drop"
      className="bg-[#F9FAFB] border-y border-[#E2E8F0] py-12"
    >
      <div className="container-layout">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Nightly Drop Explanation & Links */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#334155] border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#059669]" aria-hidden="true" />
              <span>DAILY POLL SCHEDULE • 10:30 PM IST</span>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight m-0">
                Nightly Telegram Quiz Drop via{' '}
                <span className="font-mono">@FlashMindQuizBot</span>
              </h2>
              <p className="text-sm text-[#334155] leading-relaxed m-0">
                Every night at <span className="font-mono font-semibold text-[#0F172A]">10:30 PM</span>,{' '}
                <span className="font-mono font-semibold text-[#0F172A]">@FlashMindQuizBot</span> broadcasts high-yield JKSSB FAA, Accounts Assistant, Reasoning, and Current Affairs polls straight to the{' '}
                <span className="font-mono font-semibold text-[#0F172A]">@flshmnd</span> community channel with instant answer explanations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://t.me/flshmnd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold no-underline transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Join @flshmnd Channel</span>
              </a>

              <a
                href="https://t.me/FlashMindQuizBot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFFFFF] hover:bg-[#F9FAFB] text-[#0F172A] text-xs font-semibold border border-[#E2E8F0] hover:border-[#CBD5E1] no-underline transition-colors font-mono"
              >
                <span>Open @FlashMindQuizBot →</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Telegram Poll Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden max-w-lg lg:ml-auto">
              <div className="bg-[#F9FAFB] px-4 py-2.5 border-b border-[#E2E8F0] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-[#0F172A]">@flshmnd</span>
                  <span className="text-[#64748B]">• Daily Quiz Poll</span>
                </div>
                <span className="font-mono text-[11px] text-[#059669] font-semibold">
                  10:30 PM IST
                </span>
              </div>

              <div className="p-4 sm:p-5 space-y-3">
                <p className="text-sm font-semibold text-[#0F172A] leading-snug m-0">
                  Which Section of the J&amp;K Reorganisation Act, 2019 formally abolished the Legislative Council of Jammu &amp; Kashmir?
                </p>

                <div className="space-y-2">
                  {NIGHTLY_POLL_OPTIONS.map((opt) => {
                    const votes = opt.baseVotes + (selectedVote === opt.id ? 1 : 0);
                    const pct = Math.round((votes / totalVotes) * 100);
                    const isCorrect = opt.id === 'b';
                    const isPicked = selectedVote === opt.id;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedVote(opt.id)}
                        className={`relative w-full text-left px-3 py-2.5 rounded-lg border text-xs overflow-hidden cursor-pointer transition-colors ${
                          selectedVote
                            ? isCorrect
                              ? 'border-[#059669] bg-[#ECFDF5]'
                              : isPicked
                              ? 'border-[#E11D48] bg-[#FFF1F2]'
                              : 'border-[#E2E8F0] bg-[#FFFFFF]'
                            : 'border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F9FAFB] hover:border-[#CBD5E1]'
                        }`}
                      >
                        {selectedVote && (
                          <span
                            className={`absolute inset-y-0 left-0 transition-all duration-300 ${
                              isCorrect ? 'bg-[#059669]/15' : 'bg-[#E2E8F0]/60'
                            }`}
                            style={{ width: `${pct}%` }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10 flex items-center justify-between gap-2">
                          <span className="font-medium text-[#0F172A] flex items-center gap-1.5">
                            {selectedVote && isCorrect && (
                              <Check className="w-3.5 h-3.5 text-[#059669] shrink-0" aria-hidden="true" />
                            )}
                            {opt.label}
                          </span>
                          {selectedVote && (
                            <span className="font-mono text-[11px] font-semibold text-[#334155] tabular-nums shrink-0">
                              {pct}%
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#64748B] font-mono tabular-nums">
                  <span>{totalVotes} votes • Anonymous Poll</span>
                  <span>{selectedVote ? 'Tap another option to test' : 'Tap an option to vote'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
