// Preview only. Windows and macOS can ask web pages to keep still, and every component here listens to that.
// To judge the motion on this computer, the preview plays it in full anyway. The published preview follows the visitor's wish. "?motion=system" (or the switch on the list page) follows the computer again.
const real = window.matchMedia.bind(window);
export const asksForCalm = real('(prefers-reduced-motion: reduce)').matches;
const asked = new URLSearchParams(location.search).get('motion');
if (asked) localStorage.setItem('motion', asked);
export const full = (asked ?? localStorage.getItem('motion') ?? (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'full' : 'system')) !== 'system';

if (full && asksForCalm) {
  const swap = (q: string) => q.replace(/\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)|\(\s*prefers-reduced-motion\s*\)/g, '(max-width: 0px)').replace(/\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/g, '(min-width: 0px)');
  window.matchMedia = (q: string) => real(swap(q));
  const seen = new WeakSet<CSSStyleSheet>();
  const visit = (rules: CSSRuleList) => { for (const r of rules) { if (r instanceof CSSMediaRule && r.media.mediaText.includes('prefers-reduced-motion')) r.media.mediaText = swap(r.media.mediaText); if ('cssRules' in r) visit(r.cssRules as CSSRuleList); } };
  const sweep = () => { for (const s of document.styleSheets) if (!seen.has(s)) try { visit(s.cssRules); seen.add(s); } catch { /* a sheet from another server, such as fonts */ } };
  new MutationObserver(sweep).observe(document.documentElement, { childList: true, subtree: true });
  sweep();
}
