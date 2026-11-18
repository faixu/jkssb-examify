import { useState, useEffect, useCallback } from 'react';

export const TELEGRAM_BOT_USERNAME = 'FlashMindQuizBot';
export const AUTHORIZED_TELEGRAM_ID = '5542228305';
export const TG_ADMIN_SESSION_KEY = 'tg_admin_session';
const TG_ADMIN_EVENT = 'tg_admin_auth_state_change';

export interface TelegramAuthUser {
  id: number | string;
  first_name?: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date?: number;
  hash?: string;
}

declare global {
  interface Window {
    onTelegramAuth?: (user: TelegramAuthUser) => void;
  }
}

export function getStoredTelegramAdmin(): TelegramAuthUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(TG_ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TelegramAuthUser;
    if (parsed && String(parsed.id) === AUTHORIZED_TELEGRAM_ID) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function checkIsTelegramAdmin(): boolean {
  return getStoredTelegramAdmin() !== null;
}

export function clearTelegramAdminSession(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(TG_ADMIN_SESSION_KEY);
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(TG_ADMIN_EVENT, { detail: { isAdmin: false, user: null } }));
}

export function useTelegramAdminAuth() {
  const [adminUser, setAdminUser] = useState<TelegramAuthUser | null>(() => getStoredTelegramAdmin());
  const [isAdmin, setIsAdmin] = useState<boolean>(() => checkIsTelegramAdmin());
  const [unauthorizedMessage, setUnauthorizedMessage] = useState<string | null>(null);

  const logoutAdmin = useCallback(() => {
    sessionStorage.removeItem(TG_ADMIN_SESSION_KEY);
    setIsAdmin(false);
    setAdminUser(null);
    setUnauthorizedMessage(null);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(TG_ADMIN_EVENT, { detail: { isAdmin: false, user: null } })
      );
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Persistent session check on mount/refresh
    const savedRaw = sessionStorage.getItem(TG_ADMIN_SESSION_KEY);
    if (savedRaw) {
      try {
        const savedUser = JSON.parse(savedRaw) as TelegramAuthUser;
        if (savedUser && String(savedUser.id) === AUTHORIZED_TELEGRAM_ID) {
          setIsAdmin(true);
          setAdminUser(savedUser);
        } else {
          sessionStorage.removeItem(TG_ADMIN_SESSION_KEY);
          setIsAdmin(false);
          setAdminUser(null);
        }
      } catch {
        sessionStorage.removeItem(TG_ADMIN_SESSION_KEY);
        setIsAdmin(false);
        setAdminUser(null);
      }
    }

    // Global callback invoked by https://telegram.org/js/telegram-widget.js?22
    window.onTelegramAuth = function (user: TelegramAuthUser) {
      const AUTHORIZED_ID = '5542228305';
      if (user && String(user.id) === AUTHORIZED_ID) {
        sessionStorage.setItem('tg_admin_session', JSON.stringify(user));
        setIsAdmin(true);
        setAdminUser(user);
        setUnauthorizedMessage(null);
        window.dispatchEvent(
          new CustomEvent(TG_ADMIN_EVENT, { detail: { isAdmin: true, user } })
        );
      } else {
        setUnauthorizedMessage('Unauthorized access. Telegram broadcast permissions denied.');
        window.dispatchEvent(
          new CustomEvent(TG_ADMIN_EVENT, {
            detail: {
              isAdmin: false,
              user: null,
              error: 'Unauthorized access. Telegram broadcast permissions denied.',
            },
          })
        );
        alert('Unauthorized access. Telegram broadcast permissions denied.');
      }
    };

    const handleSyncEvent = (evt: Event) => {
      const customEvt = evt as CustomEvent<{
        isAdmin: boolean;
        user: TelegramAuthUser | null;
        error?: string;
      }>;
      if (customEvt.detail) {
        setIsAdmin(Boolean(customEvt.detail.isAdmin));
        setAdminUser(customEvt.detail.user || null);
        if (customEvt.detail.error) {
          setUnauthorizedMessage(customEvt.detail.error);
        } else {
          setUnauthorizedMessage(null);
        }
      } else {
        const verified = getStoredTelegramAdmin();
        setIsAdmin(verified !== null);
        setAdminUser(verified);
      }
    };

    window.addEventListener(TG_ADMIN_EVENT, handleSyncEvent);
    return () => {
      window.removeEventListener(TG_ADMIN_EVENT, handleSyncEvent);
    };
  }, []);

  return {
    isAdmin,
    setIsAdmin,
    adminUser,
    logoutAdmin,
    unauthorizedMessage,
    clearUnauthorizedMessage: () => setUnauthorizedMessage(null),
  };
}
