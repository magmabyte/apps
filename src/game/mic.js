// Optional: say the word aloud (browser SpeechRecognition). Off by default; the keyboard always works too, and any failure
// (no permission, no network, no microphone) just hides it for the rest of the session.
import { text, C } from '../core/gfx.js';
const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition); let rec = null, heard = '';
export const mic = {
  ok: !!SR, err: null,
  listen(cb) { mic.stop(); if (!SR || mic.err) return false; try { const r = rec = new SR(); r.lang = 'es-MX'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = true; r.onresult = e => { if (rec !== r) return; const h = []; for (const q of e.results) for (const a of q) h.push(a.transcript); heard = e.results[e.results.length - 1]?.[0]?.transcript?.trim() || ''; cb(h); }; r.onerror = e => { if (e.error !== 'no-speech' && e.error !== 'aborted') { mic.err = e.error; if (rec === r) rec = null; } }; r.onend = () => { if (rec === r && !mic.err) try { r.start(); } catch { rec = null; } }; r.start(); return true; } catch { rec = null; return false; } },
  // → an object whose .ok turns true when match(transcript) does; null when there is no microphone
  want(match) { const q = { ok: false }; return mic.listen(h => { if (h.some(match)) q.ok = true; }) ? q : null; },
  draw(x, y) { if (!rec) return; text(heard ? `● «${heard.slice(-22)}»` : '● ¡Dilo! (say it)', x, y, { font: 'tiny', col: C.red }); },
  stop() { heard = ''; if (rec) { const r = rec; rec = null; try { r.abort(); } catch { } } },
};
