'use strict';
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],API='https://q9shwqstfk.apps.bot-hosting.cloud',RUECK='https://arexoffiziellwep.github.io/AREX/';
const lies=(k,d=null)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},merk=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}};
const EN={nCoins:'Coins',nKaeufe:'Purchases',nAgb:'Terms of use',korb:'Cart',ab:'Sign out',torT:'Sign in with Discord',torP:'This tells us which AREX account your coins belong to. Use the same Discord account as in the game.',torK:'Sign in with Discord',torH:'We only see your name, your ID and your profile picture. You stay signed in on this device.',ladT:'AREX Coins',ladP:'For outfits, weapon skins, emotes and the Battle Pass. Weapons are never sold for AREX Coins.',z1:'Straight into the game',z1p:'After payment the coins appear on your account by themselves, even in the middle of a match.',z2:'One price, done',z2p:'All prices are final prices in euros. No subscription, no follow-up costs.',z3:'Fair for everyone',z3p:'Coins only change how you look. No purchase gives you an advantage in a fight.',zur:'Back to the packs',kasT:'Checkout',k1:'Your AREX account',k1p:'The coins arrive here.',wechsel:'Switch account',k2:'Please confirm',h1a:'I have read the',h1b:'and agree to them.',h2:'I want the coins to be credited immediately after payment. I understand that I lose my right of withdrawal as a result.',h3:'Under 18? Then only buy if your parents agree.',k3:'Pay',pp1:'Buy now with',sum:'Your order',su1:'You get',su2:'Total',su3:'Final price in euros',f1:'Home page',f2:'Help on Discord',f3:'Privacy',zk:'Checkout',agbok:'I agree'};
const DE=Object.fromEntries($$('[data-t]').map(e=>[e.dataset.t,e.textContent]));
const T={de:{rein:'In den Warenkorb',drin:n=>n+' im Warenkorb',bonus:n=>'inklusive '+n+' Bonus',ohne:'AREX Coins',beliebt:'Beliebt',wert:'Bester Wert',weg:'Entfernen',leerT:'Noch nichts drin',leer:'Such dir ein Paket aus.',warte:'Discord wird geöffnet',pruef:'Anmeldung wird geprüft',abbruch:'Die Anmeldung wurde abgebrochen.',schief:'Die Anmeldung hat nicht geklappt. Versuch es bitte noch einmal.',netz:'Der AREX-Server ist gerade nicht erreichbar.',haken:'Bitte setze zuerst beide Haken.',zahlt:'Bestellung wird vorbereitet',zahlung_aus:'Die Zahlung mit PayPal startet bald. Es wurde nichts abgebucht, und dein Warenkorb bleibt gespeichert.',zabbruch:'Du hast die Zahlung abgebrochen. Es wurde nichts abgebucht.',okT:n=>n+' Coins sind da',okP:nr=>'Sie liegen auf deinem Konto und erscheinen im Spiel von selbst. Bestellung '+nr+'.',okK:'Zurück zum Shop',warT:'Zahlung wird bestätigt',warP:'PayPal prüft noch. Sobald die Bestätigung da ist, kommen die Coins von selbst auf dein Konto. Du kannst diese Seite schließen.',warK:'Noch einmal prüfen',offT:'Server offline',offP:'Der Shop öffnet wieder, sobald die AREX-Server laufen. Dein Warenkorb bleibt gespeichert.',offK:'Erneut versuchen',banT:'Konto gesperrt',banP:g=>'Mit einem gesperrten Konto kannst du nichts kaufen. Grund: '+g,banK:'Anderes Konto nutzen',keine:'Du hast noch nichts gekauft.',bezahlt:'Gutgeschrieben',zurueck:'Zurückgezahlt',mehr:'Mehr',wen:'Weniger',titel:'AREX Shop'},
en:{rein:'Add to cart',drin:n=>n+' in cart',bonus:n=>'including '+n+' bonus',ohne:'AREX Coins',beliebt:'Popular',wert:'Best value',weg:'Remove',leerT:'Nothing in here yet',leer:'Pick a pack.',warte:'Opening Discord',pruef:'Checking your sign-in',abbruch:'The sign-in was cancelled.',schief:'The sign-in did not work. Please try again.',netz:'The AREX server cannot be reached right now.',haken:'Please tick both boxes first.',zahlt:'Preparing your order',zahlung_aus:'Payment with PayPal starts soon. Nothing was charged, and your cart stays saved.',zabbruch:'You cancelled the payment. Nothing was charged.',okT:n=>n+' coins have arrived',okP:nr=>'They are on your account and appear in the game by themselves. Order '+nr+'.',okK:'Back to the shop',warT:'Confirming payment',warP:'PayPal is still checking. Once confirmed, the coins arrive on your account by themselves. You can close this page.',warK:'Check again',offT:'Servers offline',offP:'The shop reopens as soon as the AREX servers are running. Your cart stays saved.',offK:'Try again',banT:'Account banned',banP:g=>'You cannot buy anything with a banned account. Reason: '+g,banK:'Use another account',keine:'You have not bought anything yet.',bezahlt:'Credited',zurueck:'Refunded',mehr:'More',wen:'Less',titel:'AREX Shop'}};
let L=/^de/i.test(navigator.language||'')?'de':'en';try{const s=localStorage.getItem('arexLang');if(s==='de'||s==='en')L=s}catch{}
const t=()=>T[L],zahl=n=>n.toLocaleString(L==='de'?'de-DE':'en-US'),geld=c=>(c/100).toLocaleString(L==='de'?'de-DE':'en-IE',{style:'currency',currency:'EUR'});
const el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
// Dieselben Pakete wie auf dem Server. Der Server rechnet jede Bestellung selbst nach.
let P=[{id:'coins-1000',coins:1000,bonus:0,cent:499},{id:'coins-2800',coins:2800,bonus:300,cent:1299,marke:'beliebt'},{id:'coins-5000',coins:5000,bonus:800,cent:1999},{id:'coins-13500',coins:13500,bonus:3500,cent:4999,marke:'wert'}],JE=10,ALLE=20,AGB=AREX_AGB.stand,anbieter='';
const bildVon=id=>'img/paket-'+(P.findIndex(p=>p.id===id)+1)+'.webp';
let S=lies('arexShop'),ich=null,korb={},ansicht='',melde='';{const k=lies('arexKorb',{});for(const p of P){const n=k?.[p.id]|0;if(n>0)korb[p.id]=Math.min(JE,n)}}
class Fehler extends Error{constructor(s,d){super(d?.error||'Fehler');this.status=s;this.d=d||{}}}
async function frag(weg,body){let r,d;try{r=await fetch(API+weg,{method:body===undefined?'GET':'POST',cache:'no-store',credentials:'omit',headers:{'Content-Type':'application/json','Accept-Language':L,...(S?.session?{Authorization:'Bearer '+S.session}:{})},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(25000)});d=await r.json().catch(()=>({}))}catch{throw new Fehler(0)}if(!r.ok)throw new Fehler(r.status,d);return d}
// ---- Ansichten
function geh(a,ohne){const los=()=>{ansicht=a;document.body.dataset.ansicht=a;document.body.classList.toggle('drin',!!ich);$('#laden').classList.toggle('da',a==='laden');for(const n of $$('header nav a'))n.classList.toggle('hier',a==='laden'&&n.hash==='#coins'||a==='kaeufe'&&n.hash==='#kaeufe');dreh(a==='tor'?$('#dreh'):a==='fertig'?$('#dreh2'):null)};scrollTo(0,0);document.startViewTransition&&!ohne&&!document.hidden?document.startViewTransition(los):los()}
function stopp(T1,P1,K,tu,ohne){$('#sT').textContent=T1;$('#sP').textContent=P1;$('#sK').textContent=K;$('#sK').onclick=tu;geh('stopp',ohne)}
function sag(ziel,x,schlecht){const e=$(ziel);e.textContent=x||'';e.classList.toggle('schlecht',!!schlecht)}
/// Alles, was überall schiefgehen kann. true: schon behandelt
function schief(e){
 if(e.status===401){raus(false);sag('#tormelde','');return true}
 if(e.status===403&&e.d.banned){stopp(t().banT,t().banP(e.d.banned.reason||'-'),t().banK,()=>raus(true));return true}
 if(e.status===503&&e.d.offline||e.status===0){stopp(t().offT,e.status===0?t().netz+' '+t().offP:t().offP,t().offK,start);return true}
 return false}
// ---- Münze: 36 gerenderte Bilder in einem Streifen
const streifen=new Image();streifen.src='img/dreh.webp';let dc=null,dr=0,dt=0;
function dreh(c){dc=c;cancelAnimationFrame(dr);if(!c)return;const g=c.getContext('2d'),mal=z=>{if(dc!==c)return;dr=requestAnimationFrame(mal);if(!streifen.complete||!streifen.naturalWidth||z-dt<33)return;dt=z;const i=Math.floor(z/62)%36;g.clearRect(0,0,440,440);g.drawImage(streifen,(i%6)*440,Math.floor(i/6)*440,440,440,0,0,440,440)};dr=requestAnimationFrame(mal)}
// ---- Anmeldung
const zustand=()=>'shop-'+[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join('');
$('#anmelden').onclick=async()=>{const b=$('#anmelden');if(b.classList.contains('wartet'))return;b.classList.add('wartet');sag('#tormelde',t().warte);
 try{const a=await frag('/api/public/auth'),st=zustand();merk('arexAnmeldung',{st,bis:Date.now()+9e5});location.href='https://discord.com/oauth2/authorize?'+new URLSearchParams({client_id:a.clientId,response_type:'token',scope:'identify',redirect_uri:RUECK,state:st})}
 catch{b.classList.remove('wartet');sag('#tormelde',t().netz,true)}};
addEventListener('pageshow',e=>{if(e.persisted){$('#anmelden').classList.remove('wartet');sag('#tormelde','')}});
async function zurueckVonDiscord(){
 const h=new URLSearchParams(location.hash.slice(1));if(!h.has('state'))return false;history.replaceState(null,'',location.pathname+location.search);
 const a=lies('arexAnmeldung');merk('arexAnmeldung',null);const ton=h.get('access_token');
 if(!a||a.st!==h.get('state')||a.bis<Date.now()){melde=t().schief;return true}if(!ton){melde=h.get('error')==='access_denied'?t().abbruch:t().schief;return true}
 geh('tor',true);$('#anmelden').classList.add('wartet');sag('#tormelde',t().pruef);
 try{S=null;const r=await frag('/api/auth/discord',{token:ton});S={session:r.session,exp:r.exp};merk('arexShop',S)}
 catch(e){$('#anmelden').classList.remove('wartet');if(e.status===403||e.status===503)throw e;melde=e.status===0?t().netz:t().schief}
 $('#anmelden').classList.remove('wartet');return true}
function raus(melden){if(melden&&S?.session)frag('/api/auth/logout',{}).catch(()=>{});S=null;ich=null;merk('arexShop',null);$('#menue').hidden=true;$('#korb').close?.();sag('#tormelde','');geh('tor')}
function konto(){const b=ich.avatar||'https://cdn.discordapp.com/embed/avatars/0.png';for(const i of[$('#bild'),$('#kbild')]){i.onerror=()=>{i.onerror=null;i.src='../img/arex-zeichen.png'};i.src=b}$('#name').textContent=$('#kname').textContent=ich.name;$('#stand').textContent=zahl(ich.coins)}
// ---- Pakete und Warenkorb
const stueck=()=>Object.values(korb).reduce((a,n)=>a+n,0),summe=()=>P.reduce((a,p)=>a+(korb[p.id]||0)*p.cent,0),coins=()=>P.reduce((a,p)=>a+(korb[p.id]||0)*(p.coins+p.bonus),0);
function pakete(){$('#pakete').replaceChildren(...P.map((p,i)=>{const c=el('article','paket'+(p.marke==='wert'?' wert':''));c.style.setProperty('--i',i);const b=el('div','bild'),m=el('img');m.src=bildVon(p.id);m.alt='';m.width=900;m.height=760;b.append(m);
  const plus=el('div','plus');if(p.bonus){const s=t().bonus('§').split('§');plus.append(s[0],el('em','',zahl(p.bonus)),s[1])}else plus.textContent=t().ohne;
  const k=el('button','knopf gold');k.dataset.id=p.id;k.onclick=()=>dazu(p.id,m);c.append(b,el('b','menge',zahl(p.coins+p.bonus)),plus,el('div','preis',geld(p.cent)),k);if(p.marke)c.append(el('span','marker',t()[p.marke]));return c}));knoepfe()}
function knoepfe(){for(const k of $$('#pakete .knopf')){const n=korb[k.dataset.id]||0;k.textContent=n?t().drin(n):t().rein;k.setAttribute('aria-label',t().rein+': '+zahl(P.filter(p=>p.id===k.dataset.id).map(p=>p.coins+p.bonus)[0])+' Coins')}}
function dazu(id,von){if((korb[id]||0)>=JE||stueck()>=ALLE){zeigKorb();return}korb[id]=(korb[id]||0)+1;neu();const z=$('#korbauf');z.classList.remove('hopp');
 if(von&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const a=von.getBoundingClientRect(),b=z.getBoundingClientRect();for(let i=0;i<5;i++){const f=el('i','flieg');f.style.left=a.left+a.width/2-27+'px';f.style.top=a.top+a.height*.62-27+'px';document.body.append(f);const x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height*.62,q=(i-2)*46;f.animate([{transform:'translate(0,0) scale(.5)',opacity:0},{transform:`translate(${q}px,${-70-20*(i%2)}px) scale(1.1) rotate(${q}deg)`,opacity:1,offset:.32,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:`translate(${x}px,${y}px) scale(.35) rotate(${q*3}deg)`,opacity:.9}],{duration:720+i*55,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=()=>{f.remove();if(i===4){z.classList.add('hopp');zeigKorb()}}}}
 else zeigKorb()}
function setz(id,n){n=Math.max(0,Math.min(JE,n));if(n>(korb[id]||0)&&stueck()>=ALLE)return;if(n)korb[id]=n;else delete korb[id];neu()}
function neu(){merk('arexKorb',korb);$('#anzahl').textContent=stueck();knoepfe();const L2=P.filter(p=>korb[p.id]);
 $('#posten').replaceChildren(...L2.length?L2.map(p=>{const z=el('div','stk'),i=el('img');i.src=bildVon(p.id);i.alt='';const o=el('div');o.append(el('span','p',geld(p.cent*korb[p.id])),el('b','',zahl(p.coins+p.bonus)));const u=el('div','u'),m=el('button','','−'),n=el('output','',korb[p.id]),q=el('button','','+'),w=el('button','weg',t().weg);m.setAttribute('aria-label',t().wen);q.setAttribute('aria-label',t().mehr);m.onclick=()=>setz(p.id,korb[p.id]-1);q.onclick=()=>setz(p.id,korb[p.id]+1);q.disabled=korb[p.id]>=JE||stueck()>=ALLE;w.onclick=()=>setz(p.id,0);u.append(m,n,q,w);z.append(i,o,u);return z}):[(()=>{const l=el('div','leer'),i=el('img');i.src='img/paket-1.webp';i.alt='';l.append(i,el('b','',t().leerT),el('span','',t().leer));return l})()]);
 $('#coins').textContent=$('#kcoins').textContent=zahl(coins());$('#summe').textContent=$('#ksumme').textContent=geld(summe());$('#zurkasse').disabled=!L2.length;
 $('#kliste').replaceChildren(...L2.map(p=>{const z=el('div','kz'),i=el('img');i.src=bildVon(p.id);i.alt='';const d=el('div');d.append(el('b','',zahl(p.coins+p.bonus)),el('small','',korb[p.id]+' × '+geld(p.cent)));z.append(i,d,el('span','',geld(p.cent*korb[p.id])));return z}));
 if(!L2.length&&ansicht==='kasse')geh('laden')}
const zeigKorb=()=>{if(!$('#korb').open)$('#korb').showModal()};$('#korbauf').onclick=zeigKorb;
for(const d of $$('dialog')){d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});d.querySelector('[data-zu]').onclick=()=>d.close()}
$('#zurkasse').onclick=()=>{$('#korb').close();sag('#kmelde','');geh('kasse');history.pushState({a:'kasse'},'')};$('#zurueck').onclick=()=>geh('laden');addEventListener('popstate',()=>{if(ich&&(ansicht==='kasse'||ansicht==='fertig'))geh('laden')});
// ---- Nutzungsbedingungen
for(const b of $$('[data-agb]'))b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();AREX_AGB.zeige($('#agbtext'),L,anbieter);$('#agbok').hidden=ansicht!=='kasse';$('#lesen').showModal();$('#agbtext').scrollTop=0;$('#agbtext').focus({preventScroll:true})});
$('#agbok').onclick=()=>{$('#okagb').checked=true;$('#okagb').dispatchEvent(new Event('change'));$('#lesen').close()};for(const h of[$('#okagb'),$('#oksofort')])h.addEventListener('change',()=>{h.closest('.haken').classList.remove('fehlt');if(h.checked)sag('#kmelde','')});
// ---- Kasse
$('#wechsel').onclick=()=>raus(true);
$('#zahlen').onclick=async()=>{const k=$('#zahlen');if(k.classList.contains('wartet'))return;const fehlt=[$('#okagb'),$('#oksofort')].filter(h=>!h.checked);for(const h of fehlt){const z=h.closest('.haken');z.classList.remove('fehlt');void z.offsetWidth;z.classList.add('fehlt')}if(fehlt.length){sag('#kmelde',t().haken,true);fehlt[0].focus();return}
 k.classList.add('wartet');sag('#kmelde',t().zahlt);
 try{const r=await frag('/api/shop/bestellung',{agb:AGB,sofort:true,posten:P.filter(p=>korb[p.id]).map(p=>({id:p.id,n:korb[p.id]}))}),z=await frag('/api/shop/zahlung',{id:r.bestellung.id,sprache:L});
  const u=new URL(z.link);if(u.protocol!=='https:'||!/(^|\.)paypal\.com$/.test(u.hostname))throw new Fehler(502);location.href=u.href;return}
 catch(e){if(!schief(e))sag('#kmelde',e.d.art==='zahlung_aus'?t().zahlung_aus:e.message||t().netz,e.d.art!=='zahlung_aus')}k.classList.remove('wartet')};
async function abschluss(id){
 $('#fT').textContent=t().warT;$('#fP').textContent='';$('#fK').hidden=true;geh('fertig',true);
 for(let i=0;i<4;i++){try{const r=(await frag('/api/shop/abschluss',{id})).bestellung;if(r.status==='bezahlt'){korb={};neu();$('#fT').textContent=t().okT(zahl(r.coins));$('#fP').textContent=t().okP(r.nr);$('#fK').textContent=t().okK;$('#fK').hidden=false;$('#fK').onclick=()=>geh('laden');lade().catch(()=>{});return}break}catch(e){if(e.status!==402){if(schief(e))return;$('#fT').textContent=t().warT;$('#fP').textContent=e.message;break}await new Promise(r=>setTimeout(r,2500))}}
 if(!$('#fP').textContent)$('#fP').textContent=t().warP;$('#fK').textContent=t().warK;$('#fK').hidden=false;$('#fK').onclick=()=>abschluss(id)}
function kaeufe(){const B=ich?.bestellungen||[];$('#kaufliste').replaceChildren(...B.length?B.map(b=>{const z=el('div','kauf'),d=el('div');d.append(el('b','',zahl(b.coins)+' Coins'),el('small','',new Date(b.at).toLocaleString(L==='de'?'de-DE':'en-GB',{dateStyle:'medium',timeStyle:'short'})+' · '+b.nr));z.append(d,el('span','z'+(b.status==='bezahlt'?' gut':''),b.status==='bezahlt'?t().bezahlt:t().zurueck),el('span','',geld(b.cent)));return z}):[el('p','gross',t().keine)])}
for(const a of $$('header nav a[href^="#"]'))a.onclick=e=>{e.preventDefault();if(!ich)return;if(a.hash==='#kaeufe')kaeufe();geh(a.hash==='#kaeufe'?'kaeufe':'laden')};
$('#konto').onclick=e=>{e.stopPropagation();const m=$('#menue');m.hidden=!m.hidden;$('#konto').setAttribute('aria-expanded',!m.hidden)};document.addEventListener('click',()=>{$('#menue').hidden=true;$('#konto').setAttribute('aria-expanded','false')});$('#ab').onclick=()=>raus(true);
// ---- Sprache
function sprache(l){L=l;document.documentElement.lang=l;try{localStorage.setItem('arexLang',l)}catch{}document.title=t().titel;for(const e of $$('[data-t]'))e.textContent=(l==='en'?EN:DE)[e.dataset.t];for(const b of $$('.sprache button')){b.classList.toggle('on',b.dataset.l===l);b.setAttribute('aria-pressed',b.dataset.l===l)}for(const b of $$('[data-zu]'))b.setAttribute('aria-label',l==='en'?'Close':'Schließen');pakete();neu();if(ich){konto();kaeufe()}}
for(const b of $$('.sprache button'))b.onclick=()=>sprache(b.dataset.l);
// ---- Start
async function lade(){ich=await frag('/api/shop/ich');S.exp=ich.exp;merk('arexShop',S);konto();kaeufe()}
async function start(){
 const q=new URLSearchParams(location.search),wahl=q.get('paket');if(q.has('paket')){if(P.some(p=>p.id===wahl))merk('arexWahl',{id:wahl,bis:Date.now()+36e5});q.delete('paket');history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash)}
 try{await zurueckVonDiscord();
  frag('/api/shop/pakete').then(r=>{if(!Array.isArray(r.pakete)||r.pakete.length!==4)return;P=r.pakete;JE=r.je;ALLE=r.alle;AGB=r.agb;anbieter=r.anbieter||'';pakete();neu()}).catch(()=>{});
  if(!S?.session||S.exp<Date.now()){S=null;geh('tor',true);sag('#tormelde',melde,true);return}
  await lade();const id=q.get('b'),z=q.get('zahlung');if(z)history.replaceState(null,'',location.pathname);
  if(z==='ok'&&/^[0-9a-f]{24}$/.test(id||'')){await abschluss(id);return}
  if(z==='abbruch'&&stueck()){geh('kasse',true);sag('#kmelde',t().zabbruch);return}
  geh('laden',true);const w=lies('arexWahl');merk('arexWahl',null);if(w&&w.bis>Date.now()){if(!korb[w.id]&&stueck()<ALLE){korb[w.id]=1;neu()}setTimeout(zeigKorb,650)}
 }catch(e){if(!schief(e)){geh('tor',true);sag('#tormelde',e.message||t().netz,true)}}}
sprache(L);start();
})();
