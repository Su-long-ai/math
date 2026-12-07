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

const z0=()=>[0,0], zadd=(a,b)=>[a[0]+b[0],a[1]+b[1]], zconj=a=>[a[0],-a[1]];
const zmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const zsq=a=>a[0]**2+a[1]**2, ze=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];
function zcirc(a,b){const L=a.length, r=Array.from({length:L},z0);for(let x=0;x<L;++x)for(let y=0;y<L;++y){let i=(x+y)%L;r[i]=zadd(r[i],zmul(a[x],b[y]));}return r;}
let folded=0;
for(const [V,Q,m] of [[25,5,5],[25,5,25],[55,5,55],[125,5,25],[125,25,125]]){
 const W=Array.from({length:2*V+17},(_,i)=>[i+1, ((i*i+11*i+9)%27+1)/27]).filter(([x])=>gcd(x,V)===1);
 const L=V/Q, J=m/Q;
 const H=(b)=>{const A=Array.from({length:Q},z0);for(const [x,w] of W){
   const r=x%Q;A[r]=zadd(A[r],zmul([w,0],ze(b*x**3)));
  }return A.reduce((t,z)=>t+zsq(z),0);};
 const counts=new Int32Array(V),cold=new Float64Array(Q);
 for(const [x,w] of W){++counts[x%V];cold[x%Q]+=w**1.6;}
 const s=cold.reduce((a,b)=>a+b,0),B=Q*Math.max(...cold)/s,N=Math.max(...counts);
 for(let z=1;z<=4;++z){
  const beta=z/(17*V), B0=Array.from({length:L},z0);let major=0;
  for(let r=0;r<Q;++r){
    const A=Array.from({length:L},z0);
    for(const [x,w] of W)if(x%Q===r){const d=mod((x**3-r**3)/Q,L);A[d]=zadd(A[d],zmul([w,0],ze(beta*x**3)));}
    const B1=zcirc(A,Array.from({length:L},(_,j)=>zconj(A[mod(-j,L)])));
    for(let j=0;j<L;++j)B0[j]=zadd(B0[j],B1[j]);
  }
  const U=zcirc(B0,B0);
  for(let h=0;h<L;h+=J)major+=zsq(U[h]);
  let exact=0, cache=Array.from({length:V},(_,a)=>H(beta+a/V)**2);
  for(let a=0;a<V;++a)for(let j=0;j<m;++j)exact+=cache[a]*cache[mod(a+j*(V/m),V)]/(V*m);
  assert.ok(Math.abs(major-exact)<=1e-7*Math.max(1,major,exact));
  assert.ok(major<=L*L/J*(B/Q)*N**3*s**5+1e-7*Math.max(major,1));++folded;
 }
}
console.log('nonperiodic true folded-profile identities PASS:',folded,'checks.');
