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
  // Paint stars once. Small independent tiles replace per-star animations.
  const fragment=document.createDocumentFragment(),rand=(low,high)=>low+Math.random()*(high-low);
  // Twelve composited tiles (was twenty): the same sky for about half the GPU blending work.
  const tiles=matchMedia('(max-width:940px)').matches?8:12,cols=4;
  for(let layer=0;layer<tiles;layer++){
    const plane=document.createElement('canvas');
    plane.width=240;plane.height=196;
    plane.style.cssText='left:'+((layer%cols)*25+12.5-6)+'%;top:'+(Math.floor(layer/cols)*(100/Math.ceil(tiles/cols))+8)+'%;animation-duration:'+rand(6,14)+'s;animation-delay:-'+rand(0,12)+'s;--dx:'+rand(-50,50)+'px';
    const ctx=plane.getContext('2d');
    for(let i=0;i<10;i++){
      const x=rand(10,230),y=rand(10,186),soft=i%9===0;
      const r=soft?rand(4,9):rand(1.4,3.8);
      const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
      gradient.addColorStop(0,soft?'#ffffff88':'#ffffff');
      gradient.addColorStop(.33,soft?'#ffffff38':'#ffffff99');
      gradient.addColorStop(1,'#ffffff00');
      ctx.fillStyle=gradient;
      ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    fragment.append(plane);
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
  document.addEventListener('visibilitychange',sync);
  applyMotion();
})();
