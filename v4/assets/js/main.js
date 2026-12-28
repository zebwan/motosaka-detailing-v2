(function(){
'use strict';
var root=document.documentElement,$=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
if(!window.gsap||!window.ScrollTrigger){root.classList.remove('js');return}
gsap.registerPlugin(ScrollTrigger);
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,desk=matchMedia('(min-width:992px)').matches,mouse=matchMedia('(hover:hover) and (pointer:fine)').matches,phone=innerWidth<768;
var no3d=/[?&]nogl/.test(location.search),clamp=function(v){return Math.max(0,Math.min(1,v))},lenis=null,EX='expo.out',menuOpen=false,shown=false;
ScrollTrigger.config({ignoreMobileResize:true});
if(window.Lenis&&!calm){lenis=new Lenis({duration:1.25,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))}});window.lenis=lenis;lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
function go(y){lenis?lenis.scrollTo(y,{duration:1.4,lock:false}):scrollTo(0,y)}
/* the wipe on a button leaves upwards and arrives from below */
$$('.hb').forEach(function(b){var w=$('.wp',b);if(!w||!mouse)return;
  b.addEventListener('mouseenter',function(){gsap.fromTo(w,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.6,ease:EX,overwrite:true})});
  b.addEventListener('mouseleave',function(){gsap.to(w,{clipPath:'inset(0% 0% 100% 0%)',duration:.6,ease:EX,overwrite:true})})});

/* ---------- story: photo, dark liquid, ring, white liquid ---------- */
var flow=$('#flow'),hero=$('#hero'),hm=$('#hm'),ring=$('#ring'),copy=$('#copy'),ci=$('.ci',copy),cg=$('.cgo'),lines=$$('.ln>span',copy),labs=$$('.lab',ring),sea=Liquid($('#sea'),{no2:no3d}),tide=Liquid($('#tide'),{white:true,no2:no3d}),head=$('.top');
var T={p:0,hy:0,c:0,u:0,l0:0,l1:0,l2:0,x:0,w:0,lift:0},live=false,range=[$('.rhead'),$('#tw'),$('.range .pbar')];
var MID=[0,120,240],R0=372,SP=94,pt=function(a,r){a=a*Math.PI/180;return[Math.sin(a)*r,-Math.cos(a)*r]};
$('svg',ring).setAttribute('viewBox','-420 -420 840 840');
var arcs=['a','b','c'].map(function(k,i){var A=pt(MID[i]-SP/2,R0),B=pt(MID[i]+SP/2,R0),d='M'+A.join(' ')+'A'+R0+' '+R0+' 0 0 1 '+B.join(' '),a=$('.a'+k,ring),h=$('.hit[data-k='+k+']',ring),c=$('.d'+k,ring),D=pt(MID[i],R0-40);
  a.setAttribute('d',d);h.setAttribute('d',d);a.setAttribute('pathLength',1);a.style.strokeDasharray='1 2';c.setAttribute('cx',D[0]);c.setAttribute('cy',D[1]);return{a:a,c:c}});
var io3=gsap.parseEase('power3.inOut'),o3=gsap.parseEase('power3.out'),i2=gsap.parseEase('power2.in');
function setK(k){if(k&&!live)return;[ring,copy].forEach(function(e){k?e.dataset.k=k:e.removeAttribute('data-k')})}
$$('[data-k]',ring).forEach(function(e){var k=e.dataset.k;if(mouse)e.addEventListener('mouseenter',function(){setK(k)});e.addEventListener('focus',function(){setK(k)});e.addEventListener('click',function(){setK(k)})});
ring.addEventListener('mouseleave',function(){setK(null)});labs.forEach(function(l){l.addEventListener('blur',function(){setK(null)})});
function render(){
  hm.style.transform='translate3d(0,'+T.hy*100+'%,0) scale('+(1-T.hy*.75)+')';
  hero.style.visibility=T.p>=.96?'hidden':'visible';
  sea.p=T.p;sea.lift=T.lift;tide.p=T.w;
  arcs.forEach(function(o,i){var u=clamp((T.u-i*.13)/.74),e=io3(u);o.a.setAttribute('transform','rotate('+(-360*(1-e)).toFixed(2)+')');o.a.style.strokeDashoffset=1-e;o.a.style.visibility=u>.001?'inherit':'hidden';
    var l=T['l'+i];o.c.setAttribute('r',l*5);labs[i].style.visibility=l>.01?'inherit':'hidden';labs[i].firstChild.style.transform='translateY('+(1-o3(l))*110+'%)'});
  var z=1-.34*i2(T.x),f=1-clamp(T.x*1.25);ring.style.opacity=f;ring.style.visibility=f<.01||T.u<.004?'hidden':'visible';$('svg',ring).style.transform='scale('+z+')';labs.forEach(function(l){l.style.opacity=f});
  var c=o3(T.c),b=(1-c)*9+T.x*8;ci.style.transform='translateZ('+((c-1)*420-T.x*300)+'px)';ci.style.filter=b>.15?'blur('+b.toFixed(1)+'px)':'none';ci.style.opacity=f;copy.style.visibility=T.c<.01||f<.01?'hidden':'visible';
  lines.forEach(function(l,i){var q=clamp(T.c*1.7-i*.3);l.style.opacity=q;l.style.transform='translateY('+(1-o3(q))*40+'%)'});cg.style.opacity=clamp(T.c*3-2);
  var r=clamp((T.w-.42)/.4);range.forEach(function(e,i){e.style.opacity=clamp(r*1.5-i*.18)});if(!railSet.done)railSet(o3(r));
  tone();
}
function railSet(){}railSet.done=true;
var darks=$$('[data-dark]');
function tone(){var y=36,light;if(shown)return;
  if(menuOpen)light=desk;else{light=T.w>.8;if(light)light=!darks.some(function(d){if(d.closest('.hg'))return false;var r=d.getBoundingClientRect();return r.top<y&&r.bottom>y})}
  head.classList.toggle('on-light',light)}
addEventListener('scroll',function(){document.body.classList.toggle('off',scrollY>innerHeight*.05);tone()},{passive:true});
var h1=$$('#h1 .ml>span'),hb=$('.hero .big');
var story=gsap.timeline({defaults:{ease:'none'},onUpdate:render,scrollTrigger:{trigger:flow,start:'top top',end:'bottom 200%',scrub:calm?true:.55,invalidateOnRefresh:true}})
  .to(T,{p:1,duration:.2,ease:'power1.inOut'},0).to(T,{hy:-.16,duration:.2,ease:'power1.in'},0)
  .fromTo(h1,{y:0,opacity:1},{y:function(i,e){return-e.offsetHeight*1.1},opacity:0,duration:.07,stagger:.015,ease:'power2.in',immediateRender:false},0)
  .fromTo('.lead',{y:0,opacity:1},{y:function(){return-innerHeight*.05},opacity:0,duration:.06,ease:'power2.in',immediateRender:false},0)
  .fromTo(hb,{y:0,opacity:1},{y:function(){return-innerHeight*.08},opacity:0,duration:.06,ease:'power2.in',immediateRender:false},0)
  .to(T,{lift:1,duration:.58},.2).to(T,{c:1,duration:.2},.17).to(T,{u:1,duration:.3},.17).to(T,{l0:1,duration:.07},.4).to(T,{l1:1,duration:.07},.45).to(T,{l2:1,duration:.07},.5)
  .to(T,{x:1,duration:.12,ease:'power2.in'},.8).to(T,{w:1,duration:.16},.8).to({},{duration:.03},.96);
story.eventCallback('onUpdate',function(){var t=story.time(),on=t>.57&&t<.8;if(on!==live){live=on;labs.forEach(function(l){l.tabIndex=on?0:-1});if(!on)setK(null)}render()});
ScrollTrigger.addEventListener('refresh',render);
/* liquids only draw while they can be seen */
var lt=0,skip=0;function sizes(){sea.size();tide.size()}
gsap.ticker.add(function(t){var dt=Math.min(.05,t-lt);lt=t;var past=flow.getBoundingClientRect().bottom<0;if(past)return;
  var a=T.p>.02&&T.w<.98,b=T.w>.02;sea.t+=dt;tide.t+=dt;$('#sea').style.visibility=a?'visible':'hidden';$('#tide').style.visibility=b?'visible':'hidden';
  if(!sea.gl&&T.p===1&&T.w===0&&(skip^=1))return;if(a)sea.draw();if(b)tide.draw()});
/* hero film: the studio lights come on, then a slow camera push that loops. The still pictures stay underneath as the fallback */
(function(){var v=$('#hv'),ok=false,over=false,from=+v.dataset.loop;function still(){if(!ok)hm.classList.add('lit')}      // no film: the lit photo fades up over the dark one
  var net=navigator.connection||{};if(calm||net.saveData||/2g/.test(net.effectiveType||'')||/[?&]nofilm/.test(location.search)){still();return}
  v.muted=true;v.src=matchMedia('(max-width:600px)').matches?v.dataset.s:v.dataset.l;v.preload='auto';
  v.addEventListener('playing',function(){ok=true;hm.classList.add('film-on')});v.addEventListener('error',still);
  v.addEventListener('ended',function(){v.currentTime=from;play()});
  function play(){var p=v.play();if(p&&p.catch)p.catch(function(){still()})}
  setTimeout(still,4500);play();
  gsap.ticker.add(function(){var off=T.p>=.96;if(off!==over){over=off;off?v.pause():play()}});
  window.__hero={get ok(){return ok},v:v}})();

/* ---------- draggable rails (packages, reviews) ---------- */
function rail(box,tr,bar,pv,nx,cnt){var x=0,tx=0,max=0,step=0,n=tr.children.length,drag=false,moved=0,lx=0,ly=0,v=0,cur=-1,lt=0,o={};
  function m(){var a=tr.children;step=a[1].offsetLeft-a[0].offsetLeft;var pad=parseFloat(getComputedStyle(box).paddingLeft);max=Math.max(0,tr.scrollWidth-(box.clientWidth-pad*2));bar.style.width=Math.max(8,100*(box.clientWidth-pad*2)/tr.scrollWidth)+'%';o.to(Math.min(tx,max),true)}
  function paint(){tr.style.transform='translate3d('+(-x+(o.off||0))+'px,0,0)';var p=max?clamp(x/max):0;bar.style.transform='translateX('+p*(100/(parseFloat(bar.style.width)||30)*100-100)+'%)';
    var i=Math.min(n-1,p>.985?n-1:Math.round(x/step));if(i!==cur){cur=i;if(cnt&&cnt.textContent!=i+1){cnt.textContent=i+1;if(!calm)gsap.fromTo(cnt,{y:8,opacity:0},{y:0,opacity:1,duration:.4,ease:EX,display:'inline-block'})}}pv.disabled=tx<2;nx.disabled=tx>max-2}
  function tick(){var d=tx-x;if(Math.abs(d)<.1){if(x!==tx){x=tx;paint()}return}x+=d*(drag?.45:.1);paint()}
  o.to=function(t,now){tx=Math.max(0,Math.min(max,t));if(now||calm)x=tx;paint()};o.paint=paint;
  gsap.ticker.add(tick);pv.addEventListener('click',function(){o.to((Math.ceil(tx/step-.02)-1)*step)});nx.addEventListener('click',function(){o.to((Math.floor(tx/step+.02)+1)*step)});
  box.addEventListener('pointerdown',function(e){if(e.button)return;drag=true;moved=0;lx=e.clientX;ly=e.clientY;v=0;lt=e.timeStamp});
  addEventListener('pointermove',function(e){if(!drag)return;var d=lx-e.clientX;if(moved<6&&Math.abs(d)+moved<6){return}if(!moved)box.classList.add('drag');moved+=Math.abs(d);var dt=Math.max(1,e.timeStamp-lt);v=.7*(d/dt)+.3*v;lt=e.timeStamp;lx=e.clientX;tx+=d*(tx<0||tx>max?.3:1)});
  var up=function(e){if(!drag)return;drag=false;box.classList.remove('drag');if(moved>=6){if(e.timeStamp-lt>90)v=0;var g=tx+v*(phone?260:320),s=Math.round(g/step);if(Math.abs(v)>.25&&s===Math.round(x/step))s+=v>0?1:-1;o.to(g>max-step*.4?max:s*step)}};
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  box.addEventListener('click',function(e){if(moved>=6){e.preventDefault();e.stopPropagation();moved=0}},true);box.addEventListener('dragstart',function(e){e.preventDefault()});
  box.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();o.to(tx+e.deltaX)}},{passive:false});
  box.addEventListener('focusin',function(e){var c=e.target.closest('li');if(c&&e.target.matches(':focus-visible')){box.scrollLeft=0;o.to([].indexOf.call(tr.children,c)*step)}});
  addEventListener('resize',m);o.m=m;m();return o}
var r1=rail($('#tw'),$('#tr'),$('#pb'),$('#pv'),$('#nx'),$('#ci')),r2=rail($('#rw'),$('#rt'),$('#rb'),$('#rp'),$('#rn'));
if(!calm){railSet=function(r){$$('.card').forEach(function(c,i){var q=clamp(r*1.6-i*.12);c.style.transform=q<1?'translate3d('+(1-o3(q))*innerWidth*.25+'px,0,0)':''})}}

/* ---------- section entrances ---------- */
function st(t,s){return{trigger:t,start:s||'top 85%',once:true}}
if(!calm){
  $$('.fig,.rx,.work,.news,.faq,.cta').forEach(function(s){var m=$$('.h2 .ml>span',s);if(m.length)gsap.from(m,{yPercent:108,duration:1.2,stagger:.08,ease:EX,scrollTrigger:st($('.h2',s),'top 90%')})});
  gsap.from('.fm',{clipPath:'inset(14% 14% 14% 14%)',duration:1.5,ease:EX,scrollTrigger:st('.fm','top 80%')});gsap.from('.fm img',{scale:1.16,duration:1.9,ease:EX,scrollTrigger:st('.fm','top 80%')});
  gsap.from('.fst',{autoAlpha:0,y:26,duration:1,stagger:.07,ease:EX,scrollTrigger:st('.fsts')});gsap.from('.fab',{autoAlpha:0,y:24,duration:1,ease:EX,scrollTrigger:st('.fab','top 92%')});
  $$('.fst b').forEach(function(b){var n=parseFloat(b.dataset.n),dp=(b.dataset.n.split('.')[1]||'').length,o={v:0};var w=b.offsetWidth;b.style.minWidth=w+'px';gsap.to(o,{v:n,duration:1.8,ease:'power3.out',scrollTrigger:st('.fsts'),onStart:function(){b.textContent=b.dataset.a+(0).toFixed(dp)+b.dataset.z},onUpdate:function(){b.textContent=b.dataset.a+o.v.toFixed(dp)+b.dataset.z}})});
  gsap.from('.rxc,.cols span',{autoAlpha:0,y:20,duration:1,stagger:.06,ease:EX,scrollTrigger:st('.rxt','top 80%')});gsap.from('.acc',{autoAlpha:0,y:24,duration:1,stagger:.07,ease:EX,scrollTrigger:st('#rxl')});gsap.from('.rxf>*',{autoAlpha:0,y:16,duration:1,stagger:.08,ease:EX,scrollTrigger:st('.rxf','top 94%')});
  gsap.from('.sh h2,.sl li',{autoAlpha:0,y:24,duration:1,stagger:.05,ease:EX,scrollTrigger:st('#services','top 55%'),clearProps:'all'});
  gsap.from('.tile>*',{clipPath:'inset(100% 0% 0% 0%)',duration:1.1,stagger:{each:.07,from:'random'},ease:EX,scrollTrigger:st('.grid','top 82%'),clearProps:'clipPath'});
  $$('.hc').forEach(function(h){gsap.from(h,{clipPath:'inset(14% 0% 0% 0%)',y:40,duration:1.2,ease:EX,scrollTrigger:st(h,'top 88%'),clearProps:'clipPath,transform'});gsap.from($$('h3,h3+p,li,.hf',h),{autoAlpha:0,y:24,duration:1,stagger:.06,delay:.12,ease:EX,scrollTrigger:st(h,'top 80%')})});
  gsap.from('.rev figure',{autoAlpha:0,x:90,duration:1.2,stagger:.07,ease:EX,scrollTrigger:st('#rw')});gsap.from('.nhead .all,.nhead .ctrl',{autoAlpha:0,y:16,duration:1,ease:EX,scrollTrigger:st('.nhead')});
  gsap.from('.fqa>p,.tabs button,#tp0 .fq',{autoAlpha:0,y:20,duration:1,stagger:.05,ease:EX,scrollTrigger:st('.faq','top 60%')});
  gsap.from('.cta>p,.cta .big',{autoAlpha:0,y:26,duration:1.1,stagger:.1,ease:EX,scrollTrigger:st('.cta','top 45%')});
  gsap.fromTo('.ctai',{yPercent:-6,scale:1.13},{yPercent:6,scale:1.13,ease:'none',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.from('.f1>*,.f2>*',{autoAlpha:0,y:26,duration:1,stagger:.07,ease:EX,scrollTrigger:st('.foot','top 70%')});
  gsap.from('.wm path',{yPercent:130,opacity:0,duration:1.1,stagger:{amount:.45},ease:EX,scrollTrigger:{trigger:'#reveal',start:phone?'top 55%':'top 45%',toggleActions:'play none none reverse'}});
  gsap.fromTo('.rin img',{scale:1.14},{scale:1,ease:'none',scrollTrigger:{trigger:'#reveal',start:'top bottom',end:'bottom bottom',scrub:true}});
}

/* ---------- services film: the camera goes round the bike and stops at each service ---------- */
var sfOn=false;
(function(){if(calm)return;                                             // reduced motion: the six services stay as pictures and text
  var sec=$('#services'),box=$('.film',sec),cv=$('#vc'),stops=$$('.stop',sec),tabs=$$('.sl button',sec),pins=$$('.spot',sec),J=JSON.parse($('#rl').textContent),R=J.road,sum=0,road=R.map(function(r){var o={a:sum,w:r[0],f:r[1],t:r[2],k:r[3]};sum+=r[0];return o});
  var small=matchMedia('(max-width:991px)'),V=(document.querySelector('script[src*="reel.js"]').src.match(/\?v=\d+/)||[''])[0],reel=Reel(cv,'assets/film/',V,{upright:function(){return small.matches},onready:function(){box.classList.add('ready')}});
  var top=0,span=1,wide=0,inside=false,keep=0,cur=-2,pinAt=-2,mid=[];road.forEach(function(o,i){if(o.k>=0)mid[o.k]=o.k===0?0:o.k===stops.length-1?o.a+o.w*.6:o.a+o.w*.5});
  function size(){var back=wide&&wide!==innerWidth&&inside?keep:-1;wide=innerWidth;top=sec.getBoundingClientRect().top+scrollY;span=Math.max(1,sec.offsetHeight-$('.sf',sec).offsetHeight);reel.size();place();
    if(back>=0)requestAnimationFrame(function(){var y=top+back/sum*span;if(lenis){lenis.resize();lenis.scrollTo(y,{immediate:true,force:true})}else scrollTo(0,y)})}      // a turned phone stays on the same service
  function place(){var w=box.clientWidth,h=box.clientHeight,m=small.matches,W=m?900:1600,k=Math.max(w/W,h/900),ox=(w-W*k)*(m?.5:.2),oy=(h-900*k)*.5;
    pins.forEach(function(p){var i=+p.dataset.i,x=+p.dataset.x;if(m)x=(x-J.cx[i])*1920/1080+.5;p.style.left=(ox+x*W*k).toFixed(1)+'px';p.style.top=(oy+p.dataset.y*900*k).toFixed(1)+'px';
      var X=ox+x*W*k,b=$('b',p),bw=b.offsetWidth+44,side=p.dataset.s||(p.dataset.s=p.classList.contains('pl')?'l':'r'),R0=X+bw-(w-10),L0=bw-X+10;if(side==='r'?R0>0&&L0<R0:L0>0&&R0<L0)side=side==='r'?'l':'r';      // a label that would leave the picture goes to the other side of its dot
      p.classList.toggle('pl',side==='l');p.classList.toggle('pr',side==='r');b.style.marginLeft=b.style.marginRight='';if(side==='r'&&R0>0)b.style.marginLeft=-R0+'px';if(side==='l'&&L0>0)b.style.marginRight=-L0+'px'})}
  if(window.ResizeObserver)new ResizeObserver(place).observe(box);      // the picture grows when the browser bar hides: the labels follow
  function show(i){if(i===cur)return;var old=stops[cur],now=stops[i],d=i>cur?1:-1;cur=i;
    stops.forEach(function(s,j){s.inert=j!==i});if(i>=0)tabs.forEach(function(t,j){t.parentNode.classList.toggle('on',j===i);j===i?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current')});
    stops.forEach(function(s){if(s!==now&&s.style.visibility!=='hidden')gsap.to(s.querySelectorAll('h3,p,.sb'),{autoAlpha:0,y:-14*d,duration:.28,stagger:.02,ease:'power2.in',overwrite:true,onComplete:function(){if(stops[cur]!==s)s.style.visibility='hidden'}})});
    if(now){now.style.visibility='visible';gsap.fromTo(now.querySelectorAll('h3,p,.sb'),{autoAlpha:0,y:26*d},{autoAlpha:1,y:0,duration:.8,stagger:.06,delay:old?.2:0,ease:EX,overwrite:true})}}
  function pin(i){if(i===pinAt)return;pinAt=i;var n=0;pins.forEach(function(p){var on=+p.dataset.i===i;p.style.transitionDelay=on?(.12*n++)+'s':'0s';p.classList.toggle('on',on)})}
  function at(d){var i=0;while(i<road.length-1&&d>=road[i].a+road[i].w)i++;var o=road[i],q=clamp((d-o.a)/o.w),next=road[i+1],s=o.k;
    if(o.k===-1)s=0;if(o.k===-2){var p=road[i-1].k;if(p<0)p=0;s=small.matches?(q<.5?p:p+1):q<.16?p:q>.76?p+1:-1}
    show(s);pin(o.k>=0?o.k:-1);sec.classList.toggle('open',s>=0);sec.classList.toggle('past',s!==0);
    cv.style.transform=o.k>0&&o.k<stops.length-1?'scale('+(1+.022*Math.sin(Math.PI*q)).toFixed(4)+')':'';
    tabs.forEach(function(t,j){var m0=j?mid[j-1]:0,m1=mid[j]||1;t.style.setProperty('--q',j===0?1:clamp((d-m0)/(m1-m0)).toFixed(3))});
    return o.f+(o.t-o.f)*q}
  stops.forEach(function(s){s.inert=true;s.style.visibility='hidden'});size();ScrollTrigger.addEventListener('refresh',size);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);small.addEventListener('change',function(){cur=-2;stops.forEach(function(s){gsap.set(s.querySelectorAll('h3,p,.sb'),{clearProps:'all'});s.style.visibility='hidden'});size()});
  new IntersectionObserver(function(e){reel.near(e[0].isIntersecting);if(e[0].isIntersecting)size()},{rootMargin:'160% 0px'}).observe(sec);
  var was=-1;gsap.ticker.add(function(){var y=lenis?lenis.animatedScroll:scrollY,d=(y-top)/span*sum;if(innerWidth!==wide)return;inside=d>=0&&d<=sum;keep=d;if(d<-sum*.25||d>sum*1.25){sfOn=false;return}
    var q=Math.max(0,Math.min(sum-.001,d));sfOn=d>-20&&d<sum+30;var f=at(q);reel.to(f,performance.now());if(sfOn!==was){was=sfOn;bar()}});
  tabs.forEach(function(b,i){b.addEventListener('click',function(){var y=top+mid[i]/sum*span,far=Math.abs(y-scrollY)/innerHeight;lenis?lenis.scrollTo(y,{duration:Math.min(3.2,1.3+far*.28)}):scrollTo(0,y)})});
  window.__reel={get info(){return reel.info},get stop(){return cur},get pins(){return pinAt},mid:mid,get sum(){return sum},get top(){return top},get span(){return span}};
})();

/* ---------- rows that open: price list and FAQ ---------- */
var rf;function toggle(it,b,on){it.classList.toggle('is-open',on);b.setAttribute('aria-expanded',on);$('.more',it).inert=!on;if(on&&!calm)gsap.fromTo($$('.mi li,.doc,.more p',it),{autoAlpha:0,y:16},{autoAlpha:1,y:0,duration:.7,stagger:.04,delay:.08,ease:EX,overwrite:true});clearTimeout(rf);rf=setTimeout(function(){ScrollTrigger.refresh()},680)}
[['.acc','.row'],['.fq','h3 button']].forEach(function(p){var all=$$(p[0]);all.forEach(function(it){var b=$(p[1],it);b.addEventListener('click',function(){var on=!it.classList.contains('is-open');all.forEach(function(o){if(o!==it&&o.classList.contains('is-open'))toggle(o,$(p[1],o),false)});toggle(it,b,on)})})});
var tabs=$$('.tabs button'),pans=$$('.fl');function tab(i,f){tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1;if(j!==i&&!pans[j].classList.contains('off')){var q=pans[j];$$('.fq.is-open',q).forEach(function(o){toggle(o,$('button',o),false)});q.inert=true;if(calm)q.classList.add('off');else gsap.to($$('.fq',q),{autoAlpha:0,y:-10,duration:.22,stagger:.02,ease:'power2.in',overwrite:true,onComplete:function(){q.classList.add('off')}})}});
  var n=pans[i];if(n.classList.contains('off')||n.inert){n.inert=false;gsap.delayedCall(calm?0:.24,function(){if(tabs[i].getAttribute('aria-selected')!=='true')return;n.classList.remove('off');if(!calm)gsap.fromTo($$('.fq',n),{autoAlpha:0,y:18},{autoAlpha:1,y:0,duration:.8,stagger:.06,ease:EX,overwrite:true})})}if(f)tabs[i].focus();var bx=tabs[i].parentNode;bx.scrollTo({left:tabs[i].offsetLeft-bx.offsetLeft-20,behavior:calm?'auto':'smooth'})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){tab(i)});t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();tab((i+d+tabs.length)%tabs.length,true)}})});

/* ---------- menu + package finder ---------- */
var menu=$('#menu'),mb=$('#mb'),PK=JSON.parse($('#pk').textContent),fq=$('#fq'),fr=$('.fres'),mt;
function lock(on){if(lenis)on?lenis.stop():lenis.start();root.style.overflow=on?'hidden':''}
function setMenu(on,back){if(on===menuOpen)return;menuOpen=on;menu.inert=!on;menu.setAttribute('aria-hidden',!on);mb.setAttribute('aria-expanded',on);mb.setAttribute('aria-label',on?'Close menu':'Open menu');document.body.classList.toggle('menu-open',on);lock(on);tone();if(on){fq.value='';find('')}
  mt&&mt.kill();mt=gsap.timeline();var ls=$$('.mt>span'),sd=$$('.finder,.mfoot');if(calm){mt.set(menu,{visibility:on?'visible':'hidden'})}
  else if(on)mt.set(menu,{visibility:'visible'}).fromTo(menu,{clipPath:'ellipse(75% 0% at 50% 0%)'},{clipPath:'ellipse(160% 150% at 50% 0%)',duration:1,ease:'power3.inOut'}).fromTo(ls,{yPercent:115},{yPercent:0,duration:.9,stagger:.05,ease:EX},.42).fromTo(sd,{autoAlpha:0,y:26},{autoAlpha:1,y:0,duration:.9,stagger:.08,ease:EX},.6);
  else mt.to(ls,{yPercent:-115,duration:.35,stagger:.02,ease:'power2.in'},0).to(menu,{clipPath:'ellipse(75% 0% at 50% 0%)',duration:.75,ease:'power3.inOut'},.12).set(menu,{visibility:'hidden'});
  if(!on&&back!==false)mb.focus({preventScroll:true})}
mb.addEventListener('click',function(){setMenu(!menuOpen)});
if(mouse&&desk)$$('.mol a').forEach(function(a){var w=$('.wp',a),t=$('.mt',a);a.addEventListener('mouseenter',function(){gsap.fromTo(w,{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.6,ease:EX,overwrite:true});gsap.to(t,{x:14,duration:.6,ease:EX});a.style.color='#fff'});a.addEventListener('mouseleave',function(){gsap.to(w,{clipPath:'inset(0% 0% 0% 100%)',duration:.6,ease:EX,overwrite:true});gsap.to(t,{x:0,duration:.6,ease:EX});a.style.color=''})});
function find(q){var ws=q.toLowerCase().split(/[^a-z0-9+]+/).filter(function(w){return w.length>1}),ks=Object.keys(PK),res;
  res=ws.length?ks.map(function(k){var p=PK[k],hay=(p.n+' '+p.l).toLowerCase(),all=(p.s+' '+p.i.join(' ')).toLowerCase();return[k,ws.reduce(function(a,w){return a+(hay.indexOf(w)>-1?3:0)+(p.s.split(' ').some(function(z){return z.indexOf(w)===0})?2:0)+(all.indexOf(w)>-1?1:0)},0)]}).filter(function(r){return r[1]}).sort(function(a,b){return b[1]-a[1]}).slice(0,3).map(function(r){return r[0]}):ks.slice(0,3);
  fr.innerHTML=res.length?res.map(function(k,i){var p=PK[k];return'<button type="button" data-k="'+k+'"'+(ws.length&&!i?' class="act"':'')+'><img src="assets/img/'+p.m+'.webp" alt=""><span><b>'+p.n+'</b><small>'+p.l+', '+p.p.replace('From','from')+'</small></span>'+$('.cgo .ar').outerHTML+'</button>'}).join(''):'<p>No match. Send us a photo and we will advise.</p>';
  if(!calm)gsap.fromTo(fr.children,{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.5,stagger:.05,ease:EX})}
fq.addEventListener('input',function(){find(fq.value)});fq.addEventListener('keydown',function(e){if(e.key==='Enter'){var b=$('button',fr);b&&b.click()}});
fr.addEventListener('click',function(e){var b=e.target.closest('button');if(b){setMenu(false,false);book(b.dataset.k)}});

/* ---------- links ---------- */
function yOf(id){if(id==='#top')return 0;var e=$(id);if(!e)return null;var y=e.getBoundingClientRect().top+scrollY;return id==='#packages'?y+(phone?0:innerHeight*.02):id==='#services'?y+2:id==='#contact'?y:y+Math.max(0,parseFloat(getComputedStyle(e).paddingTop)-innerHeight*.14)-(parseFloat(getComputedStyle(e).paddingTop)<20?innerHeight*.12:0)}
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var y=yOf(a.getAttribute('href'));if(y===null)return;e.preventDefault();if(menuOpen)setMenu(false,false);go(y)})});

/* ---------- booking screen ---------- */
var bk=$('#book'),form=$('.bf'),inc=$('.binc'),err=$('.err'),btl,last;
function include(){var p=PK[form.elements.package.value];inc.innerHTML=p?'<b>'+p.n+'</b><small>'+p.p+' · '+p.t+'</small><ul>'+p.i.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul>':'<b>Not sure yet</b><small>Tell us your bike model. We will ask for a photo and advise.</small>';if(!calm)gsap.fromTo($$('b,small,li',inc),{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.5,stagger:.03,ease:EX})}
$$('[name=package]').forEach(function(r){r.addEventListener('change',include)});
function book(k){if(shown)return;last=document.activeElement;if(menuOpen)setMenu(false,false);shown=true;if(k&&PK[k])form.querySelector('[value="'+k+'"]').checked=true;include();bk.inert=false;bk.setAttribute('aria-hidden','false');lock(true);$('.bks').scrollTop=0;history.pushState({book:1},'');btl&&btl.kill();
  btl=gsap.timeline().set(bk,{visibility:'visible'});if(!calm)btl.fromTo(bk,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.95,ease:'expo.inOut'}).fromTo($$('.bkt>*,.bl h2,.bl p,fieldset,.flds>*,.br .big,.alt'),{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:.8,stagger:.045,ease:EX},.5);
  bk.style.visibility='visible';gsap.set('.bx',{autoAlpha:1});$('.bx').focus({preventScroll:true})}
function shut(pop){if(!shown)return;shown=false;if(!pop&&history.state&&history.state.book)history.back();bk.inert=true;bk.setAttribute('aria-hidden','true');lock(false);btl&&btl.kill();btl=gsap.timeline();if(!calm)btl.to(bk,{clipPath:'inset(0% 0% 100% 0%)',duration:.75,ease:'expo.inOut'});btl.set(bk,{visibility:'hidden'});tone();last&&last.focus&&last.focus({preventScroll:true})}
addEventListener('popstate',function(){shut(true)});
$$('[data-book]').forEach(function(b){b.addEventListener('click',function(){book(b.dataset.book)})});$('.bx').addEventListener('click',function(){shut()});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(shown)shut();else if(menuOpen)setMenu(false)}
  if(e.key==='/'&&!shown&&!/INPUT/.test(document.activeElement.tagName)){e.preventDefault();setMenu(true);setTimeout(function(){fq.focus()},calm?0:500)}
  if(e.key==='Tab'&&(shown||menuOpen)){var f=$$('button,a,input',shown?bk:menu).filter(function(z){return z.offsetParent&&(z.type!=='radio'||z.checked)});if(!shown)f.push(mb);var a=f[0],z=f[f.length-1],c=document.activeElement;if(e.shiftKey&&c===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&c===z){e.preventDefault();a.focus()}}});
$$('.flds [required]').forEach(function(i){i.addEventListener('input',function(){if(i.value.trim()){i.removeAttribute('aria-invalid');if(!$('[aria-invalid=true]',form))err.textContent=''}})});
form.addEventListener('submit',function(e){e.preventDefault();var bad=$$('[required]',form).filter(function(i){var b=!i.value.trim();b?i.setAttribute('aria-invalid',true):i.removeAttribute('aria-invalid');return b});
  if(bad.length){err.textContent=bad.length>1?'Please add your name and motorcycle model.':bad[0].name==='name'?'Please add your name.':'Please add your motorcycle model.';bad[0].focus();if(!calm)gsap.fromTo(bad,{x:-7},{x:0,duration:.6,ease:'elastic.out(1.2,.3)'});return}
  var v=form.elements,p=PK[v.package.value],m=["Hi Motosaka, I would like to book a detailing appointment.",'','Name: '+v.name.value.trim(),'Motorcycle: '+v.bike.value.trim(),'Package: '+(p?p.n+' ('+p.p+')':'Not sure yet, please advise')];if(v.when.value.trim())m.push('Preferred day: '+v.when.value.trim());
  var u='https://wa.me/60124058765?text='+encodeURIComponent(m.join('\n'));window.__lastWa=u;window.open(u,'_blank','noopener')});

/* phone booking bar: from the packages until the closing call to action */
var wb=$('.wabar');function bar(){var on=!sfOn&&T.w>.9&&$('#contact').getBoundingClientRect().top>innerHeight*.7;if(on!==wb.classList.contains('on')){wb.classList.toggle('on',on);wb.inert=!on;wb.setAttribute('aria-hidden',!on)}}
addEventListener('scroll',bar,{passive:true});

/* ---------- start ---------- */
var rw=innerWidth;addEventListener('resize',function(){sizes();if(innerWidth!==rw){rw=innerWidth;ScrollTrigger.refresh()}render()});
sizes();railSet.done=calm;render();
if(!calm)gsap.timeline({defaults:{ease:EX}}).from(h1,{yPercent:108,duration:1.3,stagger:.09},.15).from('.hm img',{scale:1.09,duration:2,clearProps:'transform'},0).from('.top>*',{clipPath:'inset(0% 0% 100% 0%)',duration:1,stagger:.06,clearProps:'clipPath'},.5).from(hb,{clipPath:'inset(100% 0% 0% 0%)',duration:1.1,clearProps:'clipPath'},.6);
addEventListener('load',function(){r1.m();r2.m();ScrollTrigger.refresh();if(location.hash&&$(location.hash)){var y=yOf(location.hash);lenis?lenis.scrollTo(y,{immediate:true}):scrollTo(0,y)}});
document.fonts&&document.fonts.ready.then(function(){r1.m();r2.m();ScrollTrigger.refresh()});
window.__v4={T:T,story:story,book:book,shut:shut,setMenu:setMenu,sea:sea};
})();
