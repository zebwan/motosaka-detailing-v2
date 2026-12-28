(function(){
'use strict';
var root=document.documentElement,$=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
if(!window.gsap||!window.ScrollTrigger||!window.SplitText||!window.DrawSVGPlugin){root.classList.remove('js');return}
gsap.registerPlugin(ScrollTrigger,SplitText,DrawSVGPlugin);ScrollTrigger.config({ignoreMobileResize:true});
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(hover: none), (pointer: coarse)').matches,rnd=gsap.utils.random;
var LOADER_SPEED=4.2; // 1 = the reference pace (about 5s). 4.2 = about 1.5s so visitors reach the booking button sooner
history.scrollRestoration='manual';

/* ---------- smooth scroll ---------- */
var lenis=null;
if(!calm&&window.Lenis){lenis=new Lenis({duration:touch?1.1:1.7,wheelMultiplier:.9,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))}});window.lenis=lenis;
  lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
function go(el){if(!el)return;if(lenis)lenis.scrollTo(el===document.body?0:el,{duration:1.4});else el.scrollIntoView()}
$$('a[href^="#"]').forEach(function(a){if(a.classList.contains('skip'))return;a.addEventListener('click',function(e){var id=a.getAttribute('href');e.preventDefault();if(menuOpen)toggleMenu(false);go(id==='#top'?document.body:$(id))})});

/* ---------- helpers ---------- */
function lines(el){var s=new SplitText(el,{type:'lines'});s.lines.forEach(function(l){var m=document.createElement('span');m.className='lm';l.parentNode.insertBefore(m,l);m.appendChild(l)});gsap.set(s.lines,{yPercent:118,opacity:0});return s}
function pillIn(tl,p,at){tl.fromTo(p,{opacity:0,scale:.4,y:20},{opacity:1,scale:1,y:0,duration:.55,ease:'back.out(2.5)'},at).fromTo($('.pill-t',p),{yPercent:105,opacity:0},{yPercent:0,opacity:1,duration:.5,ease:'back.out(1.6)'},at+.15)}
function pop(chars,o){chars.forEach(function(c,i){gsap.to(c,{scale:1.14,rotation:rnd(-7,7),textShadow:'.4px .4px 0 currentColor,-.4px -.4px 0 currentColor',duration:.38,delay:i*.035,ease:'back.out(1.8)',overwrite:'auto',onComplete:function(){gsap.to(c,{scale:1,rotation:0,textShadow:'0 0 0 rgba(0,0,0,0)',duration:.5,ease:'power2.out',overwrite:'auto'})}})})}
function unpop(chars){gsap.to(chars,{scale:1,rotation:0,textShadow:'0 0 0 rgba(0,0,0,0)',duration:.35,stagger:.018,ease:'power2.out',overwrite:'auto'})}
function letters(el){var t=el.textContent;el.setAttribute('aria-label',t);el.innerHTML=t.split('').map(function(c){return c===' '?'&nbsp;':'<span class="fch" aria-hidden="true">'+c.replace('&','&amp;')+'</span>'}).join('');var ch=$$('.fch',el);var host=el.closest('a')||el;host.addEventListener('mouseenter',function(){pop(ch)});host.addEventListener('mouseleave',function(){unpop(ch)});return ch}

/* ---------- header ---------- */
$$('.np').forEach(function(b){var p=$('path',b),t=$('span',b);gsap.set(p,{drawSVG:'0%',strokeWidth:0});var tl=gsap.timeline({paused:true}).to(p,{drawSVG:'100%',strokeWidth:42,duration:.5,ease:'power1.inOut'},0).to(t,{color:'#fff',duration:.3},.15);b.addEventListener('mouseenter',function(){tl.timeScale(1).play()});b.addEventListener('mouseleave',function(){tl.timeScale(1.4).reverse()})});
$$('.cta').forEach(function(b){if(touch)return;var t=$('.cta-t',b),a=$('.cta-a',b),ar=$('.ar',b),f=$('.cta-fill',b),loop;
  b.addEventListener('mouseenter',function(){b.classList.add('is-h');gsap.to(f,{scale:12,duration:.55,ease:'power2.out',overwrite:'auto'});loop&&loop.kill();loop=gsap.timeline({repeat:-1,repeatDelay:.2}).to(ar,{rotation:-25,duration:.22,ease:'power2.out',transformOrigin:'50% 50%'}).to(ar,{rotation:0,duration:.4,ease:'back.out(2.5)'})});
  b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),x=e.clientX-(r.left-gsap.getProperty(b,'x')+r.width/2),y=e.clientY-(r.top-gsap.getProperty(b,'y')+r.height/2);gsap.to(b,{x:x*.35,y:y*.35,duration:.3,ease:'power2.out',overwrite:'auto'});gsap.to([t,a],{x:x*.15,y:y*.15,duration:.3,ease:'power2.out',overwrite:'auto'})});
  b.addEventListener('mouseleave',function(){b.classList.remove('is-h');loop&&loop.kill();gsap.to(ar,{rotation:0,duration:.35});gsap.to([b,t,a],{x:0,y:0,duration:.8,ease:'elastic.out(1.1,.4)',overwrite:'auto'});gsap.to(f,{scale:1,duration:.45,ease:'power2.out',overwrite:'auto'})})});
var nav=$('.nav'),foot=$('.ft'),bar=$('.bar'),darks=$$('.deckbg,.ft'),shown=false;
function navTone(){var y=nav.offsetHeight/2;nav.classList.toggle('dk',darks.some(function(d){var r=d.getBoundingClientRect();return r.top<y&&r.bottom>y}));var f=foot.getBoundingClientRect().top;nav.classList.toggle('up',f<nav.offsetHeight*1.4);bar.classList.toggle('in',scrollY>innerHeight*.75&&f>innerHeight*.75&&!menuOpen&&!shown)}
addEventListener('scroll',navTone,{passive:true});

/* phone menu */
var ham=$('.ham'),menu=$('#menu'),menuOpen=false,mItems=$$('.menu>*'),h1p=$('.h1p'),h2p=$('.h2p');
gsap.set(h1p,{drawSVG:'0% 46%'});gsap.set(h2p,{drawSVG:'0%',strokeWidth:0});
var icon=gsap.timeline({paused:true}).to(h1p,{drawSVG:'66% 100%',duration:.85,ease:'power2.inOut'},0).to(h2p,{strokeWidth:2.4,duration:.12},.1).to(h2p,{drawSVG:'100%',duration:.6,ease:'power2.out'},.2).to('.ham svg',{rotation:45,duration:.85,ease:'power3.inOut',transformOrigin:'50% 50%'},0),mtl;
function toggleMenu(o){if(o===menuOpen)return;menuOpen=o;navTone();ham.setAttribute('aria-expanded',o);ham.setAttribute('aria-label',o?'Close menu':'Open menu');menu.inert=!o;menu.setAttribute('aria-hidden',!o);mtl&&mtl.kill();
  if(o){icon.play();lenis&&lenis.stop();mtl=gsap.timeline().set(menu,{visibility:'visible'}).to(menu,{opacity:1,duration:.4,ease:'power2.out'},0);mItems.forEach(function(m,i){mtl.fromTo(m,{opacity:0,x:-35,y:50,scale:.4,rotation:rnd(-10,10)},{opacity:1,x:0,y:0,scale:1,rotation:0,duration:.75,ease:'back.out(2.2)'},.15+i*.09)})}
  else{icon.reverse();lenis&&lenis.start();mtl=gsap.timeline().to(mItems,{opacity:0,y:20,scale:.8,duration:.25,stagger:.04,ease:'power2.in'},0).to(menu,{opacity:0,duration:.3,ease:'power2.inOut'},.1).set(menu,{visibility:'hidden'})}}
ham.addEventListener('click',function(){toggleMenu(!menuOpen)});
addEventListener('resize',function(){if(menuOpen&&innerWidth>767)toggleMenu(false)});

/* heading shadow follows the cursor */
if(!touch)$$('.sh').forEach(function(z){var w=$('.hw',z),s=$('.h2s',z);z.addEventListener('pointermove',function(e){var r=w.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,k=Math.min(1,Math.max(.25,Math.hypot(x,y)/(Math.max(r.width,r.height)/2)))*4,a=Math.atan2(y,x);gsap.to(s,{x:Math.cos(a)*k,y:Math.sin(a)*k,duration:.2,ease:'power1.out',overwrite:'auto'})});z.addEventListener('pointerleave',function(){gsap.to(s,{x:0,y:0,duration:.6,ease:'elastic.out(1.1,.4)',overwrite:'auto'})})});

/* ---------- videos only load and run while on screen ---------- */
var vio=new IntersectionObserver(function(es){es.forEach(function(n){var v=n.target;if(n.isIntersecting){if(!v.src){v.src=v.dataset.src}if(!calm){var p=v.play();p&&p.catch(function(){})}}else if(v.src)v.pause()})},{rootMargin:'10% 10%'});

function start(){
  /* ---------- hero ---------- */
  var htl=gsap.timeline({paused:true}).timeScale(.75),h1=lines($('.h1')),n=h1.lines.length*.12+.5;
  htl.to(h1.lines,{yPercent:0,opacity:1,duration:.85,stagger:.12,ease:'back.out(1.4)'},0);
  ['.p1','.p2','.p3'].forEach(function(p,i){pillIn(htl,$(p),n*(.25+i*.25))});
  $$('.hl path,.hr path').forEach(function(p,i){gsap.set(p,{drawSVG:'0%',strokeWidth:0});htl.to(p,{drawSVG:'100%',strokeWidth:20,duration:.9,ease:'power2.out'},n*.35+i*.15)});
  htl.fromTo('.hcta .cta',{opacity:0,scale:.4,y:20},{opacity:1,scale:1,y:0,duration:.55,ease:'back.out(2.5)'},n*.8);
  // bikes roll in from each side, then the front dips and settles like a fork under braking
  [['.ba',-1],['.bb',1]].forEach(function(b,i){var at=n*.3+i*.14,q=$(b[0]+' .bk-in');htl.fromTo(b[0],{x:function(){return b[1]*innerWidth*.62},opacity:1},{x:0,duration:1.25,ease:'power3.out'},at).fromTo(q,{rotation:0},{rotation:-1.6*b[1],duration:.42,ease:'power2.out'},at+.5).to(q,{rotation:0,duration:1.1,ease:'elastic.out(1.1,.38)'},at+.92)});
  htl.add(function(){$('.stage').classList.add('go')});
  if(!calm){gsap.to('.ba',{xPercent:-9,ease:'none',scrollTrigger:{trigger:'.stage',start:'top 45%',end:'bottom top',scrub:.6}});gsap.to('.bb',{xPercent:9,ease:'none',scrollTrigger:{trigger:'.stage',start:'top 45%',end:'bottom top',scrub:.6}})}
  // ribbon
  var ru=$('.ru').getComputedTextLength();gsap.fromTo('.rib textPath',{attr:{startOffset:0}},{attr:{startOffset:-ru},duration:ru/75,ease:'none',repeat:-1});
  gsap.set(['.rb','.rm'],{drawSVG:'100% 100%'});gsap.to(['.rb','.rm'],{drawSVG:'0% 100%',duration:1.3,ease:'power2.out',delay:innerWidth<991?.3:0,scrollTrigger:{trigger:'.rib',start:'top 88%',once:true}});

  /* ---------- about, letter by letter ---------- */
  var ab=new SplitText('.abt',{type:'words,chars',charsClass:'ch1'}).chars,W=innerWidth;
  gsap.set(ab,{color:'rgba(10,10,10,.2)'});gsap.set('.a1,.a2,.a3',{opacity:0,scale:.6,y:24});
  var at=gsap.timeline({scrollTrigger:{trigger:'.abw',start:'top top',end:function(){return '+='+(innerWidth<480?1150:innerWidth<992?1550:2200)},pin:true,scrub:W<992?.6:.8,anticipatePin:1,invalidateOnRefresh:true}});
  ab.forEach(function(c,i){var t=i/ab.length*85;at.to(c,{color:'#0a0a0a',scale:1.12,rotation:rnd(-4,4),textShadow:'.6px .6px 0 #0a0a0a,-.6px -.6px 0 #0a0a0a,.6px -.6px 0 #0a0a0a,-.6px .6px 0 #0a0a0a',duration:3.5,ease:'power1.out'},t).to(c,{scale:1,rotation:0,textShadow:'0 0 0 rgba(10,10,10,0),0 0 0 rgba(10,10,10,0),0 0 0 rgba(10,10,10,0),0 0 0 rgba(10,10,10,0)',duration:3.5,ease:'power1.inOut'},t+3.5)});
  [['.a1',35],['.a2',72],['.a3',93]].forEach(function(p){at.to(p[0],{opacity:1,scale:1,y:0,duration:6,ease:'back.out(2)'},p[1])});

  /* ---------- moving strip ---------- */
  (function(){var tr=$('.track'),base=$$('.slide',tr),sets=Math.max(3,Math.ceil(innerWidth*3.5/(base[0].offsetWidth*base.length)));
    for(var s=1;s<sets;s++)base.forEach(function(b){var c=b.cloneNode(true);c.setAttribute('aria-hidden','true');$$('img',c).forEach(function(i){i.alt=''});tr.appendChild(c)});
    if(calm)return;var all=$$('.slide',tr),setW=0,x=0,dir=-1,cur=-1,boost=0,mult=1.6,spd=1.5*mult,vis=false,w=0,xs=[],sw=0;
    function m(){setW=all[base.length].offsetLeft-all[0].offsetLeft;xs=all.map(function(s){return s.offsetLeft});sw=all[0].offsetWidth;w=tr.parentNode.offsetWidth}m();addEventListener('resize',m);
    ScrollTrigger.create({trigger:document.body,start:0,end:'max',onUpdate:function(st){dir=st.direction===1?-1:1;boost=Math.min(Math.abs(st.getVelocity())/220,10*mult)*dir}});
    new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(tr.parentNode);
    gsap.ticker.add(function(t,dt){var k=Math.min(dt,50)/16.667;cur+=(dir-cur)*(1-Math.pow(.94,k));boost*=Math.pow(.92,k);if(!vis)return;x+=(spd*cur+boost)*k;while(x<=-setW)x+=setW;while(x>0)x-=setW;tr.style.transform='translate3d('+x+'px,0,0)';for(var i=0;i<all.length;i++){var c=xs[i]+x+sw/2;if(c<-sw||c>w+sw)continue;all[i].style.transform='scale('+(.95+.05*Math.min(1,Math.abs(c-w/2)/(w*.45)))+')'}})})();

  /* ---------- package cards ---------- */
  $$('.card').forEach(function(card,i){var inn=$('.card-in',card),z=i%2?1:-1;
    if(!calm){gsap.set(card,{clipPath:'inset(42.5% 42.5% 42.5% 42.5% round 36px)'});gsap.set(inn,{scale:1.45,rotationX:25,rotationY:16*z,rotation:4*z,transformPerspective:800});
      gsap.timeline({scrollTrigger:{trigger:card.parentNode,start:'top 85%',toggleActions:'play none none reverse'}}).to(card,{clipPath:'inset(0% 0% 0% 0% round 0px)',duration:1.25,ease:'power3.out'},0).to(inn,{scale:1,rotationX:0,rotationY:0,rotation:0,duration:1.25,ease:'power3.out'},0)}
    var c=$('.br-c',card),m=$('.br-m',card),a=$('.ar',card);gsap.set([c,m],{drawSVG:'0%',strokeWidth:0});
    var tl=gsap.timeline({paused:true,defaults:{ease:'power1.inOut'}}).to(c,{drawSVG:'100%',strokeWidth:1200,duration:.95},0).to(m,{drawSVG:'100%',strokeWidth:1200,duration:1.05},.35).to(a,{rotation:-45,duration:.28,ease:'power2.out',transformOrigin:'50% 50%'},0).to(a,{rotation:0,duration:.65,ease:'elastic.out(1.15,.35)'},.28);
    if(touch)ScrollTrigger.create({trigger:card,start:'top 22%',end:'bottom 22%',onEnter:function(){tl.timeScale(1).play()},onEnterBack:function(){tl.timeScale(1.3).reverse()},onLeaveBack:function(){tl.timeScale(1.3).reverse()}});
    else{card.addEventListener('mouseenter',function(){tl.timeScale(1).play()});card.addEventListener('mouseleave',function(){tl.timeScale(1.3).reverse()});card.addEventListener('focus',function(){if(card.matches(':focus-visible'))tl.timeScale(1).play()});card.addEventListener('blur',function(){tl.timeScale(1.3).reverse()})}});
  var el=lines($('.endt')),et=gsap.timeline({scrollTrigger:{trigger:'.end',start:'top 80%'}}).timeScale(.75),en=el.lines.length*.12+.5;
  et.to(el.lines,{yPercent:0,opacity:1,duration:.85,stagger:.12,ease:'back.out(1.4)'},0);['.e1','.e2','.e3'].forEach(function(p,i){pillIn(et,$(p),.2+i/3*en*.7)});et.fromTo('.end .cta',{opacity:0,scale:.4,y:20},{opacity:1,scale:1,y:0,duration:.55,ease:'back.out(2.5)'},en+.15);

  /* ---------- services line ---------- */
  gsap.set('.sp1',{drawSVG:'0%'});var L=$$('.layer'),st=gsap.timeline({scrollTrigger:{trigger:'.sv',start:'top 70%',end:'bottom 70%',scrub:1.2,invalidateOnRefresh:true}});
  st.to('.sp1',{drawSVG:'100%',ease:'none',duration:1},0);
  L.forEach(function(l,i){var s=$('.si',l),n=$('.sn',l),t=Math.max(0,i/(L.length-1)-.04);st.fromTo(s,{width:0,scale:0,opacity:0},{width:function(){s.style.width='';var w=parseFloat(getComputedStyle(s).width);return w},scale:1,opacity:1,duration:.14,ease:'back.out(3.5)'},t).fromTo(n,{scale:0,opacity:0,rotation:5},{scale:1,opacity:1,rotation:0,duration:.14,ease:'back.out(3.5)'},t+.02)});

  /* ---------- questions ---------- */
  var fq=$$('.fq'),open=null,wOpen=function(){return innerWidth>=992?'50%':'75%'};
  function setF(f,o,now){var q=$('.q',f),a=$('.ab',f),p=$('.an',f),l=$('.fl',f),d=now?0:1;f.classList.add('on');q.setAttribute('aria-expanded',o);gsap.killTweensOf([q,a,p,l]);
    if(o){var h=a.style.height;gsap.set(a,{visibility:'visible',height:'auto'});gsap.timeline().to(q,{width:wOpen(),borderColor:'#0a0a0a',duration:.45*d,ease:'power2.out'},0).fromTo(a,{height:0,scale:now?1:0},{height:'auto',scale:1,opacity:1,duration:.5*d,ease:'back.out(1.6)'},.05*d).fromTo(l,{scale:0},{scale:1,duration:.45*d,ease:'back.out(2)'},.15*d).fromTo(p,{opacity:now?1:.0,y:now?0:20},{opacity:1,y:0,duration:.4*d,ease:'power2.out'},.2*d);}
    else gsap.timeline({onComplete:function(){f.classList.remove('on');ScrollTrigger.refresh()}}).to(p,{opacity:0,y:15,duration:.22*d,ease:'power2.in'},0).to(l,{scale:0,duration:.25*d,ease:'power2.in'},.12*d).to(a,{scale:0,height:0,opacity:0,duration:.4*d,ease:'power2.inOut'},.15*d).to(q,{width:'100%',borderColor:'rgba(10,10,10,0)',duration:.45*d,ease:'power2.out'},.18*d)}
  fq.forEach(function(f,i){if(!i){setF(f,true,true);open=f}$('.q',f).addEventListener('click',function(){if(f===open)return;open&&setF(open,false);setF(f,true);open=f})});
  addEventListener('resize',function(){open&&gsap.set($('.q',open),{width:wOpen()})});
  if(!calm)gsap.to('.cat',{rotation:4,y:-6,duration:1.9,ease:'sine.inOut',yoyo:true,repeat:-1});

  /* ---------- footer ---------- */
  var fh=lines($('.fth'));gsap.to(fh.lines,{yPercent:0,opacity:1,duration:.8,stagger:.1,ease:'back.out(1.6)',scrollTrigger:{trigger:'.ft',start:'top 80%'}});
  var fl=$('.flogo'),done=false;if(!calm){gsap.set(fl,{scaleY:.15});var settle=function(){if(done)return;done=true;gsap.to(fl,{scaleY:1,duration:1.4,ease:'elastic.out(1.2,.35)',overwrite:true})};
    ScrollTrigger.create({trigger:'.ft',start:'top bottom',end:'max',onUpdate:function(s){if(s.progress>=.9)return settle();done=false;var k=s.direction===1?.15+s.progress*1.15+Math.min(Math.abs(s.getVelocity())/1500,.25):.15+s.progress*.95;gsap.to(fl,{scaleY:Math.max(.15,Math.min(k,1.4)),duration:.1,ease:'power1.out',overwrite:true})},onLeave:settle,onLeaveBack:function(){done=false;gsap.to(fl,{scaleY:.15,duration:.25,overwrite:true})}})}
  $$('.fla').forEach(letters);$$('.so span').forEach(letters);
  $$('video[data-src]').forEach(function(v){vio.observe(v)});navTone();ScrollTrigger.refresh();
  return htl;
}

/* ---------- review cards ---------- */
(function(){var bg=$('.deckbg'),cs=$$('.tc'),N=cs.length,cur=0,busy=false,rot=[-7.5,6.8,-5.5,8.2,-8.5,5.6,-6.4,7.4].slice(0,N),tk=$('.ticks'),ar=$('.narr');
  cs.forEach(function(c,i){tk.appendChild(document.createElement('i'));gsap.set(c,{rotation:i?rot[i]:0,zIndex:N-i})});
  function ticks(i){var v=innerWidth<480;$$('i',tk).forEach(function(t,k){var o={opacity:k===i?1:.35,duration:.35,ease:'power2.out'};o[v?'height':'width']=k===i?34:14;gsap.to(t,o)})}ticks(0);
  function order(){cs.forEach(function(c,i){c.style.zIndex=N-(i-cur+N)%N;c.setAttribute('aria-hidden',i!==cur);if(i!==cur)gsap.to(c,{rotation:rot[i],duration:.35,ease:'power2.out'})})}order();
  function next(){if(busy)return;busy=true;var o=cur,n=(cur+1)%N,c=cs[o];gsap.to(cs[n],{rotation:0,duration:.35,ease:'power2.out'});gsap.to(c,{yPercent:-140,rotation:rot[o]+(o%2?-9:9),duration:.38,ease:'power2.inOut',onComplete:function(){cur=n;order();c.style.zIndex=1;gsap.to(c,{yPercent:0,rotation:rot[o],duration:.38,ease:'power2.out',onComplete:function(){busy=false}})}});ticks(n)}
  function prev(){if(busy)return;busy=true;var p=(cur-1+N)%N,c=cs[p];gsap.to(cs[cur],{rotation:rot[cur],duration:.35,ease:'power2.out'});gsap.to(c,{yPercent:120,rotation:rot[p]+(p%2?-8:8),duration:.38,ease:'power2.inOut',onComplete:function(){cur=p;order();c.style.zIndex=N+5;gsap.to(c,{yPercent:0,rotation:0,duration:.38,ease:'power2.out',onComplete:function(){busy=false}})}});ticks(p)}
  var sx,sy,sw=false;bg.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;sw=false},{passive:true});
  bg.addEventListener('touchend',function(e){var x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(x),Math.abs(y))<30)return;sw=true;(Math.abs(y)>Math.abs(x)?y<0:x<0)?next():prev();setTimeout(function(){sw=false},400)},{passive:true});
  bg.addEventListener('click',function(e){if(sw)return;var r=bg.getBoundingClientRect();e.clientY-r.top<r.height/2?next():prev()});
  bg.addEventListener('keydown',function(e){if(/ArrowUp|ArrowRight/.test(e.key)){e.preventDefault();next()}if(/ArrowDown|ArrowLeft/.test(e.key)){e.preventDefault();prev()}});
  if(!touch){gsap.set(ar,{xPercent:-50,yPercent:-50,scale:0});var qx=gsap.quickTo(ar,'x',{duration:.15,ease:'power2.out'}),qy=gsap.quickTo(ar,'y',{duration:.15,ease:'power2.out'}),d=0;
    bg.addEventListener('mouseenter',function(e){var r=bg.getBoundingClientRect();gsap.set(ar,{x:e.clientX-r.left,y:e.clientY-r.top});gsap.to(ar,{scale:1,opacity:1,duration:.3,ease:'back.out(2)',overwrite:'auto'})});
    bg.addEventListener('mousemove',function(e){var r=bg.getBoundingClientRect(),y=e.clientY-r.top,t=y<r.height/2?0:180;qx(e.clientX-r.left);qy(y);if(t!==d){d=t;gsap.to($('svg',ar),{rotation:t,duration:.25,ease:'power2.out'})}});
    bg.addEventListener('mouseleave',function(){gsap.to(ar,{scale:0,opacity:0,duration:.2,ease:'power2.in',overwrite:'auto'})})}
})();

/* ---------- booking screen ---------- */
var ct=$('#book'),PK=JSON.parse($('#pk').textContent),form=$('.cf'),inc=$('.inc'),otl,last,wp=$('.ctw path');
var hc=new SplitText($$('.ch>span'),{type:'words,chars',charsClass:'cc'}).chars,parts=$$('.cs,.ff,.f,.cfs');gsap.set(wp,{drawSVG:'0%'});
function include(){var k=PK[(form.elements.package.value)||''],h=inc.offsetHeight;inc.innerHTML=k?'<p>'+k.p+', '+k.t+'. '+k.i.join('. ')+'.</p>':'';gsap.fromTo(inc,{height:h},{height:'auto',duration:.45,ease:'power2.out'});if(k)gsap.fromTo(inc.firstChild,{opacity:0,y:12},{opacity:1,y:0,duration:.4,delay:.08})}
$$('[name=package]').forEach(function(r){r.addEventListener('change',include)});
function book(k){if(shown)return;shown=true;last=document.activeElement;if(menuOpen)toggleMenu(false);var r=form.querySelector('[value="'+(PK[k]?k:'unsure')+'"]');if(PK[k]||!last||!last.closest||last.closest('.card')){r.checked=true}include();
  ct.inert=false;ct.setAttribute('aria-hidden','false');lenis&&lenis.stop();root.style.overflow='hidden';navTone();$('.cts').scrollTop=0;history.pushState({book:1},'');otl&&otl.kill();var s=.45;
  otl=gsap.timeline().set(ct,{visibility:'visible'}).set(['.ctn','.ctc','.ctf'],{opacity:1,y:0}).fromTo(wp,{drawSVG:'0%',strokeWidth:0},{drawSVG:'100%',strokeWidth:1600,duration:.9,ease:'power2.inOut'},0)
   .fromTo('.cln',{scale:0,opacity:0},{scale:1,opacity:1,duration:.65,ease:'back.out(2.2)'},s).fromTo('.cl',{opacity:0,scale:.4,y:20},{opacity:1,scale:1,y:0,duration:.7,ease:'back.out(2.5)'},s+.1).fromTo('.cl span',{opacity:0,y:15},{opacity:1,y:0,duration:.6,ease:'back.out(1.6)'},s+.22)
   .fromTo(parts,{opacity:0,y:26},{opacity:1,y:0,duration:.7,stagger:.07,ease:'back.out(1.5)'},s+.25).fromTo('.so',{opacity:0,scale:.4,y:20},{opacity:1,scale:1,y:0,duration:.7,stagger:.12,ease:'back.out(2.5)'},s+.45).fromTo('.cti',{opacity:0,scale:.8,rotation:rnd(-3,3)},{opacity:1,scale:1,rotation:0,duration:.75,ease:'back.out(1.8)'},s+.4);
  hc.forEach(function(c,i){var t=s+.15+i*.022;otl.fromTo(c,{opacity:0,scale:.5,rotation:0},{opacity:1,scale:1.1,rotation:rnd(-6,6),duration:.45,ease:'back.out(2)'},t).to(c,{scale:1,rotation:0,duration:.6,ease:'power2.out'},t+.45)});
  ct.style.visibility='visible';gsap.set('.cl',{opacity:.01});$('.cl').focus({preventScroll:true})}
function shut(fromPop){if(!shown)return;shown=false;if(!fromPop&&history.state&&history.state.book)history.back();otl&&otl.kill();ct.inert=true;ct.setAttribute('aria-hidden','true');root.style.overflow='';lenis&&lenis.start();navTone();
  otl=gsap.timeline().to(['.ctn','.ctc','.ctf'],{opacity:0,y:-15,duration:.3,ease:'power2.in'},0).to(wp,{drawSVG:'0%',strokeWidth:0,duration:.45,ease:'power2.in'},.1).set(ct,{visibility:'hidden'});last&&last.focus&&last.focus({preventScroll:true})}
addEventListener('popstate',function(){shut(true)});
$$('[data-book]').forEach(function(b){b.addEventListener('click',function(){book(b.dataset.book)})});$('.cl').addEventListener('click',function(){shut()});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(shown)shut();else if(menuOpen)toggleMenu(false)}
  if(e.key==='Tab'&&shown){var f=$$('button,a,input',ct).filter(function(x){return x.offsetParent}),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
$$('.f input[required]').forEach(function(i){i.addEventListener('input',function(){if(i.value.trim())i.closest('.f').classList.remove('bad')})});
form.addEventListener('submit',function(e){e.preventDefault();var bad=$$('input[required]',form).filter(function(i){var b=!i.value.trim();i.closest('.f').classList.toggle('bad',b);i.setAttribute('aria-invalid',b);return b});if(bad.length){bad[0].focus();gsap.fromTo(bad.map(function(i){return i.closest('.f')}),{x:-8},{x:0,duration:.6,ease:'elastic.out(1.2,.3)'});return}
  var v=form.elements,k=PK[v.package.value],m=['Hi Motosaka, I would like to book a detailing appointment.','','Name: '+v.name.value.trim(),'Motorcycle: '+v.bike.value.trim(),'Package: '+(k?k.n+' ('+k.p+')':'Not sure yet, please advise')];if(v.when.value.trim())m.push('Preferred day: '+v.when.value.trim());
  var u='https://wa.me/60124058765?text='+encodeURIComponent(m.join('\n'));window.__lastWa=u;window.open(u,'_blank','noopener')});

/* ---------- loader ---------- */
function reveal(h){h.play()}
function loader(h){var ld=$('.loader');if(calm){ld.style.display='none';h.progress(1);return}
  lenis&&lenis.stop();gsap.set('.ld-bg path',{drawSVG:'0% 100%'});gsap.set('.ld-tr',{drawSVG:'0% 0%',strokeWidth:0});
  var lp=$$('.ld-logo .let').sort(function(a,b){return a.getBBox().x-b.getBBox().x}),fo=$$('.ld-logo .foam'),ta=$$('.ld-logo .tag'),arc=$$('.ld-logo .arc');
  lp.concat(fo).forEach(function(p){var b=p.getBBox();gsap.set(p,{scale:0,rotation:rnd(-25,25),svgOrigin:(b.x+b.width/2)+' '+(b.y+b.height/2)})});gsap.set(arc,{opacity:0});gsap.set(ta,{opacity:0,y:60});gsap.set('.ld-logo',{visibility:'visible'});
  var t=gsap.timeline({delay:LOADER_SPEED>1?0:.25}).timeScale(1.25*LOADER_SPEED);
  t.to('.ld-tr',{strokeWidth:30,duration:1,ease:'power2.in'},0).to('.ld-tr',{drawSVG:'0% 12%',duration:.7,ease:'power2.in'},0).to('.ld-tr',{drawSVG:'45% 62%',duration:1.2,ease:'none'},.7).to('.ld-tr',{drawSVG:'0% 100%',duration:.9,ease:'power2.inOut'},1.9).to(arc,{opacity:1,duration:.3},2.6).to('.ld-tr',{opacity:0,duration:.3},2.75)
   .to(lp,{scale:1,rotation:0,duration:.6,stagger:.1,ease:'back.out(3)'},2.5).to(fo,{scale:1,rotation:0,duration:.6,stagger:.05,ease:'back.out(3)'},3.3).to(ta,{opacity:1,y:0,duration:.6,stagger:.012,ease:'back.out(1.6)'},3.6);
  var loaded=document.readyState==='complete',drawn=false,out=false;function chk(){if(out||!loaded||!drawn)return;out=true;exit()}
  t.eventCallback('onComplete',function(){drawn=true;chk()});addEventListener('load',function(){loaded=true;chk()});setTimeout(function(){loaded=drawn=true;chk()},LOADER_SPEED>1?2500:6000);
  function exit(){var S=.65;gsap.timeline({delay:LOADER_SPEED>1?0:.2,onComplete:function(){ld.style.display='none';window.__loaderDone=performance.now()}}).to('.ld-2',{drawSVG:'50% 100%',strokeWidth:1000,x:900,y:1800,duration:S,ease:'power2.inOut'},0).to('.ld-logo',{opacity:0,duration:.15},S*.2).to('.ld-1',{drawSVG:'50% 100%',strokeWidth:1000,x:-900,y:1800,duration:S,ease:'power2.inOut'},S*.25).add(function(){lenis&&lenis.start();reveal(h)},LOADER_SPEED>1?S*.55:S*1.25)}
}
var ready=document.fonts&&document.fonts.ready?Promise.race([Promise.all([document.fonts.load('800 20px Bric'),document.fonts.load('500 16px Inst')]),new Promise(function(r){setTimeout(r,2500)})]):Promise.resolve();
ready.then(function(){scrollTo(0,0);loader(start())}).catch(function(e){console.error(e);root.classList.remove('js')});
})();
