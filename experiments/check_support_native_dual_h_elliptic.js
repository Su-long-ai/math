#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const records=[[3n,7n,8n,23n],[12n,24n,37n,42n],[6n,61n,112n,118n],[14n,21n,16n,28n]];
const t=11339n,p=23,mod=x=>(x%p+p)%p, rdc=x=>mod(Number(x%BigInt(p))), inv=x=>Array.from({length:p},(_,i)=>i).find(y=>mod(x*y)===1);
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(n,d=1n)=>{if(d<0n){n=-n;d=-d;}const c=gcd(n,d);return [n/c,d/c];};
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),add=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]];
const cv=Qx=>mod(rdc(Qx[0])*inv(rdc(Qx[1]))),f=x=>x**3n;
const raw=([x,y,u,v])=>({j:x-y,k:u-v,Z:(x-y)*(u-v),g:f(x)-f(y),t0:f(x)-f(y)-f(u)+f(v)});
const data=records.map(raw);
assert(new Set(records.flat()).size===16 && data.every(E=>E.t0===t) && t%BigInt(p)===0n);
const D=Q(data[0].g+data[1].g-t,data[0].Z);
const Bco=[Q(0n),Q(0n),Q(0n)]; // constant, linear, quadratic
for(const i of [0,2,3]){
 const {Z,g}=data[i],j=[0,2,3].filter(h=>h!==i), y=add(Q(g*(g-t),Z),neg(mul(D,Q(g))));
 const z1=data[j[0]].Z,z2=data[j[1]].Z, L=mul(y,Q(1n,(Z-z1)*(Z-z2)));
 [Q(z1*z2),Q(-z1-z2),Q(1n)].forEach((a,h)=>Bco[h]=add(Bco[h],mul(a,L)));
}
const [C,B,A]=Bco;
for(const {Z,g} of data){
 const test=mul(Q(Z),add(add(add(mul(A,Q(Z*Z)),mul(B,Q(Z))),C),mul(D,Q(g))));
 assert(test[1]===1n&&test[0]===g*(g-t));
}
const [aa,bb,cc,dd]=[A,B,C,D].map(cv);assert([aa,bb,cc,dd].join(',')==='12,1,12,17');
const native=E=>[rdc(E.j),rdc(E.k),rdc(E.Z),rdc(E.g)];
function H(src,tgt){
 const [j,k,P,G]=src,[r,s,Z,g]=tgt,a=mod((r-j)*(s-k)),b=mod((r+j)*(s+k));
 if(!a||!b)return null;
 return [mod((g-G)*(Z-P)*inv(a)),mod((g+G)*(Z-P)*inv(b))];
}
assert(H(native(data[0]),native(data[1])).join()==='0,0'); // Genuine private Z-axis.
const pair=H(native(data[2]),native(data[3]));assert(pair[0]===0&&pair[1]!==0); // Genuine private score axis.
const chords=new Map();
for(let x=0;x<p;x++)for(let y=0;y<p;y++){
 const g=mod(x**3-y**3);if(!g)continue;
 if(!chords.has(g))chords.set(g,[]);chords.get(g).push([x,y,mod(x-y)]);
}
let trials=0,maxFib=0,outputs=new Map(),zeros=0;
const source=native(data[0]);
for(const [g,Cs] of chords)for(const[x,y,r]of Cs)for(const[u,v,s]of Cs){
 const Z=mod(r*s);
 if(![dd,-dd].some(d=>mod(g*g-Z*(aa*Z*Z+bb*Z+cc+d*g))===0))continue;
 const hs=H(source,[r,s,Z,g]);if(!hs)continue;
 if(!hs[0]&&!hs[1]){assert(Z===source[2]);zeros++;}
 else assert(Z!==source[2]);
 if(hs.every(Boolean)){const k=hs.join('|');outputs.set(k,(outputs.get(k)??0)+1);}
 trials++;
}
for(const v of outputs.values())maxFib=Math.max(maxFib,v);
assert(maxFib<=96&&zeros>0);
console.log('Two fully private exact native axes at t=11339,p=23. Native raw receiver chart records: '+trials+'; max unit dual fibre: '+maxFib+'; structural double-zero types: '+zeros);
