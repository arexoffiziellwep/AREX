'use strict';
let l=/^de/i.test(navigator.language||'')?'de':'en',wer='';try{const s=localStorage.getItem('arexLang');if(s==='de'||s==='en')l=s}catch{}
const $=s=>document.querySelector(s);
const sicht=new IntersectionObserver(E=>{for(const e of E)if(e.isIntersecting)for(const a of document.querySelectorAll('#inhalt a'))a.classList.toggle('hier',a.hash==='#'+e.target.id)},{rootMargin:'-15% 0px -70% 0px'});
function zeig(){document.documentElement.lang=l;const T=AREX_AGB[l];document.title='AREX '+T.titel;$('#titel').textContent=T.titel;$('#heim').textContent=l==='en'?'Home page':'Zur Startseite';AREX_AGB.zeige($('#text'),l,wer);
 $('#inhalt').replaceChildren(...T.a.map(([h],i)=>{const a=document.createElement('a');a.href='#p'+(i+1);a.textContent=h;return a}));sicht.disconnect();for(const h of document.querySelectorAll('.agb h3'))sicht.observe(h);for(const b of document.querySelectorAll('.sprache button')){b.classList.toggle('on',b.dataset.l===l);b.setAttribute('aria-pressed',b.dataset.l===l)}}
for(const b of document.querySelectorAll('.sprache button'))b.onclick=()=>{l=b.dataset.l;try{localStorage.setItem('arexLang',l)}catch{}zeig()};
zeig();if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
fetch('https://q9shwqstfk.apps.bot-hosting.cloud/api/shop/pakete',{cache:'no-store',credentials:'omit'}).then(r=>r.ok?r.json():null).then(j=>{if(j?.anbieter){wer=j.anbieter;zeig()}}).catch(()=>{});
