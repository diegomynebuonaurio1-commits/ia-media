// Motore dei reel 3D: post-produzione, titoli, fader, sottotitoli. Le scene stanno in scenes/<nome>.js
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RW,RH,cl,ss,mix,back} from './lib.js';
const W=1080,H=1920,TL=window.TL,T=TL.T,S=T.steps,X_=TL.testi;
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(RW,RH,false);r.toneMapping=THREE.ACESFilmicToneMapping;
const mod=await import(`./scenes/${X_.scena}.js`);const SC=mod.create({r,TL,T,S});
const comp=new EffectComposer(r,new THREE.WebGLRenderTarget(RW,RH,{type:THREE.HalfFloatType,samples:4}));comp.setPixelRatio(1);comp.setSize(RW,RH);
comp.addPass(new RenderPass(SC.scene,SC.camera));
// limita i riflessi estremi, altrimenti il bagliore li trasforma in macchie bianche per un fotogramma
comp.addPass(new ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D tDiffuse;varying vec2 u;void main(){vec3 c=texture2D(tDiffuse,u).rgb;if(!(c.r+c.g+c.b<1e5))c=vec3(1.);gl_FragColor=vec4(clamp(c,0.,3.),1.);}'}));
const bloom=new UnrealBloomPass(new THREE.Vector2(RW/2,RH/2),.5,.6,.8);comp.addPass(bloom);comp.addPass(new OutputPass());
function draw3d(t){const o=SC.update(t);bloom.strength=o.bloom;bloom.enabled=o.bloom>0;r.toneMappingExposure=o.exposure;comp.render();return r.domElement}
// ---- grafica 2D
const cv=document.getElementById('c'),g=cv.getContext('2d');const F='"Sofia Sans Extra Condensed"',M='"IBM Plex Mono"',OR='#ff6b2c',CR='#fbf4e8',INK='#0b0d12';
const txt=(s,x,y,sz,c,f=F,w=900,sh=1)=>{g.font=`${w} ${sz}px ${f}`;g.shadowColor=sh?'rgba(0,0,0,.55)':'transparent';g.shadowBlur=sh?26:0;g.shadowOffsetY=sh?4:0;g.fillStyle=c;g.fillText(s,x,y);g.shadowColor='transparent';g.shadowOffsetY=0;return g.measureText(s).width};
const rr=(x,y,w,h,q)=>{g.beginPath();g.roundRect(x,y,w,h,q)};
const ST=X_.steps.map(s=>[s.title,...s.prompt]),LIST=X_.card.list;
const fit=(s,sz,max,f=F,w=900)=>{g.font=`${w} ${sz}px ${f}`;return Math.min(sz,Math.floor(sz*max/g.measureText(s).width))};
function faders(t,al){g.globalAlpha=al;const x0=768,y0=262,h=150;for(let i=0;i<6;i++){const x=x0+i*45,k=back((t-S[i])/.45)*(t>=S[i]?1:0),on=t>=S[i];g.fillStyle='rgba(8,10,14,.6)';rr(x-5,y0,10,h,5);g.fill();const y=y0+h-14-(h-28)*k;if(on){g.fillStyle=OR;rr(x-5,y,10,y0+h-y,5);g.fill()}g.fillStyle=on?CR:'#8b9098';rr(x-17,y-13,34,26,5);g.fill();g.fillStyle=INK;g.fillRect(x-17,y-1.5,34,3)}g.globalAlpha=1}
const groups=[];{let cur=null;for(const w of TL.words){const n=cur?cur.w.reduce((a,b)=>a+b[1].length+1,0):0;if(!cur||cur.id!=w[0]||n+w[1].length>17||/[.,:»]$/.test(cur.w[cur.w.length-1][1])){cur={id:w[0],w:[]};groups.push(cur)}cur.w.push(w)}groups.forEach((G,i)=>{G.a=G.w[0][2];const e=G.w[G.w.length-1][3];G.b=Math.min(e+.35,groups[i+1]?groups[i+1].w[0][2]:99)})}
function caption(t,yb){const G=groups.find(G=>t>=G.a-.02&&t<G.b-.02);if(!G)return;const sz=104;g.font=`900 ${sz}px ${F}`;const sp=24,ws=G.w.map(w=>g.measureText(w[1]).width),tw=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);let x=540-tw/2;const pop=.92+.08*back((t-G.a)/.16);g.save();g.translate(540,yb);g.scale(pop,pop);g.translate(-540,-yb);
 let act=0;G.w.forEach((w,i)=>{if(t>=w[2])act=i});G.w.forEach((w,i)=>{if(i==act){g.fillStyle=OR;rr(x-13,yb-83,ws[i]+26,108,12);g.fill();txt(w[1],x,yb,sz,INK,F,900,0)}else{g.lineJoin='round';g.lineWidth=14;g.strokeStyle='rgba(8,10,14,.8)';g.strokeText(w[1],x,yb);txt(w[1],x,yb,sz,CR,F,900,0)}x+=ws[i]+sp});g.restore()}
const ent=(t,a,d=.3)=>1-Math.pow(1-cl((t-a)/d),3);
const X0=64,tipEnd=S[0]-T.tip;const two=(a,sz,c1,c2,dx=0,y=345,dy=135)=>{const z=Math.min(fit(a[0],sz,940),fit(a[1],sz,940));txt(a[0],X0+dx,y,z,c1);txt(a[1],X0+dx,y+dy,z,c2)};
window.frame=(t)=>{const im=draw3d(t);g.imageSmoothingQuality='high';
 const card=t>=T.card;const ck=card?ss(T.card,T.card+.4,t):0;
 if(ck>0)g.filter=`blur(${(14*ck).toFixed(1)}px)`;g.drawImage(im,-20*ck,-36*ck,W+40*ck,H+72*ck);g.filter='none';
 let gr=g.createLinearGradient(0,0,0,680);gr.addColorStop(0,'rgba(5,7,12,.62)');gr.addColorStop(1,'rgba(5,7,12,0)');g.fillStyle=gr;g.fillRect(0,0,W,680);
 const X=64;
 if(t<T.raw){two(X_.hook.title,150,CR,OR)}
 else if(t<T.tip){const k=ent(t,T.raw);g.globalAlpha=k;two(X_.raw.title,144,CR,OR,-30*(1-k));g.globalAlpha=1}
 else if(t<S[0]){const k=ent(t,T.tip);g.globalAlpha=k;txt(X_.tip.title[0],X,300,96,CR);const w=txt(X_.tip.title[1],X,425,fit(X_.tip.title[1],138,900),CR);g.globalAlpha=1;const l=ent(t,tipEnd*.42+T.tip,.35);if(l>0){g.strokeStyle=OR;g.lineWidth=13;g.lineCap='round';g.beginPath();g.moveTo(X-8,392);g.lineTo(X-8+(w+16)*l,378);g.stroke()}const k2=ent(t,tipEnd*.6+T.tip);if(k2>0){g.globalAlpha=k2;txt(X_.tip.title[2],X-30*(1-k2),570,fit(X_.tip.title[2],130,940),OR);g.globalAlpha=1}}
 else if(t<T.drop){let i=0;while(i<5&&t>=S[i+1])i++;const u=t-S[i],k=ent(u,0,.28);faders(t,i==0?k:1);g.globalAlpha=k;const w=txt(String(i+1),X-40*(1-k),400,220,OR);txt(ST[i][0],X+w+26-40*(1-k),400,fit(ST[i][0],166,715-X-w-26),CR);g.globalAlpha=1;
  const full=ST[i][1]+'\n'+ST[i][2],n=Math.floor(cl((u-.25)/1.15)*full.length),q=full.slice(0,n).split('\n');g.globalAlpha=ent(u,.12,.2);g.fillStyle='rgba(8,10,14,.74)';rr(X,452,700,136,14);g.fill();g.fillStyle=OR;rr(X,452,8,136,4);g.fill();g.globalAlpha=1;q.forEach((s,j)=>txt(s,X+34,508+j*50,36,CR,M,500,0))
  if(u<.16){g.fillStyle=`rgba(255,236,214,${.34*(1-u/.16)})`;g.fillRect(0,0,W,H)}}
 else if(!card){const k=ent(t,T.drop+.05,.35);g.globalAlpha=k;txt(X_.payoff[0],X,345,fit(X_.payoff[0],150,940),CR);const k2=ent(t,T.drop+1,.3);g.globalAlpha=k2;txt(X_.payoff[1],X,480,fit(X_.payoff[1],150,940),OR);g.globalAlpha=1;const u=t-T.drop;if(u<.25){g.fillStyle=`rgba(255,240,220,${.75*(1-u/.25)})`;g.fillRect(0,0,W,H)}}
 else{g.fillStyle=`rgba(6,8,13,${.7*ck})`;g.fillRect(0,0,W,H);const k=ent(t,T.card,.35);g.globalAlpha=k;two(X_.card.title,140,CR,OR,0,330,125);g.globalAlpha=1;
  LIST.forEach((s,i)=>{const k=ent(t,T.card+.25+i*.13,.3);g.globalAlpha=k;const y=600+i*108;txt(String(i+1),X,y+4,84,OR,F,900,0);txt(s,X+66,y-6,fit(s,37,W-2*X-70,M,500),CR,M,500,0);g.fillStyle='rgba(251,244,232,.16)';g.fillRect(X,y+34,W-2*X,2);g.globalAlpha=1});
  const kk=ent(t,T.card+1.4,.3);g.globalAlpha=kk;txt(X_.handle||'@ia.senzafuffa',X,1500,64,CR,F,900,0);g.globalAlpha=1}
 caption(t,card?1370:(SC.captionY?SC.captionY(t):1400))};
window.shot=(t,q=.93)=>{frame(t);return cv.toDataURL('image/jpeg',q)};
await document.fonts.load(`900 80px ${F}`);await document.fonts.load(`500 30px ${M}`);window.ready=true;
