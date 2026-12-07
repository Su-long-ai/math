#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),mod=(a,p)=>((a%p)+p)%p;
const gcd=(x,y)=>y===0?Math.abs(x):gcd(y,x%y);
function circ(a,b){const M=a.length,r=new Float64Array(M);for(let x=0;x<M;++x)for(let y=0;y<M;++y)r[mod(x+y,M)]+=a[x]*b[y];return r;}
function ac(a){return circ(a,Float64Array.from(a,(_,x)=>a[mod(-x,a.length)]));}
const sq=a=>a.reduce((n,x)=>n+x*x,0);
const E2=a=>sq(ac(a));
const E4=a=>{const u=ac(a);return sq(circ(u,u));};
let windows=0, cells=0, spikes=0;
for(const [V,Q] of [[25,5],[55,5],[55,11],[125,5],[125,25],[275,5],[25,25]]){
 for(let z=0;z<3;++z){
  const a=Float64Array.from({length:V},(_,v)=>gcd(v,V)===1?((v*v+z*v**3+7*v+13)%32+1)/17:0),L=V/Q;
  const sumQ=a.reduce((b,w)=>b+w**1.6,0), colours=new Float64Array(Q), b0=new Float64Array(L);
  for(let r=0;r<Q;++r){
   const A=new Float64Array(L);
   for(let v=r;v<V;v+=Q){
    if(!a[v])continue;
    const j=mod((v**3-r**3)/Q,L);assert.equal(A[j],0);A[j]=a[v];colours[r]+=a[v]**1.6;++cells;
   }
   const B=ac(A);for(let j=0;j<L;++j)b0[j]+=B[j];
  }
  const DA=circ(b0,b0), cold=Math.max(...colours)*Q/sumQ;
  for(let m=Q;m<=V;m+=Q)if(V%m===0){
    let D=0;for(let h=0;h<L;h+=m/Q)D+=DA[h]**2;
    assert.ok(D<=V**2*cold/(Q**2*m)*sumQ**5+1e-7*Math.max(D,1));++windows;
  }
 }
}
for(const p of [23,53,113,251,503]){
 const b=.60,B=p**b,a=Float64Array.from({length:p},(_,r)=>r===0?0:r===1?B:1);
 const T=E4(a),Tp=E2(a)**2,D=sq(a)**4,S=a.reduce((N,x)=>N+x**1.6,0)**5;
 assert.ok(T/p**7>.5&&T/p**7<10);assert.ok(Tp/p**6>.5&&Tp/p**6<10);
 assert.ok(D/p**(8*b)>.5&&D/p**(8*b)<10);assert.ok(S/p**5>=.5&&S/p**5<20);++spikes;
}
console.log('periodic old lag cold envelope PASS:',cells,'actual scored residue cells;',windows,'old lag windows;',spikes,'weighted spike local checks.');
