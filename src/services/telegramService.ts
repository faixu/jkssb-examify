export interface TelegramMcqPayload {
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface TelegramBroadcastResult {
  ok: boolean;
  pollMessageId?: number;
  referralMessageId?: number;
  channelHandle: string;
  error?: string;
}

export interface BulkTelegramProgress {
  current: number;
  total: number;
  succeeded: number;
  failed: number;
  statusText: string;
  lastError?: string;
}

export interface BulkTelegramBroadcastResult {
  ok: boolean;
  total: number;
  succeeded: number;
  failed: number;
  channelHandle: string;
  aborted?: boolean;
  error?: string;
}

export interface TelegramAuthUser {
  id: number | string;
  first_name?: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date?: number;
  hash?: string;
}

export const TELEGRAM_CONFIG = {
  BOT_TOKEN: '8819905579:AAHK17PwZ7-YRwCwdZDllcmiM1N3lCQc0W0',
  BOT_USERNAME: 'FlashMindQuizBot',
  AUTHORIZED_TELEGRAM_ID: '5542228305',
  ADMIN_SESSION_KEY: 'tg_admin_session',
  WIDGET_SCRIPT_URL: 'https://telegram.org/js/telegram-widget.js?22',
  DEFAULT_CHANNEL: '@flshmnd',
  WEBSITE_URL: 'https://jkssb-mcq-quiz.ai.studio/',
  OPEN_PERIOD_SECONDS: 120,
} as const;

export const TG_ADMIN_AUTH_EVENT = 'tg-admin-auth-change';

/**
 * Verifies sessionStorage for an authenticated and authorized Telegram Admin session (ID: 5542228305).
 */
export function getVerifiedTelegramAdminSession(): TelegramAuthUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(TELEGRAM_CONFIG.ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TelegramAuthUser;
    if (parsed && String(parsed.id) === TELEGRAM_CONFIG.AUTHORIZED_TELEGRAM_ID) {
      return parsed;
    }
    sessionStorage.removeItem(TELEGRAM_CONFIG.ADMIN_SESSION_KEY);
    return null;
  } catch {
    return null;
  }
}

export function clearTelegramAdminSession(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(TELEGRAM_CONFIG.ADMIN_SESSION_KEY);
    window.dispatchEvent(new CustomEvent(TG_ADMIN_AUTH_EVENT));
  } catch {
    // ignore storage errors
  }
}

/**
 * Truncates text cleanly to a maximum character limit, appending "..." if exceeded.
 */
function sanitizeAndTruncate(text: string, maxLength: number): string {
  const cleaned = (text || '').replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxLength - 3).trimEnd()}...`;
}

/**
 * Escapes unmatched Markdown characters in explanation text so Telegram Markdown parser doesn't reject it.
 */
function sanitizeTelegramMarkdown(text: string, maxLength: number): string {
  const stripped = (text || '')
    .replace(/[*_`[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return sanitizeAndTruncate(stripped, maxLength);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Core helper that dispatches a single native Quiz Poll to Telegram with automatic
 * channel-anonymity fallback and 429 rate-limit retry handling.
 */
async function dispatchSinglePoll(
  mcq: TelegramMcqPayload,
  targetChannel: string,
  options?: {
    includeOpenPeriod?: boolean;
    questionPrefix?: string;
  }
): Promise<{ ok: boolean; messageId?: number; error?: string }> {
  const baseUrl = `https://api.telegram.org/bot${TELEGRAM_CONFIG.BOT_TOKEN}`;

  const rawQuestion = (mcq.question || '').trim();
  if (!rawQuestion) {
    return {
      ok: false,
      error: 'Question text cannot be empty (1–300 characters required).',
    };
  }

  const prefixedQuestion = options?.questionPrefix
    ? `${options.questionPrefix}${rawQuestion}`
    : rawQuestion;
  const sanitizedQuestion = sanitizeAndTruncate(prefixedQuestion, 300);

  if (!Array.isArray(mcq.options) || mcq.options.length < 2 || mcq.options.length > 10) {
    return {
      ok: false,
      error: 'Telegram Quiz requires between 2 and 10 answer options.',
    };
  }

  const sanitizedOptions = mcq.options.map((opt, idx) => {
    const cleanOpt = sanitizeAndTruncate(opt, 100);
    return cleanOpt || `Option ${String.fromCharCode(65 + idx)}`;
  });

  const correctOptionId =
    Number.isInteger(mcq.correctIndex) &&
    mcq.correctIndex >= 0 &&
    mcq.correctIndex < sanitizedOptions.length
      ? mcq.correctIndex
      : 0;

  const sanitizedExplanation = mcq.explanation
    ? sanitizeTelegramMarkdown(mcq.explanation, 200)
    : undefined;

  const sendPollRequest = async (isAnonymous: boolean) => {
    const pollPayload: Record<string, unknown> = {
      chat_id: targetChannel,
      question: sanitizedQuestion,
      options: JSON.stringify(sanitizedOptions),
      type: 'quiz',
      correct_option_id: correctOptionId,
      is_anonymous: isAnonymous,
    };

    if (options?.includeOpenPeriod !== false) {
      pollPayload.open_period = TELEGRAM_CONFIG.OPEN_PERIOD_SECONDS;
    }

    if (sanitizedExplanation) {
      pollPayload.explanation = sanitizedExplanation;
      pollPayload.explanation_parse_mode = 'Markdown';
    }

    const response = await fetch(`${baseUrl}/sendPoll`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pollPayload),
    });

    return response.json();
  };

  // Attempt with is_anonymous: false first; fallback to true if channel requires anonymous polls
  let pollData = await sendPollRequest(false);

  if (
    !pollData?.ok &&
    typeof pollData?.description === 'string' &&
    pollData.description.toLowerCase().includes('anonymous')
  ) {
    pollData = await sendPollRequest(true);
  }

  // Handle Telegram 429 Too Many Requests rate-limit automatically
  if (!pollData?.ok && pollData?.error_code === 429) {
    const retryAfterSec = Number(pollData?.parameters?.retry_after) || 5;
    await sleep((retryAfterSec + 1) * 1000);
    pollData = await sendPollRequest(true);
  }

  if (!pollData?.ok) {
    return {
      ok: false,
      error: `Telegram API Error: ${pollData?.description || 'Failed to publish quiz poll.'}`,
    };
  }

  return {
    ok: true,
    messageId: pollData.result?.message_id,
  };
}

/**
 * Publishes a single MCQ to the official @flshmnd Telegram channel as a native Quiz Poll,
 * followed by a reply message containing a referral link back to jkssb-mcq-quiz.ai.studio.
 */
export async function publishMcqToTelegram(
  mcq: TelegramMcqPayload,
  channelHandle: string = TELEGRAM_CONFIG.DEFAULT_CHANNEL
): Promise<TelegramBroadcastResult> {
  const targetChannel = (channelHandle || TELEGRAM_CONFIG.DEFAULT_CHANNEL).trim();
  const baseUrl = `https://api.telegram.org/bot${TELEGRAM_CONFIG.BOT_TOKEN}`;

  try {
    const pollResult = await dispatchSinglePoll(mcq, targetChannel, {
      includeOpenPeriod: true,
    });

    if (!pollResult.ok) {
      return {
        ok: false,
        channelHandle: targetChannel,
        error: pollResult.error,
      };
    }

    const pollMessageId = pollResult.messageId;

    const referralText =
      `📖 *Attempt full mock tests & daily GK practice at:*\n` +
      `[jkssb-mcq-quiz.ai.studio](${TELEGRAM_CONFIG.WEBSITE_URL})\n\n` +
      `🔔 *Join ${targetChannel} for daily drills!*`;

    let referralMessageId: number | undefined;
    if (pollMessageId) {
      try {
        const msgResponse = await fetch(`${baseUrl}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: targetChannel,
            text: referralText,
            parse_mode: 'Markdown',
            disable_web_page_preview: false,
            reply_to_message_id: pollMessageId,
          }),
        });
        const msgData = await msgResponse.json();
        if (msgData?.ok) {
          referralMessageId = msgData.result?.message_id;
        }
      } catch {
        // Poll succeeded even if referral reply encounters a transient network hiccup
      }
    }

    return {
      ok: true,
      pollMessageId,
      referralMessageId,
      channelHandle: targetChannel,
    };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Network error while contacting Telegram Bot API.';
    return {
      ok: false,
      channelHandle: targetChannel,
      error: message,
    };
  }
}

/**
 * Publishes a batch of MCQs (e.g., 20, 25, or 50 questions at once) to @flshmnd
 * with automatic Telegram rate-limit pacing (20 msgs/min channel limit protection),
 * live progress updates, and a closing referral summary message.
 */
export async function publishBulkMcqsToTelegram(
  mcqs: TelegramMcqPayload[],
  options?: {
    channelHandle?: string;
    batchTitle?: string;
    delayMs?: number;
    onProgress?: (progress: BulkTelegramProgress) => void;
    signal?: AbortSignal;
  }
): Promise<BulkTelegramBroadcastResult> {
  const targetChannel = (options?.channelHandle || TELEGRAM_CONFIG.DEFAULT_CHANNEL).trim();
  const baseUrl = `https://api.telegram.org/bot${TELEGRAM_CONFIG.BOT_TOKEN}`;
  // Telegram allows ~20 messages per minute to a channel; 3,100ms spacing prevents 429 flood locks
  const delayMs = options?.delayMs ?? 3100;
  const total = mcqs.length;

  if (total === 0) {
    return {
      ok: false,
      total: 0,
      succeeded: 0,
      failed: 0,
      channelHandle: targetChannel,
      error: 'No questions selected to broadcast.',
    };
  }

  let succeeded = 0;
  let failed = 0;
  let lastPollMessageId: number | undefined;
  let lastError: string | undefined;

  for (let i = 0; i < total; i++) {
    if (options?.signal?.aborted) {
      return {
        ok: succeeded > 0,
        total,
        succeeded,
        failed,
        channelHandle: targetChannel,
        aborted: true,
        error: 'Bulk broadcast stopped by user.',
      };
    }

    const currentNumber = i + 1;
    options?.onProgress?.({
      current: currentNumber,
      total,
      succeeded,
      failed,
      statusText: `Broadcasting Q${currentNumber} of ${total} to ${targetChannel}...`,
      lastError,
    });

    try {
      // For bulk 20+ question sets, omit the 120s auto-close timer so channel subscribers
      // can solve all 20 polls at their own pace throughout the day.
      const res = await dispatchSinglePoll(mcqs[i], targetChannel, {
        includeOpenPeriod: false,
        questionPrefix: `[Q${currentNumber}/${total}] `,
      });

      if (res.ok) {
        succeeded++;
        if (res.messageId) {
          lastPollMessageId = res.messageId;
        }
      } else {
        failed++;
        lastError = res.error;
        // If the very first question fails due to auth/admin/chat_not_found, abort early so user sees the error immediately
        if (i === 0 && failed === 1) {
          return {
            ok: false,
            total,
            succeeded: 0,
            failed: 1,
            channelHandle: targetChannel,
            error: res.error,
          };
        }
      }
    } catch (err) {
      failed++;
      lastError = err instanceof Error ? err.message : 'Network error during bulk broadcast.';
      if (i === 0 && failed === 1) {
        return {
          ok: false,
          total,
          succeeded: 0,
          failed: 1,
          channelHandle: targetChannel,
          error: lastError,
        };
      }
    }

    // Pace requests between questions (skip wait after the last question)
    if (i < total - 1 && !options?.signal?.aborted) {
      await sleep(delayMs);
    }
  }

  // Send a single closing referral card after the batch finishes
  if (succeeded > 0 && !options?.signal?.aborted) {
    const titleLine = options?.batchTitle
      ? `🎯 *${options.batchTitle} (${succeeded} MCQs) Complete!*\n\n`
      : `🎯 *${succeeded}-Question Daily JKSSB & J&K Quiz Drill Complete!*\n\n`;

    const summaryReferralText =
      titleLine +
      `📖 *Attempt full 120-Q CBT mock tests, check your -0.25 negative marking rank & practice 7,750+ MCQs at:*\n` +
      `[jkssb-mcq-quiz.ai.studio](${TELEGRAM_CONFIG.WEBSITE_URL})\n\n` +
      `🔔 *Stay tuned to ${targetChannel} for daily drills!*`;

    try {
      await fetch(`${baseUrl}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: targetChannel,
          text: summaryReferralText,
          parse_mode: 'Markdown',
          disable_web_page_preview: false,
          ...(lastPollMessageId ? { reply_to_message_id: lastPollMessageId } : {}),
        }),
      });
    } catch {
      // Ignore transient error on final summary message
    }
  }

  options?.onProgress?.({
    current: total,
    total,
    succeeded,
    failed,
    statusText: `Completed! Sent ${succeeded}/${total} polls to ${targetChannel}.`,
    lastError,
  });

  return {
    ok: succeeded > 0,
    total,
    succeeded,
    failed,
    channelHandle: targetChannel,
    error: succeeded === 0 ? lastError : undefined,
  };
}
