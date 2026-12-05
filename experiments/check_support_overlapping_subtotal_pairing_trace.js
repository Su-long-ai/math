#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const stocks = [
  { k:0, S:-46584, X:[[2,4,36],[9,71,74],[11,54,59],[15,17,38]], Y:[1,5,37,3,46], p:17 },
  { k:0, S:-46584, X:[[2,4,36],[9,71,74],[11,54,59],[15,17,38]], Y:[1,5,37,3,46], p:257 },
  { k:0, S:-46584, X:[[2,4,36],[9,71,74],[11,54,59],[15,17,38]], Y:[1,5,37,3,46], p:271 },
  { k:1, S:-98018, X:[[1,18,47],[6,37,53],[16,80,85],[26,43,58]], Y:[2,5,65,48,64], p:269 },
  { k:7, S:-10352, X:[[5,15,24],[8,11,23],[25,65,67],[28,44,49]], Y:[1,3,9,16,19], p:263 }
];
const seq=p=>Array.from({length:p},(_,i)=>i);
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
let certificates=0, ramifiedCenters=0, maxRatio=0, opposite=0, distinctCenters=0;
for(const {k,S,X,Y,p} of stocks){
  const I=seq(p), mod=x=>((x%p)+p)%p, f=x=>x*x*x+k*x;
  for(const [a,b,c] of X) assert.equal(f(a)+f(b)-f(c),S);
  assert.equal(f(Y[0])+f(Y[1])+f(Y[2])-f(Y[3])-f(Y[4]),S);
  const chi=Array(p).fill(-1); chi[0]=0;
  for(let i=1;i<p;i++) chi[i*i%p]=1;
  const flat=X.map(x=>[f(x[0]),f(x[1]),-f(x[2])]);
  const rp=I.map(x=>mod(f(x))), gamma=Array(p).fill(0);
  rp.forEach(x=>gamma[x]++);
  if(gamma[mod(-S)]!==1) ramifiedCenters++;
  const dft=F=>I.map(x=>I.reduce(([a,b],y)=>{
    const z=2*Math.PI*(x*y%p)/p;
    return [a+F[y]*Math.cos(z),b+F[y]*Math.sin(z)];
  },[0,0]));
  for(const [L,R,C,E] of [[1,1,1,1],[1,2,1,2],[1,1,2,2],[2,1,1,2],[3,5,5,6]]){
    const K=(mask,site)=>x=>flat.reduce((acc,h)=>
      h.reduce((v,y,j)=>mask&(1<<j)?v*chi[mod(x-site(y))]:v,acc),1);
    const A=K(L,x=>x), D=K(R,x=>-x), c=I.map(K(C,x=>x)), e=I.map(K(E,x=>x));
    const a=Array(p).fill(0), d=Array(p).fill(0);
    for(const x of I){a[rp[x]]+=A(rp[x]);d[rp[x]]+=D(rp[x]);}
    const U=I.map(h=>I.reduce((v,u)=>v+a[u]*c[(u+h)%p],0));
    const V=I.map(h=>I.reduce((x,v)=>x+d[v]*e[(v+h)%p],0));
    const h0=U[0]*V[0], all=I.reduce((v,h)=>v+U[h]*V[h],0);
    const dot=(F,G)=>I.reduce((v,u)=>v+F[u]*G[u],0);
    const refl=F=>I.map(u=>F[mod(-u)]);
    const expected=[h0,dot(a,d)*dot(c,e),dot(a,refl(e))*dot(d,refl(c))];
    const [ah,dh,ch,eh]=[a,d,c,e].map(dft);
    const four=I.reduce((t,i)=>t+mul(mul(ah[i],dh[mod(-i)]),mul(ch[mod(-i)],eh[i]))[0]/p,0);
    assert(Math.abs(all-four)<1e-5);
    let cuts=[0,0,0], rawCuts=[0,0,0], comp=0, rawComp=0, rawAll=0;
    function Q(u,v,h){return a[u]*d[v]*c[(u+h)%p]*e[(v+h)%p];}
    function G(h){return gamma[(h+mod(-S))%p];}
    const add=(z,u,v,h)=>{const q=Q(u,v,h);cuts[z]+=q;rawCuts[z]+=q*G(h);};
    for(const u of I) for(const v of I){
      add(0,u,v,0);add(1,u,u,v);add(2,u,v,mod(-u-v));
    }
    const correction=I.reduce((m,u)=>m+Q(u,u,0)+Q(u,mod(-u),0)+Q(u,u,mod(-2*u)),0)-Q(0,0,0);
    const rawCorrection=I.reduce((m,u)=>m+(Q(u,u,0)+Q(u,mod(-u),0))*G(0)
      +Q(u,u,mod(-2*u))*G(mod(-2*u)),0)-Q(0,0,0)*G(0);
    rawAll=I.reduce((x,h)=>x+G(h)*U[h]*V[h],0);
    comp=all-cuts.reduce((x,y)=>x+y,0)+correction;
    rawComp=rawAll-rawCuts.reduce((x,y)=>x+y,0)+rawCorrection;
    if(p===17){
      let t=0, r=0;
      for(const u of I)for(const v of I)for(const h of I)if(h!==0&&u!==v&&(u+v+h)%p!==0){
        t+=Q(u,v,h);r+=Q(u,v,h)*G(h);
      }
      assert.equal(comp,t);assert.equal(rawComp,r);
    }
    for(let j=0;j<3;j++) assert.equal(cuts[j],expected[j]);
    assert.equal(rawCuts[0],expected[0]*gamma[mod(-S)]);
    assert.equal(rawAll,I.reduce((x,h)=>x+gamma[mod(h-S)]*U[h]*V[h],0));
    const gammahat=dft(gamma);
    const pair1=I.map(u=>a[u]*e[mod(-u)]), pair2=I.map(v=>d[v]*c[mod(-v)]);
    const [ph,qh]=[pair1,pair2].map(dft);
    let diag=0;
    for(const i of I){
      const z=2*Math.PI*mod(i*S)/p;
      diag+=mul(mul(gammahat[i],mul(ph[i],qh[i])),[Math.cos(z),Math.sin(z)])[0]/p;
    }
    assert(Math.abs(diag-rawCuts[2])<1e-5);
    maxRatio=Math.max(maxRatio,Math.abs(comp)/p**1.5,Math.abs(rawComp)/p**1.5);
    if(mod(2*S)!==0){
      const total=I.reduce((z,h)=>z+U[h]*V[mod(2*S-h)],0);
      const totalWithLifts=I.reduce((z,h)=>z+G(h)*U[h]*V[mod(2*S-h)],0);
      let check=0;
      for(const i of I){
        const z=2*Math.PI*mod(2*S*i)/p;
        const value=mul(mul(ah[i],dh[i]),mul(ch[mod(-i)],eh[mod(-i)]));
        check+=mul(value,[Math.cos(z),Math.sin(z)])[0]/p;
      }
      assert(Math.abs(check-total)<1e-5);
      if(p===17){
        let lhs=0,rhs=0;
        for(const s of I)for(const u of I)for(const v of I){
          const q=a[u]*d[v]*c[mod(u+s+S)]*e[mod(v-s+S)];
          lhs+=q;rhs+=gamma[s]*q;
        }
        assert.equal(lhs,total);assert.equal(rhs,totalWithLifts);
      }
      opposite+=1;distinctCenters+=mod(-S)!==mod(S);
    }
    certificates+=1;
  }
}
assert(ramifiedCenters>0);assert.equal(opposite,distinctCenters);
console.log("PASS:",certificates,"exact true-subtotal/Fourier-pairing fixtures;",ramifiedCenters,"non-unit-size center lifts; max observed centered size/p^1.5",maxRatio.toFixed(4),";",opposite,"opposite-middle true shifted Fourier fixtures");
