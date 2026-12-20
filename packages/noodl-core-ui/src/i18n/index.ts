/**
 * UI locale for the editor chrome.
 *
 * The default inside this module is English, and it stays English until
 * `initUiLocale()` runs. Unit tests render components without calling that,
 * so they keep asserting the English source. The Electron renderer calls
 * `initUiLocale()` once at startup, which selects Japanese unless the person
 * has chosen English or `NOODL_UI_LOCALE` says otherwise.
 */

import { ja } from './ja';

export type UiLocale = 'en' | 'ja';

const STORAGE_KEY = 'noodl.uiLocale';

let locale: UiLocale = 'en';

export function getUiLocale(): UiLocale {
  return locale;
}

export function t(source: string, vars?: Record<string, string | number>): string {
  let text = locale === 'ja' ? (ja[source] ?? source) : source;
  if (vars) {
    for (const [key, value] of Object.entries(vars)) {
      text = text.split(`{${key}}`).join(String(value));
    }
  }
  return text;
}

/** Like `t`, but a JSX string that wrapped across lines still matches its key. */
export function tLoose(source: string): string {
  const exact = t(source);
  if (exact !== source) return exact;
  const normalized = source.replace(/\s+/g, ' ').trim();
  if (normalized === source) return source;
  const hit = t(normalized);
  return hit !== normalized ? hit : source;
}

function readStored(): UiLocale | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value === 'ja' || value === 'en') return value;
  } catch {
    /* storage can be unavailable in a bare renderer */
  }
  return null;
}

function readEnv(): UiLocale | null {
  try {
    const value = typeof process !== 'undefined' ? process.env.NOODL_UI_LOCALE : undefined;
    if (value === 'ja' || value === 'en') return value;
  } catch {
    /* process may be absent */
  }
  return null;
}

function applyDocumentLang(next: UiLocale) {
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = next;
  }
}

/** Startup choice: saved override, then env, then Japanese. */
export function initUiLocale(): UiLocale {
  locale = readStored() ?? readEnv() ?? 'ja';
  applyDocumentLang(locale);
  return locale;
}

export function setUiLocale(next: UiLocale): void {
  locale = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* ignore */
  }
  applyDocumentLang(next);
}
