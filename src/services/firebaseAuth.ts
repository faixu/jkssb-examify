import { initializeApp, getApps, getApp } from '@firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from '@firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);

const gmailProvider = new GoogleAuthProvider();
gmailProvider.setCustomParameters({
  prompt: 'select_account',
});

export function subscribeToGmailAuth(
  callback: (user: User | null, ready: boolean) => void
): () => void {
  return onAuthStateChanged(firebaseAuth, (user) => {
    callback(user, true);
  });
}

function mapFirebaseAuthError(error: unknown): string {
  const err = error as { code?: string; message?: string } | null;
  const code = err?.code || '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'The Google Sign-In popup was closed before finishing. Click "Continue with Gmail" to try again.';
    case 'auth/cancelled-popup-request':
      return 'Sign-in request was superseded. Please click "Continue with Gmail" again.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google Sign-In popup. Please allow popups for this site and try again.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for Google Sign-In in Firebase Authentication settings.';
    case 'auth/network-request-failed':
      return 'Network error while connecting to Google Sign-In. Please check your connection and retry.';
    case 'auth/operation-not-allowed':
      return 'Google Sign-In is not enabled for this Firebase project.';
    default:
      return err?.message || 'Unable to complete Gmail sign-in. Please try again.';
  }
}

export async function signInWithGmail(): Promise<User> {
  try {
    const result = await signInWithPopup(firebaseAuth, gmailProvider);
    if (!result.user) {
      throw new Error('Google Sign-In did not return a valid account.');
    }
    return result.user;
  } catch (error) {
    throw new Error(mapFirebaseAuthError(error));
  }
}

export async function signOutGmail(): Promise<void> {
  await signOut(firebaseAuth);
}
