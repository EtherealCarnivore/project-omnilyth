/*
 * usePageAnalytics.js — cookieless page analytics.
 *
 * Sends one 'view' beacon when a route is entered and one 'leave' beacon with
 * the time the page was actually visible (tab hidden time is excluded) when
 * the route changes or the tab is hidden. Payload: route path, dwell ms,
 * game, viewport class. The first view of a visit also carries the referring
 * site's domain when the visitor came from another site (hostname only, never
 * the URL, path or query), and the link's campaign tag when the address had
 * one (`?ref=<tag>`, e.g. the YouTube video id in a video description; the
 * tag is then removed from the address bar). No cookies, no storage, no user
 * or session id; the Worker (workers/poe-ninja-proxy.js handleBeacon) adds
 * only the country.
 *
 * Off in dev unless VITE_ANALYTICS_DEV=1. Off when the browser sends Global
 * Privacy Control or Do Not Track, or when the visitor opted out on the
 * privacy page (localStorage OPT_OUT_KEY, checked on every send). Opening
 * /privacy?exclude=1 (the creator portal's "Don't count my visits" link) opts
 * this browser out before anything is sent, then drops the parameter.
 */
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { beaconUrl } from '../utils/proxyUrl';

export const OPT_OUT_KEY = 'omnilyth_analytics_optout_v1';

export const browserBlocksAnalytics =
  typeof navigator !== 'undefined' &&
  (!!navigator.globalPrivacyControl || navigator.doNotTrack === '1');

const ENABLED =
  typeof navigator !== 'undefined' &&
  (!import.meta.env.DEV || import.meta.env.VITE_ANALYTICS_DEV === '1') &&
  !browserBlocksAnalytics;

export function isOptedOut() {
  try {
    return localStorage.getItem(OPT_OUT_KEY) === '1';
  } catch {
    return false;
  }
}

export function setOptedOut(value) {
  try {
    if (value) localStorage.setItem(OPT_OUT_KEY, '1');
    else localStorage.removeItem(OPT_OUT_KEY);
  } catch {
    // Storage blocked: nothing persists, and nothing else to do.
  }
}

/** True when this page load opted the browser out through /privacy?exclude=1. */
export const excludedByLink = (() => {
  // Pages serves /privacy as /privacy/ (trailing-slash redirect) before main.jsx trims it.
  if (typeof window === 'undefined' || window.location.pathname.replace(/\/+$/, '') !== '/privacy') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('exclude') !== '1') return false;
  setOptedOut(true);
  params.delete('exclude');
  const qs = params.toString();
  window.history.replaceState(window.history.state, '', `/privacy${qs ? `?${qs}` : ''}${window.location.hash}`);
  return true;
})();

// Dwell segments shorter than this are bounces between tabs, not reading.
const MIN_LEAVE_MS = 1000;

function viewportClass() {
  const w = window.innerWidth;
  if (w < 640) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

function send(payload) {
  if (isOptedOut()) return;
  try {
    const body = new Blob([JSON.stringify(payload)], { type: 'text/plain' });
    if (navigator.sendBeacon) navigator.sendBeacon(beaconUrl(), body);
    else fetch(beaconUrl(), { method: 'POST', body, keepalive: true, mode: 'cors' }).catch(() => {});
  } catch {
    // Analytics must never break the page.
  }
}

// The active game, kept for trackClick (which runs outside the hook).
let currentGame = 'poe1';

// document.referrer stays the same across in-app navigation, so it is sent
// with the first view of the page load only.
let referrerSent = false;

function referrerDomain() {
  try {
    if (!document.referrer) return '';
    const host = new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, '');
    return host === window.location.hostname.replace(/^www\./, '') ? '' : host;
  } catch {
    return '';
  }
}

// Campaign tag from a shared link: omnilyth.app/...?ref=<tag>. Letters,
// digits, '-' and '_' only (YouTube video ids fit), 40 characters max.
const REF_RE = /^[A-Za-z0-9_-]{1,40}$/;

/** Read ?ref= from the address, then drop it so a copied link doesn't carry it on. */
function takeRefTag() {
  try {
    const url = new URL(window.location.href);
    const ref = url.searchParams.get('ref');
    if (ref === null) return '';
    url.searchParams.delete('ref');
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
    return REF_RE.test(ref) ? ref : '';
  } catch {
    return '';
  }
}

/**
 * Record that a promo or outbound link was followed. `target` names the link
 * ('yt-channel', 'yt-subscribe', 'yt-video', 'mob-guide', 'mob-profile',
 * 'featured-build'); `source` names where it sat ('sidebar', 'dashboard',
 * 'build-page'); `build` is the featured build's slug when the link belongs
 * to one. Lowercase slugs, 32 characters max (build slugs 64). Same rules as
 * page views: nothing is sent when opted out, under GPC/DNT, or in dev.
 */
export function trackClick(target, source, build) {
  if (!ENABLED) return;
  const click = { p: window.location.pathname, ms: 0, g: currentGame, v: viewportClass(), e: 'click', t: target, s: source };
  if (build) click.b = build;
  send(click);
}

export default function usePageAnalytics(game) {
  const { pathname } = useLocation();
  const state = useRef({ path: null, visibleSince: null, accumulated: 0 });
  const gameRef = useRef(game);
  gameRef.current = game;
  currentGame = game;

  const flush = () => {
    const s = state.current;
    if (!s.path) return;
    const ms = s.accumulated + (s.visibleSince ? Date.now() - s.visibleSince : 0);
    s.accumulated = 0;
    s.visibleSince = document.visibilityState === 'visible' ? Date.now() : null;
    if (ms >= MIN_LEAVE_MS) send({ p: s.path, ms, g: gameRef.current, v: viewportClass(), e: 'leave' });
  };

  // Route change: close out the previous page, open the new one.
  useEffect(() => {
    if (!ENABLED) return;
    flush();
    const s = state.current;
    s.path = pathname;
    s.accumulated = 0;
    s.visibleSince = document.visibilityState === 'visible' ? Date.now() : null;
    const view = { p: pathname, ms: 0, g: gameRef.current, v: viewportClass(), e: 'view' };
    if (!referrerSent) {
      referrerSent = true;
      // Marks this as the landing view: 'direct' when no other site sent them.
      view.r = referrerDomain() || 'direct';
      const ref = takeRefTag();
      if (ref) view.c = ref;
    }
    send(view);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Tab hide/show: report visible time on hide (the page may never come back),
  // restart the clock on show.
  useEffect(() => {
    if (!ENABLED) return undefined;
    const onVisibility = () => {
      const s = state.current;
      if (document.visibilityState === 'hidden') {
        flush();
        s.visibleSince = null;
      } else if (!s.visibleSince) {
        s.visibleSince = Date.now();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
