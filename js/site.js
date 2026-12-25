
{
const SCORES=[
 {t:"JustUs",k:"Documentary feature · score",d:"Directed by an incarcerated filmmaker. Justin's studio edited, shot extra footage and scored it. Streaming on Tubi.",l:[["Watch on Tubi","https://tubitv.com/movies/644714/justus"],["Soundtrack","https://makebelievemachines.bandcamp.com/album/justus-original-soundtrack"]]},
 {t:"TubeLords",k:"Comedy TV pilot · score",d:"Won a $50,000 Iowa Arts Council grant and premiered at the TCL Chinese Theatre with Dances With Films.",l:[["About","https://st.media/TubeLords"],["Soundtrack","https://makebelievemachines.bandcamp.com/album/tubelords-original-soundtrack"]]},
 {t:"Note to Self",k:"Sci-fi short · director and composer",d:"Six awards at the 48 Hour Film Project, including Best Directing and Audience Choice. IMPA Award of Achievement, 2018.",l:[["Watch","https://st.media/video/note-to-self-time-travel-drama-short-film-iowa/"],["Soundtrack","https://makebelievemachines.bandcamp.com/album/note-to-self"]]},
 {t:"Whistle Boys",k:"Silent comedy short · director and composer",d:"Best in Show, ISA Short Film Showcase. Best Editing at the Portland Comedy Film Festival, 2019. A silent film, so the score carries every beat.",l:[["Watch","https://st.media/video/whistle-boys-comedy-short-film/"],["Soundtrack","https://makebelievemachines.bandcamp.com/album/whistle"]]},
 {t:"Evil Grin Gift Box",k:"Soundtrack series · four volumes",d:"Collected cues from ads, shorts and games.",l:[["Volume One","https://makebelievemachines.bandcamp.com/album/evil-grin-gift-box-volume-one"]]}
];
const RECS=[["A Lonely Gust Toward the Heavens","a-lonely-gust-toward-the-heavens"],["Restringing the Deathless Refrain","restringing-the-deathless-refrain"],["All Good Things Won Through Pain","all-good-things-won-through-pain"],["Robots Recovered","robots-recovered"],["King of Hollows","king-of-hollows"],["Moral Calculus","moral-calculus"]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.getElementById('scoreList').innerHTML=SCORES.map(s=>`<div class="item"><div class="kind">${esc(s.k)}</div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><div class="go">${s.l.map(([a,h])=>`<a href="${esc(h)}">${esc(a)}</a>`).join('')}</div></div>`).join('');
document.getElementById('recList').innerHTML=RECS.map(([t,s])=>`<a class="rec" href="https://makebelievemachines.bandcamp.com/album/${s}"><b>${esc(t)}</b><span>Listen on Bandcamp</span></a>`).join('');

/* ---------- point clouds ---------- */
const mobile=matchMedia('(max-width:760px)').matches;
const N=mobile?45000:110000;
const TAU=Math.PI*2,R=Math.random;
function build(gens,shift=[0,0,0],scale=1){
 const tot=gens.reduce((a,g)=>a+g[0],0),a=new Float32Array(N*3);
 for(let i=0;i<N;i++){
  let r=R()*tot,g=gens[0];
  for(const x of gens){if((r-=x[0])<=0){g=x;break}}
  const p=g[1]();
  a[i*3]=(p[0]+shift[0])*scale;a[i*3+1]=(p[1]+shift[1])*scale;a[i*3+2]=(p[2]+shift[2])*scale;
 }
 return a;
}
const box=(cx,cy,cz,sx,sy,sz)=>()=>{
 const ar=[sy*sz,sx*sz,sx*sy],t=ar[0]+ar[1]+ar[2];let f=R()*t,ax=f<ar[0]?0:f<ar[0]+ar[1]?1:2;
 const p=[(R()-.5)*sx,(R()-.5)*sy,(R()-.5)*sz],h=[sx/2,sy/2,sz/2];p[ax]=R()<.5?-h[ax]:h[ax];
 return [cx+p[0],cy+p[1],cz+p[2]];
};
const tube=(a,b,rad)=>()=>{
 const t=R(),th=R()*TAU,d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];
 let u=Math.abs(d[1])>.9*Math.hypot(...d)?[1,0,0]:[0,1,0];
 const L=Math.hypot(...d),n=d.map(x=>x/L);
 let v1=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];const l1=Math.hypot(...v1);v1=v1.map(x=>x/l1);
 const v2=[n[1]*v1[2]-n[2]*v1[1],n[2]*v1[0]-n[0]*v1[2],n[0]*v1[1]-n[1]*v1[0]];
 const c=Math.cos(th)*rad,s=Math.sin(th)*rad;
 return [0,1,2].map(k=>a[k]+d[k]*t+v1[k]*c+v2[k]*s);
};
const torusXY=(cx,cy,Rr,r)=>()=>{const u=R()*TAU,v=R()*TAU;return [cx+(Rr+r*Math.cos(v))*Math.cos(u),cy+(Rr+r*Math.cos(v))*Math.sin(u),r*Math.sin(v)]};

const SHAPES={};
const gauss=()=>{let u=0;for(let i=0;i<3;i++)u+=R();return (u-1.5)/1.5};
function fit(a,h=2.7,dx=0,dy=0){let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(let i=0;i<a.length;i+=3)for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],a[i+k]);mx[k]=Math.max(mx[k],a[i+k])}
 const s=h/Math.max(mx[1]-mn[1],(mx[0]-mn[0])*.8),c=[(mn[0]+mx[0])/2,(mn[1]+mx[1])/2,(mn[2]+mx[2])/2];
 for(let i=0;i<a.length;i+=3){a[i]=(a[i]-c[0])*s+dx;a[i+1]=(a[i+1]-c[1])*s+dy;a[i+2]=(a[i+2]-c[2])*s}return a}
const norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
SHAPES.tree=()=>{
 const segs=[],tips=[];
 (function br(a,dir,len,rad,depth){
  const mid=[a[0]+dir[0]*len*.5+gauss()*len*.08,a[1]+dir[1]*len*.5,a[2]+dir[2]*len*.5+gauss()*len*.08];
  const b=[a[0]+dir[0]*len,a[1]+dir[1]*len,a[2]+dir[2]*len];
  segs.push([a,mid,rad],[mid,b,rad*.85]);
  if(depth>=6||len<.08){tips.push(b);return}
  const n=depth<1?3:R()<.6?2:3;
  for(let k=0;k<n;k++){const sp=.45+R()*.45,az=R()*TAU;
   let d=norm([dir[0]+Math.cos(az)*sp,dir[1]+.18,dir[2]+Math.sin(az)*sp]);
   br(b,d,len*(.68+R()*.12),rad*.62,depth+1)}
 })([0,-1.4,0],[0,1,0],.95,.11,0);
 const W=segs.map(([a,b,r])=>Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*(r+.02));
 const tot=W.reduce((x,y)=>x+y,0);
 const branch=()=>{let r=R()*tot,i=0;while((r-=W[i])>0&&i<W.length-1)i++;const [a,b,rad]=segs[i];return tube(a,b,rad)()};
 const leaf=()=>{const c=tips[R()*tips.length|0];return [c[0]+gauss()*.22,c[1]+gauss()*.16,c[2]+gauss()*.22]};
 const root=()=>{const th=R()*TAU,r=R()**.5*.9;return [r*Math.cos(th),-1.4-R()*.05+(1-r)*.06,r*Math.sin(th)]};
 return fit(build([[.42,branch],[.5,leaf],[.08,root]]),2.9);
};
SHAPES.cloud=()=>{
 const S=[[0,.15,0,.62],[-.6,.0,.1,.48],[.62,.02,-.05,.5],[-1.1,-.15,0,.34],[1.12,-.12,.08,.36],[-.25,.55,.05,.42],[.3,.5,-.1,.4],[0,.0,.45,.44],[.1,-.05,-.45,.42],[-.7,.3,-.2,.3],[.75,.35,.15,.3]];
 const tot=S.reduce((a,s)=>a+s[3]*s[3],0);
 const pt=()=>{for(;;){let r=R()*tot,i=0;while((r-=S[i][3]**2)>0&&i<S.length-1)i++;const [x,y,z,rr]=S[i];
  const d=norm([gauss(),gauss(),gauss()]),k=R()<.25?R()**.5:(.9+R()*.12),p=[x+d[0]*rr*k,y+d[1]*rr*k,z+d[2]*rr*k];
  if(k>.85&&S.some((o,j)=>j!==i&&Math.hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2])<o[3]*.92))continue;
  if(p[1]<-.32)p[1]=-.32+R()*.03;return p}};
 const wisp=()=>{const x=(R()-.5)*3.2;return [x,-.34-R()*.12+Math.sin(x*2)*.03,gauss()*.4]};
 return fit(build([[.88,pt],[.12,wisp]]),1.9,0,.35);
};
SHAPES.reeds=()=>{
 const st=Array.from({length:90},()=>{const th=R()*TAU,r=R()**.6*1.1;return {b:[r*Math.cos(th)*1.4,-1.4,r*Math.sin(th)*.7],h:1.3+R()*1.5,bx:.15+R()*.45,bz:(R()-.5)*.3,head:R()<.35}});
 const W=st.map(s=>s.h),tot=W.reduce((a,b)=>a+b,0);
 const pick=()=>{let r=R()*tot,i=0;while((r-=W[i])>0&&i<st.length-1)i++;return st[i]};
 const at=(s,u)=>[s.b[0]+s.bx*u*u,s.b[1]+s.h*u,s.b[2]+s.bz*u*u];
 const stalk=()=>{const s=pick(),u=R(),p=at(s,u),w=.012*(1-u*.7);return [p[0]+gauss()*w,p[1],p[2]+gauss()*w]};
 const head=()=>{let s;do{s=pick()}while(!s.head);const u=.82+R()*.12,p=at(s,u);return [p[0]+gauss()*.035,p[1],p[2]+gauss()*.035]};
 const blade=()=>{const s=pick(),u=R()*.55,p=at(s,u),side=R()<.5?-1:1;return [p[0]+side*u*u*.5,p[1]-u*u*.3,p[2]+gauss()*.01]};
 return fit(build([[.55,stalk],[.2,head],[.25,blade]]),2.8);
};


/* ---------- three.js ---------- */
const canvas=document.getElementById('gl');
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:true,premultipliedAlpha:true});
const PR=Math.min(devicePixelRatio,2);renderer.setPixelRatio(PR);renderer.setClearColor(0x000000,0);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,50);const CZ=5.6;cam.position.z=CZ;
const geo=new THREE.BufferGeometry();
const stat=new Float32Array(N*3),rnd=new Float32Array(N*4);
for(let i=0;i<N;i++){stat[i*3]=R()*2-1;stat[i*3+1]=R()*2-1;stat[i*3+2]=R()*2-1;for(let k=0;k<4;k++)rnd[i*4+k]=R()}
const cache={};const shapeOf=n=>cache[n]||(cache[n]=SHAPES[n]());
geo.setAttribute('position',new THREE.BufferAttribute(shapeOf('tree'),3));
geo.setAttribute('aStatic',new THREE.BufferAttribute(stat,3));
geo.setAttribute('aRand',new THREE.BufferAttribute(rnd,4));
const U={uTime:{value:0},uDissolve:{value:1},uSwell:{value:0},uGlow:{value:0},uWave:{value:1},uSwellAmt:{value:1},uWhite:{value:.6},uFlow:{value:1},uShadow:{value:.9},uNoise:{value:1},uSize:{value:mobile?1.9:1.45},uPR:{value:PR},uCamZ:{value:CZ},uSpan:{value:new THREE.Vector2(1,1)},
 uA:{value:new THREE.Color(0xd6f0c8)},uB:{value:new THREE.Color(0x8cc4a8)}};
const NOISE=`vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
float hash(float n){return fract(sin(n)*43758.5453);}`;

const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,depthTest:false,
 blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,
vertexShader:NOISE+`
attribute vec3 aStatic;attribute vec4 aRand;
uniform float uTime,uDissolve,uSwell,uGlow,uWave,uSwellAmt,uWhite,uFlow,uShadow,uNoise,uSize,uPR,uCamZ;uniform vec2 uSpan;
varying float vA;varying float vMix;varying float vW;
const float KEEP=0.45; // share of points that form the machine; the rest are always the stream
void main(){
 // how far this point has left the machine and joined the stream
 float d=aRand.x>KEEP?1.0:clamp((uDissolve-aRand.x/KEEP*0.6)/0.4,0.0,1.0);
 d=d*d*(3.0-2.0*d);
 // --- the machine: diffuse, breathing, organic
 vec3 p=position;
 float t=uTime;
 // skip the costly form noise for points that are part of the river
 if(d<0.999){
 vec3 jit=vec3(hash(aRand.y*91.7),hash(aRand.z*37.3),hash(aRand.w*53.1))-0.5;
 p+=jit*(0.03+0.22*aRand.w*aRand.w*aRand.w);
 vec3 q=p*0.55+vec3(0.0,-t*0.05,t*0.03);
 p+=vec3(snoise(q),snoise(q+17.1),snoise(q+31.7))*0.12;
 vec3 q2=p*1.6+vec3(t*0.1,0.0,0.0);
 p+=vec3(snoise(q2),snoise(q2+5.3),snoise(q2+9.7))*uNoise*(0.03+uSwell*uSwellAmt*0.05);
 }
 vec4 mv=modelViewMatrix*vec4(p,1.0);
 // --- the river: a close-up surface of particles filling the screen
 // sampling 1/depth evenly spreads the points evenly up the screen
 float s=mix(0.47,1.0/32.0,aStatic.y*0.5+0.5);
 float z=-1.0/s;
 float Wd=-z*uSpan.x/uCamZ*1.25;
 float sp=(0.16+0.12*hash(aRand.y*13.0))*uFlow*(1.0+uSwell*0.25);
 float x=(fract(aStatic.x*0.5+0.5+t*sp/(2.0*Wd))*2.0-1.0)*Wd;
 vec2 rq=vec2(x*0.2-t*0.2,z*0.5);
 float wave=snoise(vec3(rq,t*0.07))*0.28+snoise(vec3(rq*vec2(2.5,4.0),t*0.22))*0.09+snoise(vec3(x*1.1-t*0.55,z*2.2,t*0.35))*0.035;
 float y=-1.55+(-z)*0.33+wave*(uWave+uSwell*uSwellAmt*1.2)+aStatic.z*0.05;
 vec3 sv=vec3(x,y,z);
 sv+=vec3(snoise(sv*0.8+t*0.1),snoise(sv*0.8+11.0),0.0)*uNoise*0.015;
 float shadow=smoothstep(-0.4,0.5,snoise(vec3(x*0.1+t*0.015,z*0.1,7.0)));
 float fog=smoothstep(-32.0,-12.0,z);
 float glint=smoothstep(-0.05,0.35,wave);
 float edge=4.6*mix(1.0-uShadow,1.0,shadow)*mix(0.35,1.0,fog)*(0.25+1.6*glint);
 vec3 pos=mix(mv.xyz,sv,d);
 gl_Position=projectionMatrix*vec4(pos,1.0);
 float tw=hash(aRand.y*77.0+floor(t*12.0+aRand.z*12.0));
 float sz=uSize*(0.55+aRand.w*0.9)*(1.0+uGlow*uWhite*0.35);
 float ps=sz*uPR*(5.0/-pos.z);gl_PointSize=clamp(ps,1.3*uPR,6.5*uPR);
 float ndx=gl_Position.x/gl_Position.w;
 float side=mix(0.22,1.0,smoothstep(-1.0,0.35,ndx));
 float lit=(0.25+0.75*aRand.w)*mix(1.25,mix(0.3,0.7,aRand.z)*edge,d);
 vA=lit*side*(0.85+uGlow*uWhite*0.6);
 vMix=aRand.z;
 // music whitens the grains, most on the wave crests and the brightest grains
 vW=clamp(uGlow*uWhite*mix(0.35,1.0,mix(glint,1.0,1.0-d))*(0.4+0.8*aRand.w),0.0,0.9);
}`,
fragmentShader:`uniform vec3 uA,uB;varying float vA;varying float vMix;varying float vW;
void main(){vec2 c=gl_PointCoord-0.5;float r=length(c);if(r>0.5)discard;float a=smoothstep(0.5,0.0,r)*vA*0.85;gl_FragColor=vec4(mix(mix(uB,uA,vMix),vec3(1.0),vW)*a,a);}`});
const pts=new THREE.Points(geo,mat);const grp=new THREE.Group();grp.add(pts);scene.add(grp);
let wide=true;
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 const hh=Math.tan(THREE.MathUtils.degToRad(20))*CZ;U.uSpan.value.set(hh*cam.aspect,hh);wide=w>760;grp.scale.setScalar(wide?1.35:1.0);}
addEventListener('resize',resize);resize();

/* ---------- transitions ---------- */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let current=null,queued=null,phase='idle',trans=1;
function requestShape(n){if(n===current&&phase!=='out'){queued=undefined;return}queued=n;if(phase==='idle')phase='out';}
function setPositions(arr){geo.attributes.position.array.set(arr);geo.attributes.position.needsUpdate=true;}

/* ---------- audio ---------- */
let ctx,master,analyser,fdata,demo=null,mediaEl=null,playing=false,mode='demo';
function ensureCtx(){
 if(ctx)return;
 ctx=new (window.AudioContext||window.webkitAudioContext)();
 master=ctx.createGain();analyser=ctx.createAnalyser();analyser.fftSize=1024;analyser.smoothingTimeConstant=.85;
 fdata=new Uint8Array(analyser.frequencyBinCount);master.connect(analyser);analyser.connect(ctx.destination);
}
function makeDemo(){
 const bus=ctx.createGain();bus.gain.value=0;bus.connect(master);
 const dry=ctx.createGain();dry.gain.value=.55;dry.connect(bus);
 const conv=ctx.createConvolver();const len=ctx.sampleRate*4,ir=ctx.createBuffer(2,len,ctx.sampleRate);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**3}
 conv.buffer=ir;const wet=ctx.createGain();wet.gain.value=.6;conv.connect(wet);wet.connect(bus);
 const mf=m=>440*2**((m-69)/12);
 function note(m,t,vel,dur){
  const f=mf(m),g=ctx.createGain(),lp=ctx.createBiquadFilter();lp.type='lowpass';
  lp.frequency.setValueAtTime(900+vel*1800,t);lp.frequency.exponentialRampToValueAtTime(380,t+dur);
  [[1,'sine',1],[2,'triangle',.18],[3,'sine',.05]].forEach(([h,ty,a])=>{const o=ctx.createOscillator();o.type=ty;o.frequency.value=f*h;o.detune.value=(Math.random()-.5)*6;const og=ctx.createGain();og.gain.value=a;o.connect(og);og.connect(lp);o.start(t);o.stop(t+dur+.1)});
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel*.22,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  lp.connect(g);g.connect(dry);g.connect(conv);
 }
 const chords=[[41,48,56,63,67],[37,44,53,60,63],[44,51,55,60,63],[39,46,55,58,65]];
 const mel=[68,70,72,75,77,79,80,84];
 const beat=60/62;let next=ctx.currentTime+.15,b=0,last=72;
 const tick=()=>{while(next<ctx.currentTime+.4){
  const ch=chords[Math.floor(b/4)%4];
  if(b%4===0){ch.forEach((m,i)=>note(m,next+i*.05,i===0?.9:.5,i===0?6:4.5));}
  if(b%4===2&&Math.random()<.6)note(ch[0]+12,next,.35,3);
  if(Math.random()<.62){let c=mel.filter(m=>Math.abs(m-last)<=5);last=c[Math.random()*c.length|0];note(last,next+(Math.random()<.3?beat/2:0),.55+Math.random()*.3,3.5)}
  next+=beat;b++;}};
 const iv=setInterval(tick,90);tick();
 bus.gain.linearRampToValueAtTime(.9,ctx.currentTime+1.5);
 return {stop(){clearInterval(iv);bus.gain.setTargetAtTime(0,ctx.currentTime,.3);setTimeout(()=>bus.disconnect(),2000)}};
}
const snd=document.getElementById('snd'),bars=[...snd.querySelectorAll('span:not(.tip)')],tip=document.getElementById('sndTip');
const REST=[10,16,22,30,40,30,22,16,10];
function setPlaying(v){playing=v;snd.classList.toggle('off',!v);snd.setAttribute('aria-pressed',v);snd.setAttribute('aria-label',v?'Turn sound off':'Turn sound on');tip.textContent=v?'':'Sound off'}
async function toggle(){
 try{ensureCtx();await ctx.resume();}catch(e){return}
 if(mode==='file'&&mediaEl){if(mediaEl.paused){await mediaEl.play().catch(()=>{})}else mediaEl.pause();return}
 if(demo){demo.stop();demo=null;setPlaying(false)}else{demo=makeDemo();setPlaying(true)}
}
snd.addEventListener('click',toggle);
document.getElementById('listen').addEventListener('click',()=>{if(!playing)toggle()});
document.getElementById('audioFile').addEventListener('change',async e=>{
 const f=e.target.files[0];if(!f)return;ensureCtx();await ctx.resume().catch(()=>{});
 if(demo){demo.stop();demo=null}
 if(!mediaEl){mediaEl=new Audio();mediaEl.loop=true;ctx.createMediaElementSource(mediaEl).connect(master);mediaEl.addEventListener('pause',()=>setPlaying(false));mediaEl.addEventListener('play',()=>setPlaying(true))}
 if(mediaEl.src)URL.revokeObjectURL(mediaEl.src);
 mediaEl.src=URL.createObjectURL(f);mode='file';
 usePreset(f.name.replace(/\.[^.]+$/,''));
 document.getElementById('npSub').textContent='Now playing your track “'+f.name.replace(/\.[^.]+$/,'')+'”, locally. Nothing is uploaded.';
 mediaEl.play().catch(()=>{});
});

/* ---------- panels and routing ---------- */
const SHAPE_FOR={'':null,records:'tree',scores:'cloud',about:'reeds'};
let locked=null,route='';
const navLinks=[...document.querySelectorAll('nav a')];
function show(){
 route=location.hash.slice(1);if(!(route in SHAPE_FOR))route='';
 document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('open',p.id==='p-'+route));
 document.body.classList.toggle('panel-open',!!route);
 navLinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+route));
 if(!locked)requestShape(SHAPE_FOR[route]);
}
addEventListener('hashchange',show);
const close=()=>{if(location.hash)location.hash='';else show()};
document.querySelectorAll('.panel .x').forEach(b=>b.addEventListener('click',close));
addEventListener('keydown',e=>{if(e.key==='Escape'&&route)close()});
document.querySelector('.title').addEventListener('click',e=>{e.preventDefault();close()});

/* ---------- tweak panel ---------- */
const tw=document.getElementById('tweak'),twb=document.getElementById('tweakBtn');
twb.addEventListener('click',()=>{const o=tw.classList.toggle('open');twb.setAttribute('aria-expanded',o)});
const NAMES=[['river','River only'],['tree','Tree'],['cloud','Cloud'],['reeds','Reeds']];
const seg=document.getElementById('shapeSeg');
function drawSeg(){seg.innerHTML=[['','Follow the page'],...NAMES,...(SHAPES.model?[['model','Your model']]:[])].map(([k,l])=>`<button type="button" data-k="${k}" class="${(locked||'')===k?'on':''}">${l}</button>`).join('')}
drawSeg();
seg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;locked=b.dataset.k||null;drawSeg();requestShape(locked==='river'?null:(locked||SHAPE_FOR[route]))});
/* Each track gets its own preset. Values ease in over a few seconds when a track starts. */
const PRESETS={
 'stand-in':{wave:1.0,swell:1.0,white:0.6,flow:1.0,shadow:0.9,turbulence:1.0,gather:0},
 'Luminous Dark':{wave:0.8,swell:1.4,white:0.8,flow:0.7,shadow:0.95,turbulence:0.8,gather:0}
};
const FIELDS=[['wave','Wave height',0,2.5],['swell','Waves grow with the music',0,3],['white','Grains whiten with the music',0,1.5],['flow','Flow speed',0,3],['shadow','Shadow depth',0,1],['turbulence','Turbulence',0,2],['gather','Scatter the form',0,1]];
let trackName='stand-in',target={...PRESETS['stand-in']};const live={...target};
function usePreset(name){trackName=name;target={...(PRESETS[name]||PRESETS['stand-in'])};document.getElementById('presetName').textContent='Preset for: '+(name==='stand-in'?'stand-in sound':name);drawSliders()}
const sl=document.getElementById('sliders');
function drawSliders(){sl.innerHTML=FIELDS.map(([k,l,a,b])=>`<label>${l}<input type="range" data-k="${k}" min="${a}" max="${b}" step="0.01" value="${target[k]}"></label>`).join('')}
sl.addEventListener('input',e=>{const k=e.target.dataset.k;if(k)target[k]=+e.target.value});
drawSliders();
document.getElementById('copyPreset').addEventListener('click',async()=>{
 const o={};for(const [k] of FIELDS)o[k]=Math.round(target[k]*100)/100;
 const txt=`'${trackName.replace(/'/g,"\\'")}':${JSON.stringify(o)}`,out=document.getElementById('presetOut');
 out.value=txt;out.style.display='block';try{await navigator.clipboard.writeText(txt)}catch(e){out.select()}
});
const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
document.getElementById('modelFile').addEventListener('change',async e=>{
 const f=e.target.files[0],msg=document.getElementById('modelMsg');if(!f)return;msg.textContent='Reading the model…';
 try{
  if(!THREE.GLTFLoader)await loadScript('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js');
  if(!THREE.MeshSurfaceSampler)await loadScript('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/math/MeshSurfaceSampler.js');
  const buf=await f.arrayBuffer();
  const gltf=await new Promise((ok,no)=>new THREE.GLTFLoader().parse(buf,'',ok,no));
  const root=gltf.scene;root.updateMatrixWorld(true);const meshes=[];root.traverse(o=>{if(o.isMesh&&o.geometry.attributes.position)meshes.push(o)});
  if(!meshes.length)throw new Error('no meshes');
  const out=new Float32Array(N*3),v=new THREE.Vector3(),samplers=meshes.map(m=>new THREE.MeshSurfaceSampler(m).build());
  for(let i=0;i<N;i++){const k=i%meshes.length;samplers[k].sample(v);v.applyMatrix4(meshes[k].matrixWorld);out.set([v.x,v.y,v.z],i*3)}
  const bb=new THREE.Box3().setFromArray(out),c=bb.getCenter(new THREE.Vector3()),s=2.6/Math.max(...bb.getSize(new THREE.Vector3()).toArray());
  for(let i=0;i<N;i++){out[i*3]=(out[i*3]-c.x)*s;out[i*3+1]=(out[i*3+1]-c.y)*s;out[i*3+2]=(out[i*3+2]-c.z)*s}
  SHAPES.model=()=>out;delete cache.model;locked='model';drawSeg();requestShape('model');
  msg.textContent=`${f.name}: ${meshes.length} mesh${meshes.length>1?'es':''} turned into points.`;
 }catch(err){msg.textContent='That file did not load. Try exporting it from Blender as glTF Binary (.glb).'}
});

/* ---------- loop ---------- */
let swell=0,glow=0,lvl=0,lPk=.15,hPk=.03,last=performance.now(),mx=0,my=0,sx=0,sy=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function frame(now){
 const dt=Math.min((now-last)/1000,.05);last=now;U.uTime.value=now/1000;
 // Slow envelopes: the visual follows the music's dynamics, not its individual notes.
 const ease=(v,to,up,down)=>v+(to-v)*(1-Math.exp(-dt/(to>v?up:down)));
 for(const [k] of FIELDS)live[k]=ease(live[k],target[k],1.5,1.5);
 if(ctx&&playing){
  analyser.getByteFrequencyData(fdata);
  let l=0,h=0;for(let i=1;i<120;i++)l+=fdata[i];l/=119*255;for(let i=40;i<200;i++)h+=fdata[i];h/=160*255;
  lPk=Math.max(lPk*Math.exp(-dt/25),l,.02);hPk=Math.max(hPk*Math.exp(-dt/25),h,.005);
  swell=ease(swell,Math.min(1,l/lPk)**1.5,2.2,4.5);glow=ease(glow,Math.min(1,h/hPk)**1.3,1.6,4);lvl=l;
  bars.forEach((m,i)=>m.style.height=(6+40*Math.min(1,fdata[2+i*i*3]/255))+'px');
 }else{swell=ease(swell,0,1,3);glow=ease(glow,0,1,3);bars.forEach((m,i)=>m.style.height=REST[i]*.5+'px')}
 U.uSwell.value=swell;U.uGlow.value=glow;U.uWave.value=live.wave;U.uSwellAmt.value=live.swell;U.uWhite.value=live.white;U.uFlow.value=live.flow;U.uShadow.value=live.shadow;U.uNoise.value=live.turbulence;
 const sp=reduce?10:1/1.6;
 const want=q=>q!==undefined&&q!==current;
 if(phase==='out'){trans=Math.min(1,trans+dt*sp);if(trans>=1){current=queued;queued=undefined;if(current){setPositions(shapeOf(current));phase='in'}else phase='idle'}}
 else if(phase==='in'){trans=Math.max(0,trans-dt*sp*.7);if(want(queued))phase='out';else if(trans<=0)phase='idle'}
 else if(want(queued))phase='out';
 U.uDissolve.value=Math.max(trans,live.gather);
 if(!reduce)grp.rotation.y+=dt*(.08+swell*.06);
 sx=ease(sx,mx,1.2,1.2);sy=ease(sy,my,1.2,1.2);grp.rotation.x=.15+sy*.2;grp.rotation.z=sx*-.08;
 const tx=wide?U.uSpan.value.x*(route?.42:.18):0,ty=U.uSpan.value.y*(wide?.06:.18);
 grp.position.x=ease(grp.position.x,tx,.8,.8);grp.position.y=ease(grp.position.y,ty,.8,.8);
 renderer.render(scene,cam);requestAnimationFrame(frame);
}
show();requestAnimationFrame(frame);
document.getElementById('cform').addEventListener('submit',e=>{e.preventDefault();document.getElementById('sent').style.display='block'});
}
