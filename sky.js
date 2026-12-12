'use strict';
// A single layer behind the content, with cached sprites for each depth.
(() => {
  const sky=document.querySelector('canvas.cosmos');
  if(!sky)return;
  const ctx=sky.getContext('2d',{alpha:true});
  if(!ctx)return;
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
  const random=Math.random;
  let width=0,height=0,frame=0,last=0,next=0,clock=0,stars=[],meteors=[];
  let x=0,y=0,targetX=0,targetY=0;

  function sprite(w,h,paint){
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    paint(c.getContext('2d'));
    return c;
  }
  function glow(core,halo){
    return sprite(48,48,g=>{
      const light=g.createRadialGradient(24,24,0,24,24,24);
      light.addColorStop(0,'white');
      light.addColorStop(core,'#f8fdff');
      light.addColorStop(.4,halo);
      light.addColorStop(1,'#93d7ff00');
      g.fillStyle=light;g.fillRect(0,0,48,48);
    });
  }
  const dot=glow(.16,'#d7efff68'), haze=glow(.02,'#c7e9ff30');
  const trail=sprite(320,24,g=>{
    const tail=g.createLinearGradient(0,0,320,0);
    tail.addColorStop(0,'#72bfff00');tail.addColorStop(.75,'#addefe55');tail.addColorStop(1,'white');
    g.fillStyle=tail;g.shadowBlur=6;g.shadowColor='#69bcff';
    g.beginPath();g.moveTo(0,12);g.lineTo(320,9.5);g.lineTo(320,14.5);g.fill();
  });
  function meteor(i,count){
    const s=.68+random()*.94;
    const px=width*(i+.22+random()*.55)/count;
    return {x:px,y:height*(.09+random()*.56),s};
  }
  function resize(){
    const w=sky.clientWidth,h=sky.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(3500000/(w*h)));
    sky.width=Math.round(w*ratio);sky.height=Math.round(h*ratio);
    ctx.setTransform(sky.width/w,0,0,sky.height/h,0,0);
    if(width&&height){
      for(const q of stars.concat(meteors)){q.x*=w/width;q.y*=h/height}
    }
    width=w;height=h;
    const area=Math.min(2.6,Math.max(.5,w*h/920000));
    const total=Math.round(90*area),count=w<680?2:w<1800?3:4;
    stars.length=Math.min(stars.length,total);
    while(stars.length<total){
      const large=stars.length%6===0;
      const speed=large?2:1;
      stars.push({large,x:random()*w,y:random()*h,size:large?9+random()*11:3+random()*4.6,
        dx:(random()-.5)*4*speed,dy:(2+random()*6)*speed*.7,phase:random()*6.28,rate:.6+random()*2.4});
    }
    meteors.length=Math.min(meteors.length,count);
    while(meteors.length<count)meteors.push(meteor(meteors.length,count));
  }
  function paint(time){
    frame=requestAnimationFrame(paint);
    const step=1000/60;
    if(time<next-.5)return;
    next=Math.max(next+step,time);
    const dt=Math.min(.05,(time-last)*.001);last=time;
    clock+=dt;
    x+=(targetX-x)*dt*3;y+=(targetY-y)*dt*3;
    ctx.clearRect(0,0,width,height);
    ctx.globalCompositeOperation='lighter';
    for(const q of stars){
      q.x+=q.dx*dt;q.y-=q.dy*dt;
      if(q.y<-18){q.y=height+18;q.x=random()*width}
      if(q.x<-18)q.x=width+18;
      if(q.x>width+18)q.x=-18;
      const depth=q.large?20:10,s=q.size,px=q.x-x*depth,py=q.y-y*depth;
      const a=q.large ? .36+.26*Math.sin(clock*.7+q.phase):.3+.7*Math.abs(Math.sin(clock*q.rate+q.phase))**3;
      ctx.globalAlpha=a;
      ctx.drawImage(q.large?haze:dot,px-s/2,py-s/2,s,s);
      if(!q.large&&s>5&&a>.94){
        ctx.globalAlpha=(a-.94)*9;
        ctx.drawImage(haze,px-13,py-13,26,26);
      }
    }
    for(const q of meteors){
      q.x+=235*q.s*dt;q.y+=72*q.s*dt;
      if(q.x>width+155||q.y>height+60){
        q.x=-20-random()*width*.32;q.y=random()*height*.63;q.s=.68+random()*.94;
      }
      const len=Math.min(84*q.s,width*.29);
      ctx.save();ctx.translate(q.x-x*30,q.y-y*30);ctx.rotate(.298);
      ctx.globalAlpha=.84;ctx.drawImage(trail,-len,-4,len,8);
      ctx.drawImage(haze,-10,-10,20,20);ctx.drawImage(dot,-3,-3,6,6);ctx.restore();
    }
  }
  function sync(){
    cancelAnimationFrame(frame);frame=0;
    if(document.hidden||paused)return;
    resize();next=last=performance.now();frame=requestAnimationFrame(paint);
  }
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!frame)return;
    targetX=e.clientX/width-.5;targetY=e.clientY/height-.5;
  },{passive:true});
  new ResizeObserver(()=>{if(frame)resize()}).observe(sky);
  document.addEventListener('visibilitychange',sync);
  applyMotion();
})();
