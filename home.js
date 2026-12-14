'use strict';
(() => {
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
  const API = 'https://q9shwqstfk.apps.bot-hosting.cloud/api/';
  const RAR = [null, ['Uncommon', '#62e08a'], ['Rare', '#47b6ff'], ['Epic', '#b77bff'], ['Legendary', '#ffbe4d']];
  const OPS = [
    ['atlas', 'Atlas', 4, 'Heavy assault armor with a power core and a sealed gold visor.'],
    ['lumen', 'Lumen', 4, 'Neon city courier in glowing techwear and light-conduit sneakers.'],
    ['solara', 'Solara', 4, 'Elite pilot in white and gold, sun visor down.'],
    ['volt', 'Volt', 4, 'Cyber runner in yellow and black with a high-voltage visor.'],
    ['shiro', 'Shiro', 4, 'Blade master in white and crimson armor with a topknot.'],
    ['vanguard', 'Vanguard', 3, 'Frontline soldier with plate carrier and night-vision helmet.'],
    ['sable', 'Sable', 3, 'Shadow agent with hood, mask and violet energy lines.'],
    ['wraith', 'Wraith', 3, 'Forest hunter with camo cape, hood and an IR marker.'],
    ['tempest', 'Tempest', 3, 'Storm armor with lightning conduits and a blue mohawk.'],
    ['echo', 'Echo', 3, 'Club DJ with pink light edges and glowing headphones.'],
    ['glacier', 'Glacier', 3, 'Ice operative in white armor with a frost core.'],
    ['kodiak', 'Kodiak', 2, 'Arctic scout in a puffer jacket, built for freezing nights.'],
    ['flare', 'Flare', 2, 'Street racer in a red track jacket with twin stripes.'],
    ['rook', 'Rook', 2, 'Urban recon: plate vest, headset and a backwards cap.'],
    ['saffron', 'Saffron', 2, 'Desert nomad with goggles, scarf and a travel pack.'],
    ['raven', 'Raven', 2, 'Long black coat, crimson scarf, cold stare.'],
    ['kira', 'Kira', 1, 'Street style: oversized hoodie, joggers and braids.'],
    ['coral', 'Coral', 1, 'Field medic in white and coral, always ready.'],
    ['forge', 'Forge', 1, 'Mechanic in overalls with a tool belt and cap.'],
    ['mira', 'Mira', 1, 'Tracker in field gear with backpack and ponytail.']
  ];
  const GUNS = {
    primary: [['ar_std', 'Origin', 'Assault rifle', 28, 760, 30], ['smg_a', 'Riptide', 'SMG', 21, 935, 32], ['smg_b', 'Prism', 'SMG', 24, 845, 25], ['lmg', 'Bastion', 'Light machine gun', 31, 605, 55], ['sniper', 'Meridian', 'Sniper rifle · 4× scope', 75, 86, 5]],
    pistol: [['pi_std', 'Vector 9', 'Pistol', 34, 450, 17], ['revolver', 'Aurora', 'Revolver', 49, 248, 6], ['rapid', 'Flashpoint', 'Machine pistol', 20, 740, 20], ['silent', 'Vesper', 'Suppressed pistol', 30, 490, 14]],
    melee: [['kn_std', 'Stratus', 'Combat knife'], ['karambit', 'Solaris', 'Karambit'], ['butterfly', 'Mantis', 'Butterfly knife'], ['karambit_ii', 'Eclipse', 'Karambit'], ['butterfly_ii', 'Solstice', 'Butterfly knife']]
  };
  const still = () => document.documentElement.classList.contains('still');

  // Reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px', threshold: .08 }) : null;
  const watch = el => io ? io.observe(el) : el.classList.add('in');

  // Hero parallax (transform only, paused with motion)
  const art = q('.hero-art'), hero = q('.hero');
  if (art && hero) {
    let ticking = false;
    const move = () => { ticking = false; if (still() || q('#home').hidden) return; const y = Math.min(scrollY, hero.offsetHeight); art.style.transform = 'translate3d(0,' + (y * .28).toFixed(1) + 'px,0) scale(' + (1 + y / 9000).toFixed(4) + ')'; };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
  }

  // Operators
  const grid = q('#opsGrid'), stage = q('.ops-feature'), figure = q('.ops-figure');
  let current = 0, timer = 0, user = false;
  const imgs = new Map();
  function image(id) {
    if (imgs.has(id)) return imgs.get(id);
    const img = new Image(); img.alt = ''; img.decoding = 'async'; img.src = 'img/op/' + id + '.webp';
    figure.append(img); imgs.set(id, img); return img;
  }
  function show(i, fromUser) {
    current = (i + OPS.length) % OPS.length;
    const [id, name, rar, text] = OPS[current], [rname, color] = RAR[rar];
    stage.style.setProperty('--rc', color);
    q('#opName').textContent = name; q('#opDesc').textContent = text; q('#opRar').textContent = rname; q('#opWord').textContent = name;
    const img = image(id);
    const reveal = () => { for (const other of imgs.values()) other.classList.toggle('on', other === img); };
    if (img.complete) reveal(); else img.onload = reveal;
    for (const b of qa('.op')) b.setAttribute('aria-pressed', String(b.dataset.id === id));
    image(OPS[(current + 1) % OPS.length][0]);
    if (fromUser) { user = true; clearInterval(timer); }
  }
  if (grid) {
    OPS.forEach(([id, name, rar], i) => {
      const b = document.createElement('button'); b.className = 'op rv'; b.dataset.id = id; b.style.setProperty('--rc', RAR[rar][1]); b.style.setProperty('--i', i % 10);
      b.setAttribute('aria-label', name + ', ' + RAR[rar][0]);
      const t = new Image(); t.alt = ''; t.loading = 'lazy'; t.decoding = 'async'; t.src = 'img/op/' + id + '.webp';
      const n = document.createElement('span'); n.textContent = name; b.append(t, n);
      b.onclick = () => show(i, true); grid.append(b); watch(b);
    });
    q('.ops-nav .prev').onclick = () => show(current - 1, true);
    q('.ops-nav .next').onclick = () => show(current + 1, true);
    show(0);
    const auto = () => { clearInterval(timer); if (!user) timer = setInterval(() => { if (!still() && !document.hidden && !q('#home').hidden) show(current + 1); }, 4200); };
    new IntersectionObserver(es => { for (const e of es) e.isIntersecting ? auto() : clearInterval(timer); }).observe(stage);
  }

  // Arsenal
  const guns = q('#guns');
  function arsenal(kind) {
    for (const b of qa('.tabs button')) b.setAttribute('aria-selected', String(b.dataset.kind === kind));
    const frag = document.createDocumentFragment();
    GUNS[kind].forEach(([id, name, type, dmg, rpm, mag], i) => {
      const card = document.createElement('article'); card.className = 'gun rv'; card.style.setProperty('--i', i);
      const fig = document.createElement('figure'), img = new Image(); img.alt = name; img.loading = 'lazy'; img.decoding = 'async'; img.src = 'img/arsenal/' + id + '.webp'; fig.append(img);
      const h = document.createElement('h3'); h.textContent = name; const s = document.createElement('small'); s.textContent = type;
      card.append(fig, h, s);
      if (dmg) {
        const bars = document.createElement('div'); bars.className = 'bars';
        for (const [label, v, max] of [['Damage', dmg, 80], ['Fire rate', rpm, 950], ['Magazine', mag, 55]]) {
          const row = document.createElement('div'); row.className = 'bar2';
          const l = document.createElement('span'); l.textContent = label; const bar = document.createElement('i'); bar.style.setProperty('--v', Math.max(.06, Math.min(1, v / max)).toFixed(3));
          const val = document.createElement('b'); val.textContent = v; row.append(l, bar, val); bars.append(row);
        }
        card.append(bars);
      }
      frag.append(card); watch(card);
    });
    guns.style.setProperty('--n', GUNS[kind].length); guns.replaceChildren(frag);
  }
  if (guns) { for (const b of qa('.tabs button')) b.onclick = () => arsenal(b.dataset.kind); arsenal('primary'); }

  for (const el of qa('#home .rv')) if (!el.closest('#opsGrid,#guns')) watch(el);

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
  count(q('#stOps'), OPS.length);
  // Roster availability follows the game version the AREX server hands to the launcher
  (async () => {
    const newer = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return true; };
    try {
      const r = await fetch(API + 'status', { cache: 'no-store', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(9000) });
      if (!r.ok) return; const d = await r.json(), v = d.game && d.game.version; if (!v) return;
      const live = newer(v, '2.8.6'), badge = q('#opsAvail');
      badge.textContent = live ? 'Available now' : 'Arriving with Update 8'; badge.classList.toggle('soon', !live); badge.hidden = false;
      if (!live) {
        q('#opsLead').textContent = 'From heavy assault armor to neon couriers: with Update 8 every operator is unlocked for every player. Pick yours in the locker and take it into the match.';
        q('#opsNote').textContent = 'Free with AREX 1.1 Update 8 · the Recruits stay in your locker too.';
      }
    } catch {}
  })();
  live(); setInterval(() => { if (!document.hidden && !q('#home').hidden) live(); }, 60000);

  // Scroll helpers
  for (const a of qa('[data-scroll]')) a.addEventListener('click', e => { e.preventDefault(); q(a.dataset.scroll)?.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' }); });
})();
