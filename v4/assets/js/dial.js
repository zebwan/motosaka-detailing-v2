/* Five service objects drawn as one shader: water drop, foam, polishing pad, exhaust bend, wax tin.
   state 0..4, fractions morph between neighbours. Returns null when WebGL is missing (main.js then uses the saved frames). */
window.Dial=function(cv,opt){
  opt=opt||{};
  var gl=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:!!opt.keep});
  if(!gl)return null;
  var fs=`precision highp float;
  uniform vec2 uR,uM;uniform float uS,uT;
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
  float hash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float cyl(vec3 p,float r,float h,float b){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r-b,h-b);return min(max(d.x,d.y),0.)+length(max(d,0.))-b;}
  float cone(vec3 p,float r1,float r2,float h){vec2 q=vec2(length(p.xz),p.y);float b=(r1-r2)/h,a=sqrt(1.-b*b),k=dot(q,vec2(-b,a));
    if(k<0.)return length(q)-r1;if(k>a*h)return length(q-vec2(0.,h))-r2;return dot(q,vec2(a,b))-r1;}
  /* each object in its own pose */
  vec3 pose(vec3 p,int o){
    p.yz=rot(-uM.y*.45)*p.yz;p.xz=rot(uM.x*.6)*p.xz;
    if(o==0){p.xz=rot(uT*.5)*p.xz;return p;}
    if(o==1){p.xz=rot(uT*.35+.6)*p.xz;p.xy=rot(.12)*p.xy;return p;}
    if(o==2){p.yz=rot(.72+sin(uT*.6)*.07)*p.yz;p.xy=rot(.42)*p.xy;p.xz=rot(uT*1.1)*p.xz;return p;}
    if(o==3){p.xy=rot(-.62+sin(uT*.5)*.05)*p.xy;p.xz=rot(.62+sin(uT*.45)*.32)*p.xz;return p;}
    p.yz=rot(.62+sin(uT*.55)*.05)*p.yz;p.xy=rot(-.16)*p.xy;p.xz=rot(uT*.35)*p.xz;return p;}
  float obj(vec3 p,int o){
    if(o==0)return smin(length(p-vec3(0.,-.4,0.))-.72,cone(p-vec3(0.,-.02,0.),.44,.02,1.1),.34);
    if(o==1){float d=length(p-vec3(0.,-.05,0.))-.6;
      d=smin(d,length(p-vec3(-.52,-.22,.12))-.42,.12);d=smin(d,length(p-vec3(.55,-.18,.05))-.45,.12);
      d=smin(d,length(p-vec3(.18,.46,.08))-.4,.12);d=smin(d,length(p-vec3(-.34,.36,-.05))-.36,.1);
      d=smin(d,length(p-vec3(.1,-.42,.4))-.36,.1);d=smin(d,length(p-vec3(-.2,.02,.5))-.27,.08);d=smin(d,length(p-vec3(.42,.2,.42))-.24,.07);
      d=smin(d,length(p-vec3(.62,.36,.1))-.2,.06);d=smin(d,length(p-vec3(-.66,.16,.3))-.17,.05);d=smin(d,length(p-vec3(-.1,.78,.12))-.17,.05);
      d=smin(d,length(p-vec3(.3,-.3,-.45))-.4,.1);d=smin(d,length(p-vec3(-.3,-.1,-.48))-.38,.1);d=smin(d,length(p-vec3(-.05,.2,.52))-.15,.04);d=smin(d,length(p-vec3(.3,-.08,.52))-.16,.04);d=smin(d,length(p-vec3(-.5,.12,.36))-.13,.04);d=smin(d,length(p-vec3(.34,.62,.3))-.13,.04);d=smin(d,length(p-vec3(-.36,-.42,.42))-.17,.05);return d*.95;}
    if(o==2){float r=length(p.xz);float w=.05*max(abs(sin(p.x*9.)*sin(p.z*9.)),0.)*smoothstep(.84,.72,r)*step(0.,p.y);w+=.16*smoothstep(.17,.1,r)*step(0.,p.y);
      float d=cyl(p-vec3(0.,.12,0.),.95,.2,.09)+w;
      d=min(d,cyl(p-vec3(0.,-.13,0.),.86,.05,.02));d=smin(d,cyl(p-vec3(0.,-.25,0.),.74,.09,.05),.03);d=min(d,cyl(p-vec3(0.,-.5,0.),.16,.22,.03));return d*.85;}
    if(o==3){vec3 q=p-vec3(0.,.22,0.);float R=.46;float leg=q.y>0.?length(vec2(length(q.xy)-R,q.z)):length(vec2(abs(q.x)-R,q.z));
      float L=q.x>0.?1.02:.78;float end=-q.y-L;float d=max(leg-.25,end);d=max(d,-(leg-.205));d=max(d,q.y>0.?-9.:end);
      vec3 f=vec3(q.x-R,q.y+1.0,q.z);float fl=max(cyl(f,.37,.055,.025),-(length(f.xz)-.205));
      vec3 b=vec3(q.x+R,q.y+.42,q.z);float bd=max(cyl(b,.285,.05,.03),-(length(b.xz)-.22));
      return min(min(d,fl),bd)*.9;}
    float r=length(p.xz);float d=cyl(p,.94,.42,.06);d=max(d,-cyl(p-vec3(0.,.4,0.),.84,.2,.03));
    float sw=.018*sin(r*26.+atan(p.z,p.x)*2.)*smoothstep(.8,.2,r);
    d=min(d,cyl(p-vec3(0.,.02,0.),.85,.22,.02)-sw);d=min(d,length(vec2(r-.94,p.y-.3))-.022);d=min(d,length(vec2(r-.94,p.y+.34))-.022);return d*.85;}
  float map(vec3 p){float f=floor(uS+1e-4),t=clamp(uS-f,0.,1.);int a=int(f);float d=obj(pose(p,a),a);
    if(t>.002){float e=obj(pose(p,a+1),a+1);float b=4.*t*(1.-t);d=mix(mix(d,e,t),length(p+vec3(0.,.05,0.))-.78,smoothstep(0.,1.,b)*.94);}return d;}
  vec3 nrm(vec3 p){vec2 e=vec2(.0022,-.0022);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
  /* a grey photo studio: big top light, side strips, dark floor line */
  float env(vec3 r){float v=mix(.34,.8,smoothstep(-.2,.9,r.y));v+=.75*smoothstep(.55,.8,r.y)*smoothstep(.75,.35,abs(r.x-.1));
    v+=.8*smoothstep(.16,.05,abs(r.x+.72))*smoothstep(-.7,.1,r.y);v+=.55*smoothstep(.1,.03,abs(r.x-.8))*smoothstep(-.5,.2,r.y);
    v-=.62*smoothstep(.24,.04,abs(r.y+.08));v+=.3*smoothstep(-.35,-.8,r.y);return clamp(v,0.02,1.6);}
  vec3 mat(vec3 p,vec3 n,vec3 rd,int o){
    vec3 r=reflect(rd,n);float nv=clamp(-dot(rd,n),0.,1.),fr=pow(1.-nv,4.),up=n.y*.5+.5,k=max(dot(n,normalize(vec3(-.45,.8,.5))),0.);
    vec3 q=pose(p,o);
    if(o==0){vec3 t=refract(rd,n,.75);float in_=env(normalize(t+vec3(0.,-.1,0.)));float body=mix(.99,.52,pow(1.-nv,1.7));
      body*=mix(.84,1.04,clamp(in_,0.,1.));body+=.2*smoothstep(.35,0.,length(p.xy-vec2(.2,-.72)));
      vec3 c=vec3(body)*vec3(.955,.975,1.);c+=(env(r)*(.05+fr*.7))*.75;c+=pow(max(dot(r,normalize(vec3(-.5,.75,.6))),0.),70.)*.9;return c;}
    if(o==1){float s=.66+.28*up+.15*k-.12*fr;s+=.3*pow(max(dot(r,normalize(vec3(-.45,.8,.5))),0.),24.);
      float ao=clamp(map(p+n*.22)/.22,0.,1.);s*=mix(.72,1.,ao);return vec3(s)*vec3(.985,.99,1.);}
    if(o==2){float top=step(-.07,q.y),pl=step(q.y,-.18);float g=hash(floor(q*70.));
      vec3 c=mix(vec3(.75),vec3(.17),top);c=mix(c,vec3(.2),pl);c*=.42+1.05*k+.35*up;c+=top*(.03*g+.12*fr);c+=pl*env(r)*.16;
      float ao=clamp(map(p+n*.12)/.12,0.,1.);return c*mix(.55,1.,ao);}
    if(o==3){float e=env(r);e=pow(e,1.25);vec3 c=vec3(e)*mix(vec3(.93,.95,.98),vec3(1.),fr);float in_=step(length(q.xz*vec2(1.,1.)),0.);
      float ao=clamp(map(p+n*.16)/.16,0.,1.);return c*mix(.35,1.,ao);}
    float rr=length(q.xz);
    if(rr<.835&&q.y>.0){float s=.8+.22*up+.12*k+.25*pow(max(dot(r,normalize(vec3(-.3,.9,.35))),0.),18.);float ao=clamp(map(p+n*.2)/.2,0.,1.);return vec3(s)*vec3(1.,.975,.915)*mix(.62,1.,ao);}
    float a=atan(q.z,q.x);vec3 c=vec3(.055);float band=smoothstep(.012,0.,abs(abs(q.y)-.2)-.008);c=mix(c,vec3(.9),band*step(rr,.96));
    if(rr>.95||abs(q.y)>.36)c=vec3(.5);c*=.5+.8*k+.3*up;c+=env(r)*(.12+fr*.5)*(rr>.95||abs(q.y)>.36?2.4:1.);return c;}
  void main(){
    vec2 uv=(gl_FragCoord.xy*2.-uR)/uR.y*1.9;vec3 ro=vec3(0.,.5,7.),ta=vec3(0.,-.05,0.);
    vec3 w=normalize(ta-ro),u=normalize(cross(w,vec3(0.,1.,0.))),v=cross(u,w);vec3 rd=normalize(uv.x*u+uv.y*v+7.*w);
    float f=floor(uS+1e-4),tt=clamp(uS-f,0.,1.);
    vec3 bg=vec3(1.);vec2 s=uv-vec2(0.,-1.42);float wd=mix(.62,.8,smoothstep(.5,2.,uS));float ed=smoothstep(1.86,1.2,abs(uv.x))*smoothstep(-1.88,-1.6,uv.y);bg-=ed*.3*exp(-(s.x*s.x/(wd*wd)+s.y*s.y/.018));bg-=ed*.08*exp(-(s.x*s.x/(wd*wd*2.2)+s.y*s.y/.07));
    float t=5.2,md=9.;bool hit=false;
    for(int i=0;i<84;i++){vec3 p=ro+rd*t;float d=map(p);if(d<.0015){hit=true;break;}md=min(md,d);t+=d*.92;if(t>9.2)break;}
    vec3 col=bg;
    if(hit){vec3 p=ro+rd*t,n=nrm(p);int a=int(f);col=mat(p,n,rd,a);if(tt>.002)col=mix(col,mat(p,n,rd,a+1),smoothstep(.15,.85,tt));col=clamp(col,0.,1.);}
    else{float px=3.8/uR.y;col=mix(vec3(.62),bg,smoothstep(0.,px,md));}
    gl_FragColor=vec4(col,1.);
  }`;
  function sh(t,c){var s=gl.createShader(t);gl.shaderSource(s,c);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
  var pr=gl.createProgram();
  try{gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr))}
  catch(e){console.warn('Dial:',e.message);return null}
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
  var U={};['uR','uM','uS','uT'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
  var S={s:0,mx:0,my:0,run:false,t:0},m=[0,0],raf=0,last=0;
  S.size=function(){var r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,innerWidth<768?1.25:1.5),w=Math.round((opt.px||r.width)*(opt.px?1:d));if(w&&w!==cv.width){cv.width=cv.height=w;gl.viewport(0,0,w,w)}};
  S.draw=function(t){gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform2f(U.uM,m[0],m[1]);gl.uniform1f(U.uS,Math.min(3.9999,S.s)>=3.9998?4:S.s);gl.uniform1f(U.uT,t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
  function tick(n){raf=0;if(!S.run)return;if(n-last>=15){var dt=Math.min(.05,(n-last)/1000);last=n;S.t+=dt;m[0]+=(S.mx-m[0])*.07;m[1]+=(S.my-m[1])*.07;S.draw(S.t)}raf=requestAnimationFrame(tick)}
  S.start=function(){if(S.run)return;S.run=true;S.size();last=0;raf=requestAnimationFrame(tick)};
  S.stop=function(){S.run=false};
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault();S.run=false;S.lost&&S.lost()});
  return S;
};
