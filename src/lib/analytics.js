/* Google Analytics 4, loaded only after the visitor accepts. */
import { GA_ID } from './config.js';

const KEY = 'portfolio-consent-ga'; // 'granted' | 'denied' | absent = null
const SRC = 'https://www.googletagmanager.com/gtag/js';

const listeners = new Set();
let loaded = false;

const read = () => {
  try { return localStorage.getItem(KEY); } catch (e) { return null; }
};
const write = v => {
  try { localStorage.setItem(KEY, v); } catch (e) { /* ignore */ }
};

export const analyticsConfigured = /^G-[A-Z0-9]{4,}$/.test(GA_ID);

export const getConsent = () => {
  const v = read();
  return v === 'granted' || v === 'denied' ? v : null;
};

export const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };
const notify = () => listeners.forEach(fn => fn());

const cleanUrl = (pathname = '/') =>
  location.origin + location.pathname + '#' + (pathname.startsWith('/') ? pathname : '/' + pathname);

function load() {
  if (loaded || !analyticsConfigured) return;
  loaded = true;
  window['ga-disable-' + GA_ID] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    send_page_view: false,
  });
  const s = document.createElement('script');
  s.async = true;
  s.src = SRC + '?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);
}

function clearCookies() {
  const host = location.hostname;
  const parts = host.split('.');
  const domains = new Set([host, '.' + host, '']);
  for (let i = 0; i <= parts.length - 2; i += 1) {
    const d = parts.slice(i).join('.');
    domains.add(d);
    domains.add('.' + d);
  }
  document.cookie.split(';').forEach(c => {
    const name = c.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat') {
      domains.forEach(d => {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    }
  });
}

// Current route from the hash, e.g. '#/projects/tasker' -> '/projects/tasker'.
const currentPath = () => location.hash.replace(/^#/, '') || '/';

export function accept() {
  write('granted');
  if (!analyticsConfigured) {
    notify();
    return;
  }
  if (loaded && window.gtag) {
    window['ga-disable-' + GA_ID] = false;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
  } else load();
  notify();
  // The route effect in App.jsx already ran before consent, so count the page the visitor is on now.
  trackPageView(currentPath());
}

export function decline() {
  write('denied');
  window['ga-disable-' + GA_ID] = true;
  if (loaded && window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
  clearCookies();
  notify();
}

export function initAnalytics() {
  if (getConsent() === 'granted') load();
}

export function trackPageView(pathname) {
  if (!analyticsConfigured || getConsent() !== 'granted' || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: pathname,
    page_title: document.title,
    page_location: cleanUrl(pathname),
  });
}

export function trackEvent(name, params = {}) {
  if (!analyticsConfigured || getConsent() !== 'granted' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}