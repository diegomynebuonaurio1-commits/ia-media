// Funzioni comuni alle scene
import * as THREE from 'three';
export const RW=720,RH=1280;
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
export const back=x=>{x=cl(x);const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z),C=x=>new THREE.Color(x);
export const rng=(sd=7)=>()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
export const box=(w,h,d,x=0,y=0,z=0)=>{const g=new THREE.BoxGeometry(w,h,d);g.translate(x,y,z);return g};
export const rod=(a,b,rad=.05)=>{const d=b.clone().sub(a),g=new THREE.CylinderGeometry(rad,rad,d.length(),6);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()));const m=a.clone().add(b).multiplyScalar(.5);g.translate(m.x,m.y,m.z);return g};
export const std=(c,ro=.6,me=0)=>new THREE.MeshStandardMaterial({color:c,roughness:ro,metalness:me});
// camera: lista di [t, x,y,z, mirax,miray,miraz]; movimento morbido tra un punto e l'altro
export const mover=(cam,K)=>t=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],k=cl((t-a[0])/(b[0]-a[0])),e=k*k*(3-2*k)*.6+k*.4,m=j=>mix(a[j],b[j],e);cam.position.set(m(1),m(2),m(3));cam.up.set(0,1,0);cam.lookAt(m(4),m(5),m(6));cam.updateMatrixWorld()};
