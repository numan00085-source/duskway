/* Google sign-in button (Google's own script draws it). Loaded only when the log-in or settings page needs it. */
import { GOOGLE_ID } from '../core/gid';
const L = typeof location === 'undefined' ? { search: '', hostname: '' } : location, ID = /^(localhost|127\.0\.0\.1)$/.test(L.hostname) ? new URLSearchParams(L.search).get('gid') || GOOGLE_ID : GOOGLE_ID, KX = 'mvx.gx.v1';
/* Google refuses to work inside the browsers of other apps, such as Instagram */
export const inApp = () => !!ID && /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Snapchat|Line\/|; wv\)/i.test(navigator.userAgent);
const young = () => { try { return sessionStorage.getItem('mvx.age.v1') === 'u'; } catch { return false; } };
export const can = () => !!ID && !inApp() && !young();
/* installed as an app, a pop-up may never report back, so the whole page goes to Google instead */
export const standalone = () => matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches && !document.fullscreenElement && !top?.document.fullscreenElement || !!(top as any)?.navigator?.standalone;
export function fullPage() { let b = '/play/mivoxera/'; try { b = top!.location.pathname; } catch { /* other site */ } (top || window).location.href = '/signin/?back=' + encodeURIComponent(b); }
export function returned(): string { try { const [x, t] = (localStorage.getItem(KX) || '').split('|'); localStorage.removeItem(KX); return x && Date.now() - +t < 280000 ? x : ''; } catch { return ''; } }
let lib: Promise<any> | null = null;
const load = () => lib ||= new Promise<any>((ok, bad) => { const s = document.createElement('script'), t = setTimeout(() => bad(new Error('slow')), 9000); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = () => { clearTimeout(t); const g = (window as any).google?.accounts?.id; g ? ok(g) : bad(new Error('gsi')); }; s.onerror = () => { clearTimeout(t); bad(new Error('gsi')); }; document.head.appendChild(s); }).catch(e => { lib = null; throw e; });
export async function button(el: HTMLElement, text: 'continue_with' | 'signin_with', cb: (credential: string) => void) { const g = await load(); if (!el.isConnected) return; g.initialize({ client_id: ID, ux_mode: 'popup', auto_select: false, callback: (r: { credential?: string }) => { if (r.credential) cb(r.credential); } }); g.renderButton(el, { type: 'standard', theme: 'outline', size: 'large', shape: 'pill', text, locale: 'en', width: Math.max(220, Math.min(360, el.clientWidth || 300)) }); }
