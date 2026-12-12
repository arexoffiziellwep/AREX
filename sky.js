'use strict';

(() => {
  const sky=document.querySelector('.cosmos');
  if(!sky)return;
  const motion=document.querySelector('#motion');
  let paused=false;
  try{paused=sessionStorage.getItem('arex-pause-motion')==='1'}catch{}
  function applyMotion(){
    document.documentElement.classList.toggle('still',paused);
    motion.textContent=paused?'Resume motion':'Pause motion';
    sync();
  }
  motion.addEventListener('click',()=>{
    paused=!paused;
    try{sessionStorage.setItem('arex-pause-motion',paused?'1':'0')}catch{}
    applyMotion();
  });
  // Composite small sprites at the display's refresh rate. No per-frame JS or full-screen canvas.
  const fragment=document.createDocumentFragment(),rand=(low,high)=>low+Math.random()*(high-low);
  for(let i=0;i<135;i++){
    const dot=document.createElement('i');
    dot.className=i%6===0?'mist':'star';
    const d=i%6===0?rand(9,18):rand(4,8);
    dot.style.cssText='left:'+rand(0,100)+'%;top:'+rand(0,110)+'%;width:'+d+'px;height:'+d+'px;--dx:'+rand(-34,34)+'px;animation-duration:'+rand(7,19)+'s;animation-delay:-'+rand(0,25)+'s';
    fragment.append(dot);
  }
  for(let i=0;i<4;i++){
    const streak=document.createElement('b');
    streak.className='meteor';
    const cycle=rand(4.4,7.8);
    streak.style.cssText='top:'+(6+16*i+rand(-4,4))+'%;width:'+rand(72,128)+'px;animation-duration:calc('+cycle+'s * var(--period));animation-delay:calc(-'+cycle*(i+.48)/4+'s * var(--period))';
    fragment.append(streak);
  }
  sky.replaceChildren(fragment);
  function sync(){sky.classList.toggle('inactive',document.hidden||paused)}
  let scheduled=false,x=0,y=0;
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||paused||document.hidden)return;
    x=e.clientX;y=e.clientY;
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(()=>{
      scheduled=false;
      sky.style.transform='translate3d('+(0.5-x/innerWidth)*20+'px,'+(0.5-y/innerHeight)*20+'px,0)';
    });
  },{passive:true});
  document.addEventListener('visibilitychange',sync);
  applyMotion();
})();
