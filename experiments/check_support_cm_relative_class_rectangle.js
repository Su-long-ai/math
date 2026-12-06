#!/usr/bin/env node
"use strict";
// Exact native numerator, site cancellation, and physical same-score square rectangles.
const assert=(x,s)=>{if(!x)throw Error(s)};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const L=(c,s,x)=>c===0?[[1,x],[x,-s*s]]:[[1,x+2*c*s],[2*x-c*s,-c*s*x]];
const val=([a,b],y)=>a*y+b,det=([a,b],[u,v])=>a*v-b*u;
const rk=([a,b])=>{const d=Math.sign(a)*gcd(a,b);return (a/d)+"/"+(b/d)};
const primes=[];
for(let p=2;p<=15000;p++)if(primes.every(q=>q*q>p||p%q))primes.push(p);
const cache=new Map();
function fac(a){
 if(cache.has(a))return cache.get(a);
 let z=Math.abs(a),v=a<0?[[-1,1]]:[];
 for(const p of primes){if(p*p>z)break;let m=0;while(!(z%p)){z/=p;m++}if(m)v.push([p,m])}
 if(z>1)v.push([z,1]);cache.set(a,v);return v;
}
const mod=(x,p)=>(x%p+p)%p;
function cl(Z,p){
 const v=new Map();
 for(const [z,e] of Z)for(const [q,k] of fac(z))if(q!==-1||p===2)v.set(q,mod((v.get(q)||0)+e*k,p));
 return [...v].filter(([q,k])=>k!==0).sort((a,b)=>a[0]-b[0]);
}
const sk=v=>v.map(p=>p.join("^")).join("*");
let entries=0,pairs=0,aliases=0,one=0,checks=0,rectangles=0,privateRect=0,three=0,mixedShare=0;
for(const k of [0,2,-3,9]){
 const A=Array.from({length:17},(_,i)=>i+1), S=new Map();
 for(const x of A)for(const y of A)for(const u of A)for(const v of A){
  if(new Set([x,y,u,v]).size!==4)continue;
  const h=x-y,j=u-v,H=x*x+x*y+y*y+k,J=u*u+u*v+v*v+k;
  const s=h*H-j*J,N=j*H-h*J;
  if(!s||!N||2*N===s||2*N===-s)continue;
  assert(s+N===(h+j)*(H-J)&&s-N===(h-j)*(H+J),"physical score");
  if(!S.has(s))S.set(s,new Map());
  if(!S.get(s).has(N))S.get(s).set(N,[x,y,u,v]);
 }
 for(const [s,B] of S){
  const seen=new Map();
  for(const x of B.keys())for(const c of [0,1,-1]){
   const F=L(c,s,x),K=F.map(rk);
   for(const m of K){
    if(!seen.has(m))seen.set(m,[]);
    for(const [q,d,G,Q] of seen.get(m))if(q!==x&&K.filter(z=>Q.includes(z)).length===1){
     const residue=F.filter(f=>!Q.includes(rk(f))).concat(G.filter(f=>!K.includes(rk(f))));
     assert(residue.length===2&&det(residue[0],residue[1])!==0,"actual one shared site still leaves two nonproportional factors");
     for(const y of B.keys()){
      const Z=F.concat(G).map((f,i)=>[val(f,y),i<2?1:-1]);if(Z.some(e=>!e[0]))continue;
      const p=sk(cl(Z,2)),r=sk(cl(residue.map(f=>[val(f,y),1]),2));
      const same=F.find(f=>rk(f)===m),other=G.find(f=>rk(f)===m);
      const ratio=cl([[same[0],1],[other[0],-1]],2);
      assert(p===sk(cl([...residue.map(f=>[val(f,y),1]),...ratio.map(([q,e])=>[q,e])],2)),"true one-site proportionality constant retained");
     }
     mixedShare++;
    }
    seen.get(m).push([x,c,F,K]);
   }
  }
 }
 const big=[...S].sort((a,b)=>b[1].size-a[1].size).slice(0,5);
 for(const [s,B] of big){
  const Y=[...B.keys()].slice(0,19),m=Y.length;
  for(const c of [0,1,-1]){
   const R=Y.map(x=>L(c,s,x)), K=R.map(F=>F.map(rk));
   for(let i=0;i<m;i++)for(let j=0;j<m;j++){
    const x=Y[i],y=Y[j],F=R[i];
    assert((c===0?2:1)*val(F[0],y)*val(F[1],y)===2*(x+y)*(x*y-s*s)-c*s*(x-y)**2,"literal numerator");
    entries++;
   }
   for(let i=0;i<m;i++)for(let j=0;j<m;j++){
    const sh=K[i].filter(x=>K[j].includes(x)).length, F=R[i].concat(R[j]);
    const live=F.filter((f,t)=>!(t<2?K[j]:K[i]).includes(rk(f)));
    assert(live.length===4-2*sh,"distinct odd sites");if(sh===2)aliases++;if(sh===1)one++;pairs++;
    const Bins=new Map();
    for(let l=0;l<m;l++){
     const y=Y[l], Z=F.map((f,j)=>[val(f,y),j<2?1:-1]);
     if(Z.some(e=>!e[0]))continue;
     for(const p of [2,3,5]){
      const C=cl(Z,p), D=new Set(C.map(q=>q[0]));
      for(const f of live)for(const [g,v] of fac(val(f,y))){
       if(g<2||!(v%p)||F.some(w=>det(f,w)!==0&&!(det(f,w)%g)))continue;
       assert(D.has(g),"private valuation persists");checks++;
      }
      if(p===2){
       assert(sk(C)===sk(cl(Z.map(e=>[e[0],1]),2)),"product/quotient agree modulo squares");
       const a=sk(C);if(!Bins.has(a))Bins.set(a,[]);Bins.get(a).push(l);
      }
     }
    }
    for(const bin of Bins.values())for(const z of bin)for(const w of bin){
     rectangles++;
     if(new Set([i,j,z,w].flatMap(l=>B.get(Y[l]))).size===16)privateRect++;
    }
   }
  }
  for(let i=0;i+3<m;i++){
   const F=[...L(0,s,Y[i]),...L(1,s,Y[i+1]),...L(-1,s,Y[i+2])];
   if(new Set(F.map(rk)).size!==6)continue;
   for(const y of Y){const Z=F.map((f,j)=>[val(f,y),[1,-1,2][Math.floor(j/2)]]);if(Z.some(e=>!e[0]))continue;
    const D=new Set(cl(Z,3).map(v=>v[0]));
    for(const f of F)for(const [g,v] of fac(val(f,y))){
     if(g<2||!(v%3)||F.some(w=>det(f,w)!==0&&!(det(f,w)%g)))continue;
     assert(D.has(g),"mixed three-reference valuation");three++;
    }
   }
  }
 }
}
assert(entries>1000&&pairs>1000&&aliases>0&&checks>1000&&rectangles>1000&&three>1000,"nonvacuity");
console.log("PASS literal same-score entries",entries,"actual row pairs",pairs,"single shared site (same c / all c)",one,mixedShare,"same site set",aliases,"private valuation tests",checks,"exact square rectangles",rectangles,"all-16-private sample",privateRect,"mixed three-reference tests",three);
