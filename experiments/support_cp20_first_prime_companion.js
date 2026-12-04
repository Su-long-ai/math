#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const p=107,Q=167,h=73647;
const R=[[3,42,5,7],[8,358,249,312],[46,15,4,30],[44,16,25,2],[69,45,52,59],[188,118,97,194]];
const m=(a,q)=>((a%q)+q)%q, f=x=>x*x*x, B=(x,y)=>x*x+x*y+y*y, S=x=>x.map(f);
const inv=(a,q)=>{let e=q-2,y=1,z=m(a,q);assert(z);for(;e;e>>=1,z=m(z*z,q))if(e&1)y=m(y*z,q);return y;};
const div=(a,b,q)=>m(a*inv(b,q),q);
const U=R.map(([x,w,y,z])=>[x,y]), V=R.map(([x,w,y,z])=>[z,w]);
const A=R.flat(), g=([x,y])=>f(x)-f(y);
for(const q of [p,Q])assert(new Set(A.flatMap(x=>[m(x,q),m(-x,q)])).size===48&&
                           new Set(A.flatMap(x=>[m(f(x),q),m(-f(x),q)])).size===48);
const C=m(g(U[0]),p);
assert(C&&R.every((_,i)=>m(g(U[i]),p)===C&&g(U[i])-g(V[i])===h)&&m(h,Q)===0&&m(h,p)!==0);
const N=U.map(e=>A.reduce((s,x)=>s+A.filter(y=>x!==y&&m(f(x)-f(y)-g(e),Q)===0).length,0));
const tag=(i,b)=>[R[i][0],R[i][2+b]];
const first=(c,T)=>{for(const a of T.slice(0,2))for(const v of T.slice(2)){
 if(a-v!==c[0]-c[1]&&g([a,v])!==g(c))return[a,v];}return null;};
function probe(c,d,q,allowZero) {
 const [x,y]=c,[a,v]=d, j=x-y,r=a-v,G=g(c),D=g(d);
 if(![j,r,G,D,j-r,a-x,v-y,G-D].slice(0,allowZero?7:8).every(z=>m(z,q)))return null;
 const den=m(m(j*G,q)*m((a-x)*B(v,y)-(v-y)*B(a,x),q),q);
 const num=m(m(f(a)-f(x),q)*m(j*j*B(a,v)-G*r,q),q);
 if(!num||!den)return null;
 return [div(m(r*(G-D),q),j-r,q),div(num,den,q)];
}
const M=[], K=R.length;
let twoPrimeWalks=0,pPort1Zeros=0,qlive=0,badFirst=0,pdead=0;
for(let i=0;i<K;i++){M[i]=[];for(let j=0;j<K;j++){M[i][j]=[];if(i===j)continue;
 for(let l=0;l<2;l++){
  const c=tag(i,l),d=first(c,R[j]);
  if(!d||String(d)!==String(U[j])){badFirst++;continue;}
  const a=probe(c,d,Q,false);if(!a)continue;
  qlive++;
  const b=probe(c,d,p,l===0);if(!b){pdead++;continue;}
  if(!l){assert.equal(b[0],0);pPort1Zeros++;}
  M[i][j][l]=[a,b];
 }
}}
function phase(r,s,u,i,prime){
 const a=M[r][s][0][i],b=M[r][u][1][i];
 return [m(b[0]-a[0],prime),div(b[1],a[1],prime)];
}
const joined=new Map(), Klabel=new Map(), qLabels=new Map(), centerPair=new Map();
let count=0,pPrincipal=0,QPrincipal=0,pAdditive=0,pMellin=0,checkR=0;
const mask=7;
for(let i=0;i<K;i++)for(let s=0;s<K;s++)for(let u=0;u<K;u++)
 if(new Set([i,s,u]).size===3&&(mask>>s&1)&&!(mask>>u&1)&&M[i][s][0]&&M[i][u][1]){
  const qphase=phase(i,s,u,0,Q),pphase=phase(i,s,u,1,p);
  const k=[s,u].join(',');
  if(!joined.has(k))joined.set(k,[]);
  joined.get(k).push({i,s,u,qphase,pphase});
  twoPrimeWalks++;
 }
for(const W of joined.values())for(const e of W)for(const e1 of W){
 if(e.i===e1.i)continue;
 const [i,j,s,u]=[e.i,e1.i,e.s,e.u];
 assert.equal(String([s,u]),String([e1.s,e1.u]));
 const H=m(e.pphase[0]-e1.pphase[0],p), Vp=div(e.pphase[1],e1.pphase[1],p);
 const hQ=m(e.qphase[0]-e1.qphase[0],Q), VQ=div(e.qphase[1],e1.qphase[1],Q);
 const c=tag(i,1), c1=tag(j,1), J=c[0]-c[1],J1=c1[0]-c1[1], d=U[u], r=d[0]-d[1];
 const A=m(g(c)-C,p),A1=m(g(c1)-C,p);
 assert(A&&A1);
 assert.equal(H,m(r*(div(A,J-r,p)-div(A1,J1-r,p)),p));checkR++;
 const rr=new Set();
 for(let t=1;t<p;t++)if(m(J-t,p)&&m(J1-t,p)&&m(t*(div(A,J-t,p)-div(A1,J1-t,p)),p)===H)rr.add(t);
 assert(rr.has(m(r,p))&&rr.size<=2);
 for(const [map,key] of [[Klabel,[H,Vp]],[qLabels,[hQ,VQ]],[centerPair,[i,j,H,Vp]]]){
  const k=key.join(',');map.set(k,(map.get(k)||0)+1);
 }
 count++;pPrincipal+= +(H===0&&Vp===1);QPrincipal+= +(hQ===0&&VQ===1);
 pAdditive+= +(H===0);pMellin+= +(Vp===1);
}
const peak=m=>Math.max(...m.values());
assert(twoPrimeWalks>0&&count>0&&checkR===count&&QPrincipal===0&&peak(centerPair)<=4);
console.log(JSON.stringify({p,Q,h,N,K,C,qlive,badFirst,pdead,pPort1Zeros,twoPrimeWalks,count,pPrincipal,QPrincipal,pAdditive,pMellin,pLabelPeak:peak(Klabel),QLabelPeak:peak(qLabels),pFixedCenterPeak:peak(centerPair),checkedR:checkR}));
