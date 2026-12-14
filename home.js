'use strict';
(() => {
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
  const API = 'https://q9shwqstfk.apps.bot-hosting.cloud/api/';
  const still = () => document.documentElement.classList.contains('still');

  // Reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px', threshold: .08 }) : null;
  const watch = el => io ? io.observe(el) : el.classList.add('in');

  // Map gallery: native scroll-snap, the buttons just step one view
  const strip = q('#strip');
  if (strip) {
    const step = dir => { const f = strip.querySelector('figure'); if (!f) return; strip.scrollBy({ left: dir * (f.offsetWidth + 18), behavior: still() ? 'auto' : 'smooth' }); };
    q('.gal-nav .prev').onclick = () => step(-1); q('.gal-nav .next').onclick = () => step(1);
    strip.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); } });
  }

  for (const el of qa('#home .rv')) watch(el);

  // Live numbers
  function count(el, to) {
    if (!el) return;
    const from = 0, t0 = performance.now(), dur = still() ? 0 : 1400;
    const step = t => { const k = dur ? Math.min(1, (t - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(from + (to - from) * e).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  async function live() {
    try {
      const r = await fetch(API + 'public/stats', { cache: 'no-store', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(9000) });
      if (!r.ok) throw Error(); const d = await r.json();
      const pill = q('#live'); pill.classList.toggle('on', !!d.online);
      q('#liveText').textContent = d.online ? 'Servers online' : 'Servers offline';
      q('#liveCount').textContent = (d.players | 0).toLocaleString('en-US') + ' playing';
      count(q('#stOnline'), d.players | 0); count(q('#stPeak'), d.peakToday | 0); count(q('#stMatches'), d.matchesToday | 0);
    } catch {
      q('#liveText').textContent = 'Live status unavailable'; q('#liveCount').textContent = '';
    }
  }
  // Count the pass tiers once the band scrolls into view
  const tiers = q('#stTiers');
  if (tiers) new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { count(tiers, +tiers.dataset.to); o.disconnect(); } }).observe(tiers);
  // Season badge follows the game version the AREX server hands to the launcher
  (async () => {
    const newer = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return true; };
    try {
      const r = await fetch(API + 'status', { cache: 'no-store', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(9000) });
      if (!r.ok) return; const d = await r.json(), v = d.game && d.game.version; if (!v) return;
      const live = newer(v, '2.8.6'), badge = q('#newAvail');
      badge.textContent = live ? 'Live now' : 'Arriving with Update 8'; badge.classList.toggle('soon', !live); badge.hidden = false;
    } catch {}
  })();
  live(); setInterval(() => { if (!document.hidden && !q('#home').hidden) live(); }, 60000);

  // Scroll helpers
  for (const a of qa('[data-scroll]')) a.addEventListener('click', e => { e.preventDefault(); q(a.dataset.scroll)?.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' }); });
})();
