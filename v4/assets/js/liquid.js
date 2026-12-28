/* A sheet of liquid that rises over the page. Liquid(canvas,{white}) -> {p,lift,draw(),size(),gl}
   p 0..1 = how far it has risen. WebGL when the browser has it, plain 2D canvas with the same wave when it does not. */
window.Liquid=function(cv,o){
  o=o||{};var S={p:0,lift:0,t:0,gl:null},W=o.white?1:0,phone=innerWidth<768;
  var gl=o.no2?null:cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});
  function wave(x,t){return .16*Math.exp(-Math.pow((x-.5)/.32,2))+Math.sin(x*4.1+t*.31+1)*.034+Math.sin(x*9.3-t*.43)*.017+Math.sin(x*7+t*.9)*.014}
  var fs=`precision highp float;uniform vec2 R;uniform float P,T,L,W;
  float h(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.5);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float b(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
  void main(){vec2 u=gl_FragCoord.xy/R;float x=u.x;
    float w=.16*exp(-pow((x-.5)/.32,2.))+sin(x*4.1+T*.31+1.)*.034+sin(x*9.3-T*.43)*.017+sin(x*7.+T*.9)*.014;
    float d=mix(-.35,1.5,P)+w-.08-u.y,px=1.5/R.y,ins=smoothstep(0.,px*2.,d);
    float rim=exp(-pow(d/.018,2.)),hot=exp(-pow(d/.006,2.));vec3 c;
    if(W>.5){c=vec3(1.)-vec3(.13,.12,.105)*exp(-max(d,0.)/.05)-vec3(.05,.045,.04)*exp(-max(d,0.)/.2);c+=hot*.2;}
    else{vec2 p=u*vec2(R.x/R.y,1.)*1.35;vec2 q=vec2(b(p+vec2(0.,T*.05)),b(p+vec2(5.2,1.3)-T*.04));
      vec2 r=vec2(b(p+2.6*q+vec2(1.7,9.2)+T*.05),b(p+2.6*q+vec2(8.3,2.8)-T*.042));float f=b(p+2.2*r);
      float g=(1.-u.y)*.8+(f-.5)*.8+(r.y-.5)*.34-.12+L*.16;
      c=mix(vec3(.028,.031,.038),vec3(.235,.25,.275),smoothstep(.05,1.,g));c=mix(c,vec3(.012,.013,.016),smoothstep(.5,.85,q.x)*.45);
      c+=vec3(.5,.54,.6)*pow(smoothstep(.5,.88,f),2.)*.17;
      float nr=(1.-smoothstep(0.,.15,d));c=mix(c,vec3(.80,.82,.85),nr*nr*.85);c+=vec3(.9,.95,1.)*hot*.4;c+=(h(gl_FragCoord.xy+fract(T)*91.)-.5)*.016;}
    float a=max(ins,rim*(W>.5?.35:.5));gl_FragColor=vec4(clamp(c,0.,1.)*a,a);}`;
  if(gl){try{
    var sh=function(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
    var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
    var U={};['R','P','T','L','W'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});gl.uniform1f(U.W,W);S.gl=gl;
    S.size=function(){var r=phone?.85:.75,w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(w&&(w!==cv.width||h!==cv.height)){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}};
    S.draw=function(){gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.P,S.p);gl.uniform1f(U.T,S.t);gl.uniform1f(U.L,S.lift);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
    cv.addEventListener('webglcontextlost',function(e){e.preventDefault();S.draw=function(){};cv.style.background=S.p>.5?(W?'#fff':'#0b0c0e'):''});
    return S;
  }catch(e){console.warn('Liquid:',e.message);S.gl=null;var c2=cv.cloneNode();cv.replaceWith(c2);cv=c2}}
  /* 2D version: soft clouds are drawn once small, then drifted; the wave edge is a real path so it stays crisp */
  var x2=cv.getContext('2d'),cl=document.createElement('canvas');cl.width=cl.height=128;var g2=cl.getContext('2d'),gr=g2.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(150,158,172,.24)');gr.addColorStop(.5,'rgba(110,118,132,.09)');gr.addColorStop(1,'rgba(90,98,110,0)');g2.fillStyle=gr;g2.fillRect(0,0,128,128);
  var B=[[.2,.86,.9,.5,.05,.7],[.74,.78,1,.6,.043,2],[.5,1.04,1.3,.5,.031,4],[.9,.5,.55,.7,.06,1.2],[.36,.5,.6,.34,.052,5],[.62,.62,.4,.8,.07,3]];
  /* the lit rim: one soft vertical strip, stamped along the wave */
  var st=document.createElement('canvas');st.width=1;st.height=128;var g3=st.getContext('2d'),k,q;for(k=0;k<128;k++){q=1-k/127;g3.fillStyle=W?'rgba(150,157,168,'+(.3*q*q*q)+')':'rgba(208,214,222,'+(.86*q*q*q)+')';g3.fillRect(0,k,1,1)}
  S.size=function(){var w=Math.round(cv.clientWidth*(phone?1:.8)),h=Math.round(cv.clientHeight*(phone?1:.8));if(w&&(w!==cv.width||h!==cv.height)){cv.width=w;cv.height=h}};
  S.draw=function(){var w=cv.width,h=cv.height,base=-.35+1.85*S.p-.08,i,x,y;x2.clearRect(0,0,w,h);if(S.p<=.02)return;
    var full=base>1.1,e=[];x2.save();if(!full){for(i=0;i<=48;i++){x=i/48;e.push([x*w,(1-base-wave(x,S.t))*h])}
      x2.beginPath();x2.moveTo(0,h+9);e.forEach(function(p){x2.lineTo(p[0],p[1])});x2.lineTo(w,h+9);x2.closePath();x2.clip()}
    if(W){x2.fillStyle='#fff';x2.fillRect(0,0,w,h)}else{
      var g=x2.createLinearGradient(0,0,0,h);g.addColorStop(0,'#090a0d');g.addColorStop(.5,'#14161a');g.addColorStop(1,'#2a2e34');x2.fillStyle=g;x2.fillRect(0,0,w,h);
      B.forEach(function(b){var s=Math.sin(S.t*b[4]*3+b[5]),c=Math.cos(S.t*b[4]*2.3+b[5]*2),bw=b[2]*w*(1+.12*c),bh=b[3]*h*(1+.12*s);x2.save();x2.translate((b[0]+s*.09)*w,(b[1]+c*.06)*h);x2.rotate(.4*s);x2.drawImage(cl,-bw/2,-bh/2,bw,bh);x2.restore()})}
    x2.restore();
    if(!full){var c=4,dh=.15*h,yy;for(i=0;i<w;i+=c){yy=(1-base-wave((i+c/2)/w,S.t))*h;if(yy<h&&yy>-dh)x2.drawImage(st,0,0,1,128,i,yy-1,c,dh)}
      x2.beginPath();e.forEach(function(p,i){i?x2.lineTo(p[0],p[1]):x2.moveTo(p[0],p[1])});x2.lineWidth=Math.max(2,h*.004);x2.strokeStyle=W?'rgba(196,202,210,.9)':'rgba(255,255,255,.95)';x2.stroke()}};
  return S;
};
