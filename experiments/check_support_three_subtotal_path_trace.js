#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const stocks=[
 { k:0, S:-46584, X:[[2,4,36],[9,71,74],[11,54,59],[15,17,38]], Y:[1,5,37,3,46] },
 { k:1, S:-98018, X:[[1,18,47],[6,37,53],[16,80,85],[26,43,58]], Y:[2,5,65,48,64] },
 { k:7, S:-10352, X:[[5,15,24],[8,11,23],[25,65,67],[28,44,49]], Y:[1,3,9,16,19] }
];
const seq=p=>Array.from({length:p},(_,i)=>i);
const zmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
let checked=0, excluded=0, allPrimeChecks=0;
for(const {k,S,X,Y} of stocks){
  const f=x=>x*x*x+k*x;
  assert.equal(f(Y[0])+f(Y[1])+f(Y[2])-f(Y[3])-f(Y[4]),S);
  const xt=X.map(t=>t.map((x,j)=>(j===2?-1:1)*f(x)));
  for(const row of xt)assert.equal(row.reduce((a,b)=>a+b,0),S);
  const T=xt.flat(), signed=T.flatMap(x=>[x,-x]);
  const critical=k?[[0,1],[0,-1]]:[[0,0]], unit=signed.map(x=>[x,0]);
  const sets=[[-S,0],...critical,...unit];
  const p0=1000003n, forbidden=new Set();
  for(const x of T)for(const [y,z] of [...unit,...critical])sets.push([x-y-S,-z]);
  for(const [a,b] of critical)for(let i=0;i<xt.length;i++)for(let j=0;j<xt.length;j++)if(i!==j){
    for(const x of xt[i])for(const y of xt[j])for(const shift of [x-y,y-x]){
      for(const [c,d] of sets){
        const u=BigInt(a+shift-c), v=BigInt(b-d);
        const nm=27n*u*u+4n*BigInt(k)**3n*v*v;
        assert(nm!==0n);excluded++;
        if(nm%p0===0n)forbidden.add(String(nm));
      }
    }
  }
  if(forbidden.size===0)allPrimeChecks++;
  const cGood=critical.every(([a,b])=>sets.slice(1+critical.length+unit.length)
       .every(([x,z])=>a!==x||b!==z));
  assert(cGood);

  for(const p of [17,19,23,29]){
    const I=seq(p), mod=x=>((x%p)+p)%p, r=I.map(x=>mod(f(x)));
    const chi=I.map(x=>x===0?0:-1);for(let x=1;x<p;x++)chi[x*x%p]=1;
    const kprod=sites=>u=>sites.reduce((v,x)=>v*chi[mod(u-x)],1);
    const fcol=(roles,kind)=>{
      const F=I.map(()=>0);
      const h=kprod(X.flatMap((row,i)=>roles.map(j=>kind==="raw"?((j===2?-1:1)*row[j]):xt[i][j])));
      for(const x of I)F[r[x]]+=kind==="plain"?1:h(kind==="raw"?x:r[x]);
      return F;
    };
    const a=fcol([0,1],"raw"), d=fcol([1,2],"score");
    const g=I.map(kprod(xt.flatMap(row=>[row[0],row[2]])));
    const c=I.map(kprod(xt.map(row=>row[1]))), e=I.map(kprod(xt.map(row=>row[2])));
    const U=I.map(s=>I.reduce((q,u)=>q+a[u]*c[mod(u+s+S)],0));
    const V=I.map(t=>I.reduce((q,v)=>q+d[v]*e[mod(v+t+S)],0));
    const gamma=fcol([],"plain"), eps=gamma.map(x=>x-1), one=I.map(()=>1);
    const dft=F=>I.map(x=>I.reduce(([a,b],y)=>{
      const z=2*Math.PI*(x*y%p)/p; return [a+F[y]*Math.cos(z),b+F[y]*Math.sin(z)];
    },[0,0]));
    const gh=dft(g);
    for(const al of [-1,1])for(const be of [-1,1]){
      const get=(F,H)=>I.reduce((q,s)=>q+I.reduce((z,t)=>z+
         F[s]*H[t]*U[s]*V[t]*g[mod(al*s+be*t+S)],0),0);
      const actual=get(gamma,gamma);
      assert.equal(actual,get(one,one)+get(eps,one)+get(one,eps)+get(eps,eps));
      for(const P of [gamma,fcol([0],"score"),fcol([1],"raw")])
      for(const Q of [gamma,fcol([1],"score"),fcol([2],"raw")]){
        const uh=dft(I.map(s=>P[s]*U[s])), vh=dft(I.map(t=>Q[t]*V[t]));
        const q=I.reduce((a,i)=>{
          const z=2*Math.PI*mod(i*S)/p;
          return a+zmul(zmul(zmul(uh[mod(al*i)],vh[mod(be*i)]),gh[mod(-i)]),
                       [Math.cos(z),Math.sin(z)])[0]/p;
        },0);
        assert(Math.abs(q-get(P,Q))<1e-5);
        if(p===17){
          const raw=I.reduce((a,s)=>a+I.reduce((b,t)=>
            b+U[r[s]]*V[r[t]]*g[mod(al*r[s]+be*r[t]+S)],0),0);
          assert.equal(raw,actual);
        }
        checked++;
      }
    }
  }
}
assert(allPrimeChecks>=1);
console.log("PASS:",checked,"three-edge true Fourier and interior lift mode fixtures;",
            excluded,"exact critical-sector exclusions; large-prime cases with none bad:",allPrimeChecks);
