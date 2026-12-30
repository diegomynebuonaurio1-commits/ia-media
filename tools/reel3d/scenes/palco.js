// Scena 1: palco da concerto. opt.fin(t) forza lo show completo, opt.camera(t) sostituisce la camera (vedi mixer.js)
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RW,RH,cl,ss,mix,back,V,C,rng,box,rod,std,mover} from '../lib.js';
export function create({r,TL,T,S},opt={}){
const rnd=rng(7);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,RW/RH,.3,400);
sc.background=new THREE.Color();sc.fog=new THREE.FogExp2(0,0);
const hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1),sun=new THREE.DirectionalLight(0xffffff,1);sun.position.set(6,12,14);sc.add(hemi,sun);
const DY=1.6; // altezza palco
// ---- terra
const gmat=std(0x7f8387,.95);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(300,300),gmat);ground.rotation.x=-Math.PI/2;sc.add(ground);
// ---- versione grezza
const raw=new THREE.Group();sc.add(raw);
const rm=c=>new THREE.MeshLambertMaterial({color:c});
[[box(13,DY,8,0,DY/2,-1),0x9a9da1],[box(2,6,2,-6.2,DY+3,1.5),0x6d7278],[box(2,6,2,6.2,DY+3,1.5),0x6d7278],[box(9,5,.4,0,DY+3.4,-4.6),0xb9bcc0]].forEach(([g,c])=>raw.add(new THREE.Mesh(g,rm(c))));
// ---- struttura
const stage=new THREE.Group();sc.add(stage);const parts=[];
const part=(g,mat,o,dy,delay)=>{const m=new THREE.Mesh(g,mat);const G=new THREE.Group();G.add(m);stage.add(G);parts.push({G,dy,delay});return G};
const alu=std(0xaab0b8,.32,.85),blk=std(0x17181b,.55,.2),blk2=std(0x24262a,.45,.3),deckM=std(0x141518,.22,.35);
part(mergeGeometries([box(13.4,.25,8.6,0,DY-.12,-1)]),deckM,0,-2,0);
{const g=[];for(let i=0;i<9;i++)g.push(box(1.44,DY-.3,.1,-6+i*1.5,(DY-.3)/2,3.2));part(mergeGeometries(g),blk,0,-2,0)}
{const g=[];for(let i=0;i<=9;i++)g.push(box(.04,DY-.3,.14,-6.74+i*1.5,(DY-.3)/2,3.22));part(mergeGeometries(g),alu,0,-2,.05)}
function truss(a,b,s=.42){const g=[],d=b.clone().sub(a),L=d.length(),u=d.clone().normalize();let p=Math.abs(u.y)>.9?V(1,0,0):V(0,1,0);const q=u.clone().cross(p).normalize();p=q.clone().cross(u).normalize();
 const c=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>p.clone().multiplyScalar(i*s/2).add(q.clone().multiplyScalar(j*s/2)));
 c.forEach(o=>g.push(rod(a.clone().add(o),b.clone().add(o),.045)));
 const n=Math.round(L/.6);for(let k=0;k<n;k++)for(let f=0;f<4;f++){const A=a.clone().addScaledVector(u,L*k/n).add(c[f]),B=a.clone().addScaledVector(u,L*(k+1)/n).add(c[(f+1)%4]);g.push(rod(A,B,.022))}
 return mergeGeometries(g)}
const TY=11.2;
[[-6.9,2.6],[6.9,2.6],[-6.9,-4.8],[6.9,-4.8]].forEach(([x,z],i)=>part(truss(V(x,0,z),V(x,TY+.4,z)),alu,0,-13,.1+i*.05));
part(truss(V(-7.3,TY,2.6),V(7.3,TY,2.6)),alu,0,9,.3);
part(truss(V(-7.3,TY,-4.8),V(7.3,TY,-4.8)),alu,0,9,.36);
part(truss(V(-7.3,TY-1.6,-1.2),V(7.3,TY-1.6,-1.2)),alu,0,9,.42);
for(const s of[-1,1]){part(truss(V(s*6.9,TY,2.6),V(s*6.9,TY,-4.8)),alu,0,9,.42);
 const G=new THREE.Group();stage.add(G);parts.push({G,dy:9,delay:.5});let y=10.4,z=3.3,an=-.03;
 for(let i=0;i<9;i++){const m=new THREE.Mesh(box(1.55,.5,.75),blk2);m.position.set(s*5.35,y,z);m.rotation.x=an;const gr=new THREE.Mesh(box(1.42,.4,.04,0,0,.39),std(0x3a3d42,.8,.4));m.add(gr);const hn=new THREE.Mesh(box(.42,.42,.05,0,0,.4),blk);m.add(hn);G.add(m);y-=.52*Math.cos(an);z-=.52*Math.sin(-an)*.6;an+=.028}
 const g=[];for(let i=0;i<3;i++)g.push(box(1.35,.72,1.0,s*(4.2+i*1.42)-s*.6,.37,4.2),box(1.35,.72,1.0,s*(4.2+i*1.42)-s*.6,1.11,4.2));part(mergeGeometries(g),blk2,0,-2,.5);
}
// fronte: monitor e sub
{const g=[];[-3,-1,1,3].forEach(x=>{const b=box(.95,.5,.6);b.rotateX(-.5);b.translate(x,DY+.25,2.55);g.push(b)});part(mergeGeometries(g),blk2,0,4,.55)}
// pedana e batteria
part(box(3.4,.7,2.6,0,DY+.35,-2.9),blk,0,4,.55);
{const g=[],h=[],cy=(R,hh,x,y,z,rx=0)=>{const c=new THREE.CylinderGeometry(R,R,hh,20);c.rotateX(rx);c.translate(x,y,z);return c};const y=DY+.7;
 g.push(cy(.42,.5,0,y+.42,-2.2,Math.PI/2),cy(.24,.24,-.42,y+1.02,-2.3,.35),cy(.24,.24,.12,y+1.02,-2.3,.35),cy(.32,.42,.95,y+.55,-2.6),cy(.24,.18,-.95,y+.72,-2.5));
 h.push(cy(.42,.02,-1.15,y+1.55,-2.6,.25),cy(.45,.02,1.1,y+1.6,-2.7,.25),cy(.28,.02,-1.3,y+1.1,-2.2));
 part(mergeGeometries(g),std(0xc8471b,.3,.2),0,5,.62);part(mergeGeometries(h),std(0xd9b25a,.25,.9),0,5,.66)}
{const g=[];for(const s of[-1,1])for(let k=0;k<2;k++)g.push(box(.95,1.05,.5,s*(3+k*1.05),DY+.55,-2.8),box(.95,.45,.5,s*(3+k*1.05),DY+1.32,-2.8));part(mergeGeometries(g),blk2,0,5,.6)}
{const g=[rod(V(0,DY,1.4),V(0,DY+1.55,1.4),.025),rod(V(0,DY+1.55,1.4),V(0,DY+1.62,1.75),.045)];part(mergeGeometries(g),alu,0,5,.7)}
// ledwall
const spec=new THREE.DataTexture(new Uint8Array(16*4),16,1);spec.magFilter=spec.minFilter=THREE.NearestFilter;
const led=new THREE.ShaderMaterial({uniforms:{t:{value:0},on:{value:0},live:{value:0},sp:{value:spec},p:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec2 u;uniform float t,on,live,p;uniform sampler2D sp;void main(){vec2 g=u*vec2(16.,20.);float a=texture2D(sp,vec2((floor(g.x)+.5)/16.,.5)).r;a=mix(.12+.1*sin(floor(g.x)*.7+t*2.),a*.95,live);float row=(floor(g.y)+.5)/20.;vec2 f=fract(g);float c=step(.12,f.x)*step(f.x,.88)*step(.16,f.y)*step(f.y,.84);float l=step(row,a);vec3 lo=vec3(1.,.36,.1),hi=vec3(.1,.85,.8);vec3 col=mix(lo,hi,smoothstep(.25,.8,row)*live);vec3 o=col*(l*c*.8+.03*c)+vec3(.008);gl_FragColor=vec4(o*on*(1.+.5*p),1.);}`});
{const G=part(box(9.4,5.6,.25,0,DY+3.7,-4.35),blk,0,9,.45);const m=new THREE.Mesh(new THREE.PlaneGeometry(9.1,5.3),led);m.position.set(0,DY+3.7,-4.2);G.add(m)}
// ---- teste mobili e fasci
const N3=`float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const LEN=24,cone=new THREE.CylinderGeometry(.13,1.25,LEN,28,1,true);cone.translate(0,-LEN/2,0);
const heads=[];
const addHead=(x,y,z,up,row)=>{const H=new THREE.Group();H.position.set(x,y,z);stage.add(H);
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color()},i:{value:0},t:{value:0}},
 vertexShader:'varying vec3 w,nn,vv;varying float k;void main(){k=-position.y/24.;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;nn=normalize(mat3(modelMatrix)*normal);vv=normalize(cameraPosition-w);gl_Position=projectionMatrix*viewMatrix*q;}',
 fragmentShader:N3+`varying vec3 w,nn,vv;varying float k;uniform vec3 c;uniform float i,t;void main(){float e=pow(abs(dot(normalize(nn),normalize(vv))),1.6);float f=pow(1.-k,1.7)*(.35+.65*exp(-k*5.));float z=.45+.9*n(w*.55+vec3(t*.35,-t*.12,t*.2))*n(w*1.3-vec3(t*.3,0.,0.))*1.6;gl_FragColor=vec4(c*i*e*f*z,1.);}`});
 const P=new THREE.Group();H.add(P);const cn=new THREE.Mesh(cone,mat);P.add(cn);
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.2,.24,.5,14),blk2);body.position.y=.1;P.add(body);
 const lens=new THREE.Mesh(new THREE.CircleGeometry(.19,18),new THREE.MeshBasicMaterial({color:0}));lens.rotation.x=Math.PI/2;lens.position.y=-.17;P.add(lens);
 const yo=new THREE.Mesh(box(.6,.12,.3,0,up?-.35:.4,0),blk);H.add(yo);
 heads.push({P,H,mat,lens,up,row,x,n:heads.length});parts.push({G:H,dy:up?4:9,delay:.55,base:y})};
for(let i=0;i<7;i++)addHead(-5.1+i*1.7,TY-.75,2.6,0,0);
for(let i=0;i<6;i++)addHead(-4.6+i*1.84,TY-2.35,-1.2,0,1);
for(let i=0;i<4;i++)addHead([-5.6,-4.6,4.6,5.6][i],DY+.45,-3.6,1,2);
// luci vere
const key=[];for(let i=0;i<4;i++){const l=new THREE.SpotLight(0xffffff,0,60,.62,.8,1.2);l.position.set(-5+i*3.33,TY-1,4);l.target.position.set(-3+i*2,DY,-1);sc.add(l,l.target);key.push(l)}
const backL=new THREE.PointLight(0xffffff,0,60,1.3);backL.position.set(0,7,-2);sc.add(backL);
const front=new THREE.PointLight(0xffffff,0,40,1.4);front.position.set(0,6,9);sc.add(front);
const rim=new THREE.DirectionalLight(0xffffff,0);rim.position.set(0,9,-9);sc.add(rim);
const hz=[];for(const [z,k] of[[-3.6,.9],[3.6,1],[9,.7]]){const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color()},t:{value:0},k:{value:k}},vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:N3+'varying vec3 w;uniform vec3 c;uniform float t,k;void main(){vec3 p=vec3(w.x*.22-t*.22,w.y*.38,w.z+t*.16);float f=n(p)*.55+n(p*2.3)*.3+n(p*5.1)*.15;f=smoothstep(.36,.8,f);float e=smoothstep(12.,2.,w.y)*smoothstep(-.1,1.6,w.y)*smoothstep(15.,5.,abs(w.x));gl_FragColor=vec4(c*f*e*k,1.);}'});const p=new THREE.Mesh(new THREE.PlaneGeometry(32,14),m);p.position.set(0,6.9,z);p.renderOrder=3;sc.add(p);hz.push(m)}
// ---- persone
const person=(arms)=>{const g=[];const b=new THREE.CapsuleGeometry(.23,.75,3,8);b.scale(1,1,.7);b.translate(0,1.0,0);g.push(b.toNonIndexed());const h=new THREE.SphereGeometry(.145,9,7);h.translate(0,1.72,0);g.push(h.toNonIndexed());
 const L=(a,b,w)=>g.push(rod(a,b,w).toNonIndexed());
 if(arms==2){L(V(-.22,1.38,0),V(-.36,1.75,.03),.06);L(V(-.36,1.75,.03),V(-.28,2.2,0),.05);L(V(.22,1.38,0),V(.36,1.75,.03),.06);L(V(.36,1.75,.03),V(.28,2.2,0),.05)}
 else if(arms==1){L(V(.22,1.38,0),V(.33,1.78,.03),.06);L(V(.33,1.78,.03),V(.27,2.25,0),.05);L(V(-.24,1.38,0),V(-.3,.85,.05),.06)}
 else{L(V(-.24,1.38,0),V(-.3,.85,.05),.06);L(V(.24,1.38,0),V(.3,.85,.05),.06)}
 const hd=(x,y)=>{const q=new THREE.SphereGeometry(.075,6,5);q.scale(1,1.3,.7);q.translate(x,y,0);g.push(q.toNonIndexed())};if(arms==2)hd(-.28,2.25);if(arms)hd(arms==1?.27:.28,arms==1?2.3:2.25);
 L(V(-.1,0,0),V(-.1,.7,0),.09);L(V(.1,0,0),V(.1,.7,0),.09);return mergeGeometries(g)};
const crowd=[];const cm=std(0x1b1c22,.8);
{const all=[];let n=0;for(let row=0;row<25;row++)for(let c=0;c<40;c++){const z=7.2+row*.78+(rnd()-.5)*.4,x=(c-19.5)*.62+(row%2)*.3+(rnd()-.5)*.28;all.push({x,z,s:.92+rnd()*.16,ph:rnd(),ry:(rnd()-.5)*.6,d:rnd(),k:rnd()<.42?2:rnd()<.55?1:0})}
 for(let k=0;k<3;k++){const a=all.filter(o=>o.k==k),m=new THREE.InstancedMesh(person(k),cm,a.length);m.frustumCulled=false;sc.add(m);crowd.push({m,a})}}
const band=[];[[0,DY,.95,0],[-3.1,DY,.3,1],[3.1,DY,.3,1],[0,DY+.35,-3.4,2]].forEach(([x,y,z,k])=>{const m=new THREE.Mesh(person(k==0?1:0),std(0x23242a,.7));const G=new THREE.Group();G.add(m);if(k==1){const g=new THREE.Mesh(box(1.25,.13,.09),std(0xc8471b,.3,.2));g.position.set(.12,1.12,.27);g.rotation.z=.32;G.add(g)}G.position.set(x,y,z);G.userData={x,y};sc.add(G);band.push(G)});
// coriandoli
const CN=420,conf=new THREE.InstancedMesh(new THREE.PlaneGeometry(.17,.1),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),CN),cf=[];conf.frustumCulled=false;sc.add(conf);
for(let i=0;i<CN;i++){const s=i%2?1:-1;cf.push({x:s*5.8,vx:-s*(1+rnd()*5),vy:13+rnd()*9,vz:2+rnd()*8,a:rnd()*6,w:4+rnd()*8});conf.setColorAt(i,new THREE.Color([0xff6b2c,0xf6efe2,0x2fd6c6][i%3]))}
// ---- riflesso
const mrt=new THREE.WebGLRenderTarget(RW/2,RH/2,{type:THREE.HalfFloatType}),mcam=cam.clone(),mM=new THREE.Matrix4();
const wet=new THREE.ShaderMaterial({transparent:true,uniforms:{m:{value:mrt.texture},M:{value:mM},a:{value:0},t:{value:0}},vertexShader:'uniform mat4 M;varying vec4 q;varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;q=M*vec4(w,1.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
fragmentShader:N3+`uniform sampler2D m;uniform float a,t;varying vec4 q;varying vec3 w;void main(){float p=n(vec3(w.xz*.33,1.))*.65+n(vec3(w.xz*1.1,4.))*.35;float pud=smoothstep(.36,.56,p);vec2 u=q.xy/q.w;float d=length(w-cameraPosition);vec2 j=vec2(n(vec3(w.xz*7.,t*1.5))-.5,n(vec3(w.xz*7.+9.,t*1.5))-.5)*mix(.035,.007,pud);vec3 c=vec3(0.);float s=0.;for(int i=-3;i<=3;i++){float k=1.-abs(float(i))/4.;c+=texture2D(m,u+j+vec2(0.,float(i)*mix(.013,.0025,pud))).rgb*k;s+=k;}c/=s;vec3 V=normalize(cameraPosition-w);float fr=mix(.3,1.,pow(1.-abs(V.y),3.));gl_FragColor=vec4(c*fr*mix(.7,1.7,pud),a*mix(.62,.93,pud)*smoothstep(55.,30.,d));}`});
const wetP=new THREE.Mesh(new THREE.PlaneGeometry(70,60),wet);wetP.rotation.x=-Math.PI/2;wetP.position.set(0,.02,12);sc.add(wetP);
function mirror(){mcam.copy(cam);const e=cam.position,d=V(0,0,0);cam.getWorldDirection(d);mcam.position.set(e.x,-e.y,e.z);mcam.up.set(0,-1,0).set(0,1,0);mcam.lookAt(e.x+d.x,-e.y-d.y,e.z+d.z);mcam.updateMatrixWorld();mcam.projectionMatrix.copy(cam.projectionMatrix);
 mM.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
 wetP.visible=ground.visible=false;const tm=r.toneMapping;r.toneMapping=THREE.NoToneMapping;r.setRenderTarget(mrt);r.clear();r.render(sc,mcam);r.setRenderTarget(null);r.toneMapping=tm;wetP.visible=ground.visible=true}
// ---- regia
const day=C(0xa9c4d8),night=C(0x05070c),warm=C(0xffe2bd),org=C(0xff6a26),tea=C(0x1fd0c4),cream=C(0xfff0d8),tmp=C(0);
const mt=new THREE.Matrix4(),mq=new THREE.Quaternion(),me=new THREE.Euler(),mp=V(0,0,0),ms=V(1,1,1);
const CK=[[0,3,5.2,29,0,6.4],[T.raw,-2,4.2,28,0,6.2],[T.raw+.001,9,6.5,28,0,5.6],[S[0],3,5.6,29.5,0,5.8],[S[1],-5,4.4,26,0,6.2],[S[2],4,3.4,26,0,6.8],[S[3],-3,2.6,25,0,5.9],[S[4]-.3,2,3.4,25,0,5.6],[S[4]+1.6,0,6.6,31,0,5.8],[S[5],-3,5.4,31,0,6.4],[T.drop,-4,4.6,30,0,6.6],[T.card,5,6.2,27.5,0,6.4],[T.end,-2,7,31,0,6.4]].map(k=>[...k,-1]);
const camera=opt.camera||mover(cam,CK);
const update=(t)=>{
 const fin=opt.fin?opt.fin(t):t<T.raw, a=i=>fin?1:ss(S[i],S[i]+.7,t), L=i=>fin?9:t-S[i];
 const s1=a(0),s2=a(1),s3=a(2),s4=a(3),s5=a(4),s6=a(5),live=fin||t>=T.drop;
 const beat=(t-T.drop)/TL.beat+400,bi=Math.floor(beat),pulse=Math.exp(-(beat-bi)*3.2),P=s6*pulse,bar=Math.floor(bi/4);
 sc.background.lerpColors(day,night,s1);sc.fog.color.copy(sc.background);sc.fog.density=.012*s1;
 hemi.intensity=mix(2.4,.22+.5*s2*(1-s3),s1);hemi.color.lerpColors(C(0xffffff),C(0x5b79a8),s1);hemi.groundColor.lerpColors(C(0xb8b8b8),C(0x0a0c12),s1);sun.intensity=mix(1.5,0,s1);
 gmat.color.lerpColors(C(0x8d9194),C(0x15171b),s1);
 raw.visible=!fin&&s2<.5;raw.children.forEach((m,i)=>m.scale.y=Math.max(.001,1-ss(S[1]-.12,S[1]+.22,t)));
 stage.visible=fin||t>=S[1];parts.forEach(p=>{const k=fin?1:back((L(1)-p.delay*1.35)/.55);p.G.position.y=(p.base||0)+p.dy*(1-k);p.G.visible=k>0.001});
 // luce base (prima dei fasci: controluce blu, poi piazzato caldo)
 const wk=s2*(1-.55*s3);backL.color.lerpColors(C(0x4f7fd0),tmp.copy(org),s6*.6);backL.intensity=(s1*70)*(1-.55*s3)+s6*40*pulse;
 front.color.copy(warm);front.intensity=mix(s1*6,95,wk)*(1-.55*s5);
 led.uniforms.t.value=t;led.uniforms.on.value=mix(.5*s2,1,s3)*(fin?1:ss(.9,1.3,L(1)));led.uniforms.live.value=s6;led.uniforms.p.value=P;
 const sp=TL.spec[Math.min(TL.nf-1,Math.round(t*30))];for(let i=0;i<16;i++)spec.image.data[i*4]=sp[i]*255;spec.needsUpdate=true;
 heads.forEach((h,i)=>{const u=h.n%7,ph=u*.55;let tilt,pan;
  const slow=Math.sin(t*.7+ph);
  tilt=h.up?Math.PI-.35-.1*slow:-.55-.18*Math.sin(t*.6+h.row);pan=(h.x/5)*(h.up?-.45:.42)+.1*slow;
  if(s6){const m=bar%3,sw=Math.sin((beat*Math.PI/2)+ph),fan=(h.x/5)*(.9*Math.cos(beat*Math.PI/4));const tl=h.up?Math.PI-.4+.25*sw:-.75+.35*(m==1?sw:Math.cos(beat*Math.PI/4+h.row)),pn=m==0?fan:m==1?.55*sw:-(h.x/5)*.6+.25*sw;tilt=mix(tilt,tl,s6);pan=mix(pan,pn,s6)}
  h.P.rotation.set(tilt,0,pan,'ZXY');
  const pop=fin?1:cl((L(2)-i*.055)/.12);const chase=(h.n+bi)%2?1:.35;let it=pop*mix(1.0,(.45+1.15*pulse)*(live?1:chase),s6);
  tmp.copy(warm);const alt=C((h.row+(live?bar:bi))%2?0xff6a26:0x1fd0c4);if(h.row==1&&live)alt.copy(cream);tmp.lerp(alt,s6);
  h.mat.uniforms.c.value.copy(tmp);h.mat.uniforms.i.value=it*.5;h.mat.uniforms.t.value=t;h.P.children[0].visible=pop>0;h.lens.material.color.copy(tmp).multiplyScalar(it*3)});
 key.forEach((l,i)=>{const k=fin?1:cl((L(2)-i*.15)/.2);l.intensity=k*mix(95,60+110*pulse,s6);l.color.copy(warm).lerp(C((i+bi)%2?0xff6a26:0x1fd0c4),s6*.75)});
 cm.color.setHex(0x2c2e36);rim.intensity=s5*mix(1.5,.9+1.9*pulse,s6);rim.color.copy(warm).lerp(C(bar%2?0xff6a26:0x1fd0c4),s6*.7);
 hz.forEach(m=>{m.uniforms.t.value=t;m.uniforms.c.value.lerpColors(C(0x2f62c0),warm,s3).multiplyScalar(s1*mix(.55,.1,s3))});
 const st=fin?9:L(4);crowd.forEach(({m,a})=>{m.visible=st>0;if(!m.visible)return;a.forEach((o,i)=>{const k=back((st-(o.z-7)/20*.9-o.d*.25)/.4),j=Math.abs(Math.sin((beat+o.ph*.22)*Math.PI))*mix(.07,.24,s6);me.set(0,Math.PI+o.ry,Math.sin(beat*Math.PI/2+o.ph*2)*.06);mq.setFromEuler(me);mp.set(o.x,j-2.3*(1-k),o.z);ms.setScalar(o.s);m.setMatrixAt(i,mt.compose(mp,mq,ms))});m.instanceMatrix.needsUpdate=true});
 band.forEach((G,i)=>{G.visible=st>0;const k=back(st/.4);G.position.y=G.userData.y+Math.abs(Math.sin(beat*Math.PI+i))*.07*(1+s6)-2.2*(1-k);G.rotation.y=Math.sin(t*1.3+i*2)*.25});
 const ct=fin?t+.35:t-T.drop;conf.visible=ct>0&&ct<7;if(conf.visible){cf.forEach((o,i)=>{const dr=1.5,q=(1-Math.exp(-dr*ct))/dr;const y=1.8+o.vy*1.35*q-2.1*Math.max(0,ct-q);mp.set(o.x+o.vx*1.3*q+Math.sin(ct*2+o.a)*.4,y,3+o.vz*q);me.set(o.a+ct*o.w,o.a*2+ct*o.w*.7,0);mq.setFromEuler(me);ms.setScalar(y<0?0:1);conf.setMatrixAt(i,mt.compose(mp,mq,ms))});conf.instanceMatrix.needsUpdate=true}
 camera(t);r.toneMappingExposure=1;
 wet.uniforms.a.value=fin?1:ss(0,1.1,L(3));wet.uniforms.t.value=t;wetP.visible=true;if(s4>0)mirror();wetP.visible=s4>0;
 return{bloom:.12*s2+.2*s3,exposure:mix(.95,1.12,s1)}};
return{scene:sc,camera:cam,update,pulse:t=>{const b=(t-T.drop)/TL.beat+400;return Math.exp(-(b-Math.floor(b))*3.2)},stage,raw,ground}}

