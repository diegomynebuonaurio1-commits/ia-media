// Scena 2: banco mixer in regia, con il palco (palco.js) sullo sfondo dal passaggio 5
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {cl,ss,mix,back,V,C,rng,std,mover} from '../lib.js';
import {create as palco} from './palco.js';
export function create({r,TL,T,S}){
const Z=30,rnd=rng(5);
const K=[[0,.7,1.98,Z+2.95,0,1.7,Z-1.2],[T.raw,-.3,1.92,Z+2.7,0,1.66,Z-1.2],[T.raw+.001,1.5,2.35,Z+2.7,0,1.02,Z],[S[0],.7,2.4,Z+2.75,0,1.02,Z],[S[1],-.8,2.2,Z+2.35,0,1.02,Z],[S[2]-.25,.35,1.95,Z+1.7,.05,.98,Z+.08],[S[2]+.9,.25,1.75,Z+1.75,0,1.14,Z-.1],[S[3],-.35,1.8,Z+1.75,0,1.12,Z-.1],[S[4]-.05,-1.35,1.85,Z+1.75,.12,1.0,Z],[S[4]+1,-.3,1.95,Z+2.85,0,1.68,Z-1.2],[S[5],.4,1.98,Z+2.7,0,1.68,Z-1.2],[S[5]+1.2,.45,1.9,Z+2.2,0,1.5,Z-1],[T.drop,-.35,1.92,Z+2.5,0,1.63,Z-1.2],[T.card,.6,2.05,Z+2.95,0,1.7,Z-1.2],[T.end,-.5,2.1,Z+3,0,1.7,Z-1.2]];
const night=t=>t<T.raw||t>=S[4],P=palco({r,TL,T,S},{fin:()=>true,camera:c=>0}),sc=P.scene,cam=P.camera,move=mover(cam,K);cam.near=.1;cam.updateProjectionMatrix();
const bg=sc.children.slice();               // tutto cio' che appartiene al palco
const env=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;
// studio neutro per i passaggi 1-4
const studio=new THREE.Group();sc.add(studio);{const m=new THREE.MeshLambertMaterial({color:0x8d959c});const f=new THREE.Mesh(new THREE.PlaneGeometry(60,60),m);f.rotation.x=-Math.PI/2;f.position.set(0,0,Z);studio.add(f)}
const hs=new THREE.HemisphereLight(0xffffff,0x9aa0a6,2),ds=new THREE.DirectionalLight(0xffffff,1.6);ds.position.set(3,6,Z+5);ds.target.position.set(0,1,Z);sc.add(hs,ds,ds.target);
const fill=new THREE.DirectionalLight(0xffb27a,0);fill.position.set(4,9,-14);fill.target.position.set(0,1,24);const amb=new THREE.PointLight(0x2a6f86,0,22,1.2);amb.position.set(0,6,24);sc.add(fill,fill.target,amb);
const con=new THREE.Group();con.position.set(0,.92,Z);sc.add(con);
// grezzo
const raw=new THREE.Group();con.add(raw);{const g=c=>new THREE.MeshLambertMaterial({color:c});[[1.56,.22,.9,0,0,0,0x9aa0a6],[.7,.42,.08,-.38,.36,-.42,0x737a81],[.7,.42,.08,.38,.36,-.42,0x737a81]].forEach(([w,h,d,x,y,z,c])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),g(c));m.position.set(x,y,z);raw.add(m)})}
// materiali: grigi fino al passaggio 4
const mats=[],mat=(c,ro,me,em)=>{const m=new THREE.MeshStandardMaterial({color:0xa7adb3,roughness:.9,metalness:0,envMap:env,envMapIntensity:0});m.userData={g:C(em??0xa7adb3),c:C(c),ro,me};mats.push(m);return m};
const metal=mat(0x2b2e34,.34,.85,0x8f969d),plast=mat(0x15161a,.55,.1,0x7d848b),wood=mat(0x7a4322,.42,0,0xb3b8bd),cap=mat(0xe9e4da,.35,.05,0xd5d9dc),knob=mat(0x0f1013,.3,.3,0x6b7279),alu=mat(0xc3c8cf,.24,.95,0xc2c7cc),rub=mat(0x101114,.8,0,0x8a9198);
{const c=document.createElement('canvas');c.width=512;c.height=64;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,512,64);for(let i=0;i<150;i++){g.strokeStyle=`rgba(40,14,0,${.08+rnd()*.24})`;g.lineWidth=.5+rnd()*2;const y=rnd()*64;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(150,y+rnd()*12-6,350,y+rnd()*12-6,512,y+rnd()*8-4);g.stroke()}wood.map=new THREE.CanvasTexture(c);wood.map.colorSpace=THREE.SRGBColorSpace}
const body=new THREE.Group();con.add(body);const TILT=.15,top=new THREE.Group();top.rotation.x=TILT;body.add(top);
const rb=(w,h,d,q,x,y,z)=>{const g=new RoundedBoxGeometry(w,h,d,3,q);g.translate(x,y,z);return g},add=(p,g,m)=>{const o=new THREE.Mesh(g,m);p.add(o);return o};
add(top,rb(1.5,.12,.86,.018,0,-.02,0),metal);add(top,rb(1.5,.075,.13,.034,0,-.012,.47),rub);for(const s of[-1,1])add(top,rb(.045,.2,1.02,.018,s*.772,-.02,.02),wood);
add(body,rb(1.4,.1,.6,.02,0,-.16,-.02),plast);
for(const s of[-1,1]){const g=new THREE.CylinderGeometry(.03,.03,.85,12);g.translate(s*.5,-.55,0);add(body,g,alu);add(body,rb(.09,.04,.8,.015,s*.5,-.9,0),alu)}
// 3 blocchi da 8 canali
const N=24,DX=.054,X=i=>-.705+i*DX+Math.floor(i/8)*.026+.028,Y=.041;
const slots=new THREE.InstancedMesh(new THREE.BoxGeometry(.006,.002,.2),rub,N);top.add(slots);
const fcap=mergeGeometries([(()=>{const g=new RoundedBoxGeometry(.026,.02,.05,2,.006);return g.toNonIndexed()})()]),fads=new THREE.InstancedMesh(fcap,cap,N),lines=new THREE.InstancedMesh(new THREE.BoxGeometry(.0265,.0015,.004),new THREE.MeshBasicMaterial({color:0xff6b2c}),N);top.add(fads,lines);
const kg=new THREE.CylinderGeometry(.0135,.016,.022,20),knobs=new THREE.InstancedMesh(kg,knob,N*2),dots=new THREE.InstancedMesh(new THREE.BoxGeometry(.003,.002,.011),new THREE.MeshBasicMaterial({color:0xfbf4e8}),N*2);top.add(knobs,dots);
const btn=new RoundedBoxGeometry(.03,.01,.018,2,.004),bm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5}),bt=new THREE.InstancedMesh(btn,bm,N*3);top.add(bt);[slots,fads,lines,knobs,dots,bt].forEach(m=>m.frustumCulled=false);
// schermi
const scr=[];for(let k=0;k<3;k++){const c=document.createElement('canvas');c.width=640;c.height=400;const g=c.getContext('2d'),tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;const G=new THREE.Group();G.position.set((k-1)*.497,.27,-.4+(k==1?0:.035));G.rotation.set(-.32,(1-k)*.13,0,'YXZ');body.add(G);add(G,rb(.48,.32,.035,.014,0,0,0),metal);const m=new THREE.MeshBasicMaterial({map:tx,toneMapped:true});const p=add(G,new THREE.PlaneGeometry(.452,.2825),m);p.position.z=.0185;add(G,rb(.09,.2,.05,.01,0,-.2,-.03),alu);scr.push({c,g,tx,m,k})}
const NM=['CASSA','RULL.','CHARL.','TOM','TIMP.','OH SX','OH DX','BASSO','CHIT. 1','CHIT. 2','TAST.','SYNTH','VOCE','CORO 1','CORO 2','CLICK'];
function screen(s,t,on,live,lv){const {g,k}=s;g.fillStyle='#0a0d13';g.fillRect(0,0,640,400);g.globalAlpha=on;const F='"Sofia Sans Extra Condensed"';
 if(k!=1){const o=k==0?0:8;for(let i=0;i<8;i++){const x=14+i*78;g.fillStyle=['#ff6b2c','#1fb8ae','#e9b949','#7d8cff'][(i+o)>>2];g.fillRect(x,14,68,52);g.fillStyle='#0a0d13';g.font=`900 27px ${F}`;g.textAlign='center';g.fillText(NM[i+o],x+34,50);const L=lv(i+o);for(let q=0;q<22;q++){const a=q/22<L;g.fillStyle=a?(q>18?'#ff4b32':q>14?'#e9b949':'#35d08a'):'#1b212b';g.fillRect(x+6,374-q*13.4,40,10)}g.fillStyle='#fbf4e8';g.fillRect(x+52,374-(.35+.45*lv(i+o+3))*280,14,8)}}
 else{g.textAlign='left';g.fillStyle='#fbf4e8';g.font=`900 44px ${F}`;g.fillText('VOCE',22,50);g.fillStyle='#ff6b2c';g.fillText('EQ',120,50);g.strokeStyle='#1d2530';g.lineWidth=2;for(let i=0;i<9;i++){g.beginPath();g.moveTo(20+i*75,74);g.lineTo(20+i*75,384);g.stroke()}for(let i=0;i<5;i++){g.beginPath();g.moveTo(20,84+i*74);g.lineTo(620,84+i*74);g.stroke()}
  for(let i=0;i<48;i++){const h=lv(i/3)*(.75+.25*Math.sin(i*1.7+t*6))*250;g.fillStyle='rgba(31,184,174,.42)';g.fillRect(22+i*12.4,384-h,9,h)}
  const pt=[[.16,-.9,.05],[.34,-.28,.07],[.62,.36,.1],[.86,.22,.12]],y=u=>232-pt.reduce((a,[c,gg,w],j)=>a+gg*(1+.12*Math.sin(t*.9+j*2))*110*Math.exp(-(((u-c)/w)**2)),0)+(u<.08?(.08-u)*1500:0);g.beginPath();for(let i=0;i<=120;i++){const u=i/120;g.lineTo(20+u*600,Math.min(384,y(u)))}g.strokeStyle='#ff6b2c';g.lineWidth=6;g.stroke();pt.forEach(([c],j)=>{g.fillStyle='#fbf4e8';g.beginPath();g.arc(20+c*600,y(c),11,0,7);g.fill()})}
 g.globalAlpha=1;s.tx.needsUpdate=true}
// tavolo, lucetta, monitorino
const desk=new THREE.Group();sc.add(desk);const lampS=new THREE.SpotLight(0xffc98a,0,4,.75,.7,1.6);lampS.position.set(.35,1.95,Z+.15);lampS.target.position.set(0,.95,Z+.1);const lampL=new THREE.SpotLight(0xffc98a,0,4,.75,.7,1.6);lampL.position.set(-.5,1.95,Z+.15);lampL.target.position.set(-.25,.95,Z+.1);sc.add(lampS,lampS.target,lampL,lampL.target);
const goose=new THREE.Group();body.add(goose);for(const s of[-1,1]){const cv=new THREE.CatmullRomCurve3([V(s*.7,.05,-.38),V(s*.71,.42,-.36),V(s*.66,.6,-.2),V(s*.6,.57,-.06)]);add(goose,new THREE.TubeGeometry(cv,24,.007,8),plast);const h=new THREE.CylinderGeometry(.018,.026,.05,12);h.translate(s*.6,.545,-.055);add(goose,h,plast);const b=new THREE.Mesh(new THREE.CircleGeometry(.021,14),new THREE.MeshBasicMaterial({color:0xffd9a0}));b.rotation.x=Math.PI/2;b.position.set(s*.6,.519,-.055);goose.add(b);b.name='b'}
const M=new THREE.Matrix4(),q=new THREE.Quaternion(),p=V(0,0,0),s=V(1,1,1),e=new THREE.Euler(),col=C(0),grey=C(0x9aa1a8);
const base=Array.from({length:N},()=>.3+rnd()*.42);
const update=t=>{const fin=t<T.raw,L=i=>fin?9:t-S[i],a=(i,d=.6)=>fin?1:ss(0,d,L(i)),s1=a(0),s2=a(1),s3=a(2),s4=a(3,1),s5=a(4,.5),s6=a(5),ng=night(t);
 const o=P.update(t);bg.forEach(x=>{x.visible=ng&&x.visible});studio.visible=!ng;hs.visible=ds.visible=!ng;
 if(!ng){sc.background.setHex(0xaebfca);sc.fog.density=0;hs.intensity=mix(2.3,.75,s4);ds.intensity=mix(1.4,2.6,s4);if(s4>0)sc.background.lerp(C(0x59636d),s4);studio.children[0].material.color.setHex(0x8d959c).lerp(C(0x3c434b),s4)}
 const pl=P.pulse(t),fr=Math.min(TL.nf-1,Math.round(t*30)),lv=i=>{const b=TL.spec[fr],j=((i%16)+16)%16,f=Math.floor(j),v=b[f]*(1-(j-f))+b[(f+1)%16]*(j-f);return mix(.32+.2*Math.sin(i*2.1)+.05*Math.sin(t*3+i),cl(v*.95),s6)};
 fill.intensity=ng?.8+.9*pl*s6:0;amb.intensity=ng?34:0;lampS.intensity=lampL.intensity=ng?3.2:0;goose.visible=ng;
 raw.visible=!fin&&t<S[0]+.2;raw.scale.y=Math.max(.001,1-ss(S[0]-.1,S[0]+.2,t));body.visible=fin||t>=S[0];const k0=fin?1:back(L(0)/.6);body.scale.set(mix(.86,1,k0),k0||.001,mix(.86,1,k0));
 mats.forEach(m=>{const u=m.userData;m.color.lerpColors(u.g,u.c,s4);m.roughness=mix(.9,u.ro,s4);m.metalness=mix(0,u.me,s4);m.envMapIntensity=s4*(ng?.38+.25*pl*s6:1.05)});
 const pop=(i,d)=>fin?1:back((L(1)-d-i*.022)/.35),z=V(1,1,1);
 for(let i=0;i<N;i++){const f=i<16?lv(i):lv(i-10),pos=mix(base[i],cl(base[i]*.75+f*.38,.05,.98),s6),k=pop(i,0),zz=.3-pos*.17-.02;q.identity();
  p.set(X(i),Y+.001,.205);s.setScalar(Math.max(k,.001));slots.setMatrixAt(i,M.compose(p,q,s));p.set(X(i),Y+.014+(1-k)*.25,zz);fads.setMatrixAt(i,M.compose(p,q,s));p.y+=.0102;lines.setMatrixAt(i,M.compose(p,q,s));
  for(let j=0;j<2;j++){const k2=pop(i,.3+j*.12),an=-2.2+((i*37+j*53)%100)/100*4.2+s6*.35*Math.sin(t*2+i);e.set(0,-an,0);q.setFromEuler(e);s.setScalar(Math.max(k2,.001));p.set(X(i),Y+.012+(1-k2)*.2,-.3+j*.062);knobs.setMatrixAt(i*2+j,M.compose(p,q,s));p.x+=Math.sin(an)*.007*k2;p.z-=Math.cos(an)*.007*k2;p.y+=.0117*k2;dots.setMatrixAt(i*2+j,M.compose(p,q,s))}
  q.identity();for(let j=0;j<3;j++){const k3=pop(i,.55+j*.08);s.setScalar(Math.max(k3,.001));p.set(X(i),Y+.004,-.17+j*.034);bt.setMatrixAt(i*3+j,M.compose(p,q,s));const on=j==0?(i*7)%5<2:j==1?(i*5)%7<1:(s6>.5?f>.45:(i*3)%4<1),hue=j==0?0x35d08a:j==1?0xff4b32:0xffa53c;col.setHex(on?hue:0x33383f).multiplyScalar(on?(ng?2.6:1.25):1);col.lerpColors(grey,col.clone(),s3);bt.setColorAt(i*3+j,col)}}
 [slots,fads,lines,knobs,dots,bt].forEach(m=>{m.visible=fin||L(1)>=0;m.instanceMatrix.needsUpdate=true});bt.instanceColor.needsUpdate=true;bm.emissive.setHex(0);
 scr.forEach((S_,i)=>{const on=fin?1:cl((L(2)-i*.18)/.35);screen(S_,t,on,s6,lv);S_.m.color.setScalar(mix(1.0,ng?.95:1.1,on))});
 move(t);return ng?{bloom:.24,exposure:o.exposure}:{bloom:.05*s3,exposure:mix(.95,1.0,s4)}};
return{scene:sc,camera:cam,update,captionY:t=>t<T.raw||t>=S[4]+.5?1100:1500}}
