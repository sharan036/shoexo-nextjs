import { slides, clampIndex } from './hero-data.mjs';
const EASE_IN='cubic-bezier(.45,0,.55,1)', EASE_OUT='cubic-bezier(.22,1,.36,1)', SPRING='cubic-bezier(.34,1.56,.64,1)';
export function mountHero(root, onSlideChange = () => {}) {
  if (!root) return () => {};
  const find=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
  const picker=find('.shoe-hero-picker'),rail=find('.shoe-hero-rail'),track=find('.shoe-hero-track'),pill=find('.shoe-hero-pill'),thumbs=all('[data-thumb]'),shoes=all('[data-shoe]'),prev=find('[data-prev]'),next=find('[data-next]'),status=find('[role=status]'),float=find('.shoe-hero-float'),shadow=find('.shoe-hero-shadow');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width:821px) and (min-aspect-ratio:1/1)'),fine=matchMedia('(pointer:fine)');
  const listeners=[],animations=new Set();
  let active=0,requested=0,busy=false,destroyed=false,hovered=fine.matches&&root.matches(':hover'),keyboardFocused=false,ready=false,visible=true,autoTimer,wheelTimer,pendingDir=0,lastStep=-Infinity,lastWheel=0,lastDirection=0,lastAmplitude=0,armed=true,history=[],frame,introStart=0,tx=0,ty=0,mx=0,my=0,touchStart,pillX=0,pillAnim;
  function on(el,event,fn,opts){el.addEventListener(event,fn,opts);listeners.push(()=>el.removeEventListener(event,fn,opts));}
  function animate(el,frames,options){if(destroyed||reduced.matches||!el?.animate)return Promise.resolve();const a=el.animate(frames,{fill:'backwards',...options});animations.add(a);return a.finished.catch(()=>{}).finally(()=>animations.delete(a));}
  function pauseAuto(){clearTimeout(autoTimer);autoTimer=undefined;}
  function refreshAuto(){
    pauseAuto();
    if(destroyed||!ready||hovered||keyboardFocused||touchStart||!visible||document.hidden||reduced.matches)return;
    autoTimer=setTimeout(()=>{
      autoTimer=undefined;
      if(!busy)go((active+1)%slides.length);
      refreshAuto();
    },4200);
  }
  function setTheme(i){const s=slides[i];for(const [key,value] of Object.entries({'--hero-a':s.bgA,'--hero-b':s.bgB,'--hero-deep':s.bgDeep,'--hero-glow':s.glow,'--hero-ink':s.ink}))root.style.setProperty(key,value);}
  function layoutSelector(index,motion=true){const thumb=thumbs[index];if(!thumb)return;const view=Math.max(0,rail.clientWidth-12),center=thumb.offsetLeft+thumb.offsetWidth/2,offset=Math.max(0,Math.min(center-view/2,track.offsetWidth-view)),x=thumb.offsetLeft;const from=getComputedStyle(pill).transform;pillAnim?.cancel();pill.style.transform=`translateX(${x}px)`;if(motion&&!reduced.matches&&Math.abs(x-pillX)>.5&&pill.animate){pillAnim=pill.animate([{transform:from==='none'?'translateX(0)':from},{transform:`translateX(${x}px)`}],{duration:750,easing:EASE_OUT});const a=pillAnim;a.finished.catch(()=>{}).finally(()=>{if(pillAnim===a)pillAnim=null;});}pillX=x;if(!motion)track.style.transition='none';track.style.transform=`translateX(${-offset}px)`;if(!motion){track.getBoundingClientRect();track.style.removeProperty('transition');}}
  function selection(i,motion=true){thumbs.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));prev.disabled=i===0;next.disabled=i===slides.length-1;status.textContent=slides[i].name;layoutSelector(i,motion);}
  function instant(i){shoes.forEach((el,n)=>el.hidden=n!==i);active=requested=i;setTheme(i);selection(i,false);onSlideChange(i);}
  async function switchTo(i){if(destroyed||i===active)return;if(reduced.matches){instant(i);return;}busy=true;const old=active,dir=i>old?1:-1;active=i;setTheme(i);selection(i);const oldS=shoes[old],newS=shoes[i];
    const shoeSwap=(async()=>{await animate(oldS,[{transform:'translateX(0) rotate(0)',opacity:1},{transform:`translateX(${-dir*34}%) rotate(${-dir*7}deg)`,opacity:0}],{duration:380,easing:EASE_IN,fill:'forwards'});if(destroyed)return;oldS.hidden=true;oldS.getAnimations().forEach(a=>a.cancel());newS.hidden=false;onSlideChange(i);await animate(newS,[{transform:`translateX(${dir*34}%) rotate(${dir*7}deg)`,opacity:0},{transform:'translateX(0) rotate(0)',opacity:1}],{duration:820,easing:EASE_OUT});})();
    await Promise.all([shoeSwap,animate(shadow,[{opacity:1},{opacity:.35,offset:.45},{opacity:1}],{duration:1100,easing:'ease-in-out'})]);if(destroyed)return;busy=false;if(requested!==active)switchTo(requested);
  }
  function go(i){requested=clampIndex(i);if(!ready||busy)return;if(requested!==active)switchTo(requested);}
  function step(dir){go(requested+dir);}
  function wheelStep(dir){const now=performance.now();if(now-lastStep>=1200){lastStep=now;step(dir);return;}pendingDir=dir;if(!wheelTimer)wheelTimer=setTimeout(()=>{wheelTimer=null;lastStep=performance.now();step(pendingDir);pendingDir=0;},Math.max(0,1200-(now-lastStep)));}
  function wheel(e){if(!desktop.matches||e.ctrlKey)return;const delta=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(!delta)return;const dir=Math.sign(delta);refreshAuto();if((dir<0&&requested===0)||(dir>0&&requested===slides.length-1))return;e.preventDefault();const now=performance.now(),a=Math.abs(delta)*(e.deltaMode===1?33:e.deltaMode===2?innerHeight:1);if(now-lastWheel>180||dir!==lastDirection){history=[];armed=true;}if(lastAmplitude&&a<lastAmplitude*.97)armed=true;const avg=history.length?history.reduce((x,y)=>x+y,0)/history.length:0;const impulse=armed&&(!history.length||a>avg*1.35+2),sustained=history.length>=2&&a>=avg*.98&&a>=8&&now-lastStep>=1200;if(impulse||sustained){wheelStep(dir);armed=false;}history.push(a);if(history.length>4)history.shift();lastWheel=now;lastDirection=dir;lastAmplitude=a;}
  on(picker,'wheel',wheel,{passive:false});on(prev,'click',()=>{step(-1);refreshAuto();});on(next,'click',()=>{step(1);refreshAuto();});thumbs.forEach((el,i)=>on(el,'click',()=>{go(i);refreshAuto();}));
  on(root,'pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'){hovered=true;pauseAuto();}});
  on(root,'pointerleave',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'){hovered=false;refreshAuto();}});
  on(root,'pointerdown',()=>{keyboardFocused=false;refreshAuto();});
  on(root,'focusin',e=>{keyboardFocused=e.target.matches(':focus-visible');refreshAuto();});
  on(root,'focusout',e=>{keyboardFocused=!!e.relatedTarget&&root.contains(e.relatedTarget)&&e.relatedTarget.matches(':focus-visible');refreshAuto();});
  on(document,'visibilitychange',refreshAuto);
  on(picker,'keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();keyboardFocused=true;pauseAuto();step(e.key==='ArrowRight'?1:-1);}else if(e.key==='Home'||e.key==='End'){e.preventDefault();keyboardFocused=true;pauseAuto();go(e.key==='Home'?0:slides.length-1);}});
  on(picker,'touchstart',e=>{const t=e.changedTouches[0];touchStart={x:t.clientX,y:t.clientY};pauseAuto();},{passive:true});on(picker,'touchend',e=>{if(!touchStart)return;const t=e.changedTouches[0],dx=t.clientX-touchStart.x,dy=t.clientY-touchStart.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1);touchStart=null;refreshAuto();},{passive:true});on(picker,'touchcancel',()=>{touchStart=null;refreshAuto();});
  on(picker,'pointermove',e=>{if(!fine.matches||!desktop.matches)return;const r=picker.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));ty=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));});on(picker,'pointerleave',()=>{tx=ty=0;});
  function tick(t){if(destroyed)return;if(ready&&visible&&!reduced.matches&&!document.hidden){const bob=Math.sin((t-introStart)*2*Math.PI/4200),parallax=desktop.matches&&fine.matches;mx+=((parallax?tx:0)-mx)*.07;my+=((parallax?ty:0)-my)*.07;float.style.transform=`translate3d(${mx*8}px,${bob*-7}px,0) rotateY(${mx*9}deg) rotateX(${-my*5}deg)`;shadow.style.scale=`${1+bob*.05} 1`;}frame=requestAnimationFrame(tick);}
  const observer=new ResizeObserver(()=>layoutSelector(active,false));observer.observe(rail);const visibility=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refreshAuto();},{threshold:.2});visibility.observe(root);
  on(reduced,'change',()=>{if(!reduced.matches){refreshAuto();return;}pauseAuto();animations.forEach(a=>a.cancel());pillAnim?.cancel();float.style.transform='';shadow.style.scale='';if(!busy&&ready)instant(requested);});
  instant(0);
  async function intro(){if(!reduced.matches){const initial=shoes[0].querySelector('img');root.classList.add('shoe-hero-loading');await Promise.race([Promise.allSettled([document.fonts?.ready,initial.decode?.()]),new Promise(r=>setTimeout(r,2500))]);if(destroyed)return;root.classList.remove('shoe-hero-loading');if(!reduced.matches){const jobs=[];jobs.push(animate(shoes[0],[{opacity:0,transform:'translateY(-14%) scale(.94) rotate(-4deg)'},{opacity:1,offset:.35},{transform:'translateY(1.2%) scale(1.005) rotate(.4deg)',offset:.72},{opacity:1,transform:'none'}],{duration:1500,delay:380,easing:'cubic-bezier(.33,1,.68,1)'}));jobs.push(animate(shadow,[{opacity:0,transform:'scale(.5,.6)'},{opacity:1,transform:'none'}],{duration:1300,delay:520,easing:EASE_OUT}));jobs.push(animate(find('.shoe-hero-copy'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:800,delay:650,easing:EASE_OUT}));[prev,...thumbs,next].forEach((el,k)=>jobs.push(animate(el.matches('[data-thumb]')?el.querySelector('.shoe-hero-disc'):el,[{opacity:0,scale:'.55'},{opacity:1,scale:'1'}],{duration:700,delay:760+k*55,easing:SPRING})));jobs.push(animate(pill,[{opacity:0},{opacity:1}],{duration:700,delay:980,easing:EASE_OUT}));await Promise.all(jobs);}}if(destroyed)return;ready=true;introStart=performance.now();if(requested!==active)switchTo(requested);refreshAuto();}
  intro();frame=requestAnimationFrame(tick);
  return()=>{destroyed=true;root.classList.remove('shoe-hero-loading');pauseAuto();clearTimeout(wheelTimer);cancelAnimationFrame(frame);observer.disconnect();visibility.disconnect();listeners.forEach(fn=>fn());animations.forEach(a=>a.cancel());root.getAnimations({subtree:true}).forEach(a=>a.cancel());pillAnim?.cancel();};
}
