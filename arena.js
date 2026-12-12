'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const server='https://q9shwqstfk.apps.bot-hosting.cloud/api/';
const authKey='arex-pending-checkout-v1', params=new URLSearchParams(location.hash.slice(1));
const returning=params.has('access_token')||params.has('error');
if(returning)history.replaceState(null,'',location.pathname+'#coins');
const number=n=>Number(n).toLocaleString('en-US'),money=n=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'}).format(n/100);
function el(tag,cls='',txt=''){let e=document.createElement(tag);e.className=cls;e.textContent=txt;return e}
function button(txt,action,cls=''){let b=el('button',cls,txt);b.onclick=action;return b}
function date(t){const d=new Date(t);return Number.isFinite(+d)?d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):''}
async function request(path,data){
 const r=await fetch(server+path,{method:data?'POST':'GET',cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(10000),...(data?{headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})});
 if(!r.ok)throw Error('Request failed');return r.json()
}
const cart=$('#cart'),nav=$('#nav'),mobile=$('#mobile');
function menu(open){nav.classList.toggle('open',open);mobile.setAttribute('aria-expanded',String(open))}
mobile.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#mobile,#nav')||e.target.closest('#nav a'))menu(false)});
let current='',generation=0,metric='kills',boards;
const choices={kills:'Eliminations',wins:'Wins',arena:'Arena',matches:'Matches',cups:'Cups'};
function ranks(){
 for(const b of all('#filters button'))b.setAttribute('aria-pressed',String(metric===b.dataset.metric));
 if(!boards)return;
 const rows=boards[metric]||[],root=$('#rank');root.replaceChildren();
 if(!rows.length)root.append(el('div','empty','No scores in this category yet.'));
 for(const [i,x] of rows.entries()){
  const line=el('div','line'),score=el('span','value',number(x.value));score.append(el('small','',choices[metric]));
  line.append(el('span','position',String(i+1).padStart(2,'0')),el('strong','',x.name),score);if(i<3)line.insertAdjacentHTML('beforeend','<svg class="badge" viewBox="0 0 64 72" aria-hidden="true"><path fill="currentColor" fill-opacity=".09" stroke="currentColor" d="M32 2 60 14v25L50 55 32 69 14 55 4 39V14Z"/><path d="M10 24v13l7 12M54 24v13l-7 12M31 40v9m-6 2h13M21 20h22c0 12-4 19-11 19S21 32 21 20Zm0 4h-7q0 10 11 10m18-10h7q0 10-11 10" stroke="currentColor" stroke-width="2.4"/><path fill="currentColor" stroke="none" d="m32 23 1.7 3.4 3.7.5-2.7 2.7.7 3.7-3.4-1.8-3.4 1.8.7-3.7-2.7-2.7 3.7-.5Z"/></svg>');root.append(line)
 }
}
for(const [key,title] of Object.entries(choices)){const b=button(title,()=>{metric=key;ranks()});b.dataset.metric=key;$('#filters').append(b)}
function communityProfile(entry,name){
 const avatar=el('span','initial',Array.from(name)[0].toUpperCase());
 avatar.setAttribute('aria-hidden','true');
 const match=/^https:\/\/cdn\.discordapp\.com\/avatars\/(\d{16,22})\/(?:a_)?[a-f0-9]{32}\.(?:png|webp|gif|jpe?g)(?:\?size=\d+)?$/i.exec(entry.avatar||'');
 const profile=el(match?'a':'span','profile');
 profile.append(avatar,el('strong','',name));
 if(match){
  profile.href='https://discord.com/users/'+match[1];
  profile.target='_blank';profile.rel='noopener noreferrer';
  profile.title='View '+name+' on Discord';
  profile.setAttribute('aria-label',profile.title+' (opens in a new tab)');
  const image=el('img');image.alt='';image.referrerPolicy='no-referrer';image.decoding='async';
  image.onload=()=>avatar.replaceChildren(image);
  image.src=entry.avatar;
  const logo=$('#authorize svg').cloneNode(true);
  logo.setAttribute('aria-hidden','true');profile.append(logo);
 }
 return profile
}
async function loadTab(refresh=false){
 const route={news:['news','#posts'],community:['site/comments','#comments'],leaderboard:['public/stats','#rank']}[current];
 if(!route)return;
 const id=++generation,root=$(route[1]);
 if(!refresh&&!root.childElementCount)root.append(el('div','empty','Loading…'));
 try{
  const data=await request(route[0]);if(id!==generation)return;
  if(current==='leaderboard'){boards=data.leaderboards;ranks();return}
  const news=current==='news',items=news?[...data.items].sort((a,b)=>b.t-a.t).slice(0,2):[...data.top,...data.more];
  const frag=document.createDocumentFragment();
  if(!items.length)frag.append(el('div','empty',news?'No announcements yet. Check back soon.':'There are no public comments yet.'));
  for(const entry of items){
   const card=el('article'),by=el('div','by'),name=news?'ZEVO':entry.name||'Player';
   if(news){const img=el('img');img.src='img/zevo.jpeg';img.alt='';by.append(img,el('strong','',name))}
   else by.append(communityProfile(entry,name));
   if(!news&&entry.stars)by.append(el('small','','★'.repeat(Math.max(0,Math.min(5,entry.stars)))));
   by.append(el('time','',date(news?entry.t:entry.at)));card.append(by);
   if(news){
    const subject=[entry.tag,entry.title].filter(Boolean).join(' ');
    const art=entry.icon==='bolt'||/wartung|ausfall|störung|offline|maintenance|downtime|outage|server (issues?|down)|serverprobleme/i.test(subject)?'outage':/update|patch|hotfix|release|aktualisierung|version|changelog|änderungen/i.test(subject)?'update':null;
    if(art&&entry.icon!=='trophy'){const image=el('img','news-cover');image.src='img/news-'+art+'.webp';image.alt='';card.append(image)}
    card.append(el('h3','',entry.title));
   }card.append(el('p','',entry.text));frag.append(card)
  }
  root.replaceChildren(frag)
 }catch{
  if(id!==generation)return;
  const empty=el('div','empty','Unable to refresh this page.');empty.append(button('Try again',()=>loadTab(),'action compact'));root.replaceChildren(empty)
 }
}
function route(){
 const wanted=location.hash.slice(1);
 const id=all('main section').some(s=>s.id===wanted)?wanted:({start:'home',shop:'coins',comm:'community',lb:'leaderboard'}[wanted]||'home');
 current=id;++generation;
 for(const node of all('main section'))node.hidden=node.id!==id;
 for(const a of all('nav a')){if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 menu(false);window.scrollTo(0,0);loadTab()
}
addEventListener('hashchange',route);route();
setInterval(()=>{if(!document.hidden&&current==='news')loadTab(true)},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadTab(true)});
// Trigger below-the-fold entrances on first view only.
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.add('arrived');observer.unobserve(entry.target)
  }
 });
 for(const node of all('.steps article,.steps details,.section-title'))observer.observe(node);
}
const packs=[[1000,0,499],[2800,300,1299],[5000,800,1999],[13500,3500,4999]];
let amounts=[0,0,0,0],player='';
function coin(i){const c=el('div','coin t'+(i+1));c.setAttribute('aria-hidden','true');return c}
function updateCart(){
 const n=amounts.reduce((a,b)=>a+b,0);$('#count').hidden=!n;$('#count').textContent=n;$('#checkout').hidden=!n;
 const items=$('#items');items.replaceChildren();let total=0,sum=0;
 if(!n){const empty=el('div','empty','Your cart is empty.');empty.append(button('Browse coins',()=>{cart.close();location.hash='coins'},'action'));items.append(empty)}
 packs.forEach(([base,bonus,price],i)=>{
  const qty=amounts[i];if(!qty)return;
  total+=qty*price;sum+=(base+bonus)*qty;
  const row=el('div','item'),desc=el('div'),control=el('div','quantity');
  desc.append(el('strong','',number(base+bonus)+' Coins'),el('small','',money(qty*price)));
  for(const delta of [-1,1]){
   const b=button(delta<0?'−':'+',()=>{amounts[i]+=delta;updateCart()});
   b.setAttribute('aria-label',(delta<0?'Remove ':'Add ')+number(base+bonus)+' coin pack');
   if(delta===1)b.disabled=qty>=9;
   control.append(b);if(delta===-1)control.append(el('span','',qty))
  }
  row.append(coin(0),desc,control);items.append(row)
 });
 $('#total').textContent=money(total);$('#coinSum').textContent=number(sum)+' AREX Coins';
 $('#authorize').hidden=!!player;$('#authnote').hidden=!!player;
 if(player)$('#account').replaceChildren(el('strong','','Connected as '+player+'  '),button('Disconnect',()=>{player='';$('#account').textContent='';updateCart()}))
}
function openCart(){updateCart();if(!cart.open)cart.showModal()}
packs.forEach(([base,bonus,price],i)=>{
 const pack=el('article','pack'),add=button('Add to cart',()=>{amounts[i]=Math.min(9,amounts[i]+1);openCart()},'action');
 pack.append(coin(i),el('div','amount',number(base+bonus)),el('div','bonus',bonus?'Includes '+number(bonus)+' bonus coins':'AREX Coins'),el('div','price',money(price)),add);
 $('#packs').append(pack)
});
$('#openCart').onclick=openCart;$('#data').onclick=()=>$('#privacy').showModal();
for(const d of all('dialog')){d.querySelector('.dismiss').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()})}
$('#authorize').onclick=async()=>{
 const b=$('#authorize');b.disabled=true;$('#account').textContent='Opening Discord…';
 try{
  const {clientId}=await request('public/auth');if(!/^\d{16,22}$/.test(clientId))throw Error();
  if(!cart.open||!amounts.some(Boolean)){b.disabled=false;$('#account').textContent='';return}
  const state=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
  sessionStorage.setItem(authKey,JSON.stringify({state,expires:Date.now()+600000,amounts}));
  const query=new URLSearchParams({client_id:clientId,response_type:'token',scope:'identify',redirect_uri:location.origin+location.pathname,state});
  location.assign('https://discord.com/oauth2/authorize?'+query)
 }catch{b.disabled=false;$('#account').textContent='Discord could not be opened. Please try again.'}
};
async function complete(){
 try{
  const saved=JSON.parse(sessionStorage.getItem(authKey)||'null');sessionStorage.removeItem(authKey);
  if(!saved||!saved.state||saved.expires<Date.now()||params.get('state')!==saved.state||!Array.isArray(saved.amounts)||saved.amounts.length!==4||!saved.amounts.every(n=>Number.isInteger(n)&&n>=0&&n<=9))throw Error();
  amounts=saved.amounts;openCart();const token=params.get('access_token');if(!token)throw Error();
  $('#authorize').disabled=true;$('#account').textContent='Checking your AREX account…';
  const d=await request('auth/discord',{token});if(!d.player?.name||!d.session)throw Error();
  player=d.player.name;updateCart();
  await fetch(server+'auth/logout',{method:'POST',headers:{Authorization:'Bearer '+d.session},credentials:'omit',redirect:'error',signal:AbortSignal.timeout(6000)}).catch(()=>{});
 }catch{openCart();$('#account').textContent='Authorization expired or cancelled. Please try again.'}
 finally{params.delete('access_token');$('#authorize').disabled=false}
}
if(returning)complete();
addEventListener('pageshow',e=>{if(e.persisted){$('#authorize').disabled=false;$('#account').textContent='';updateCart()}});
