#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),mod=(x,p)=>((x%p)+p)%p;
function inv(a,p){for(let i=1;i<p;i++)if(mod(a*i,p)===1)return i;throw Error('nonunit');}
const f=x=>x*x*x,n=52,M=new Map(),pBank=[13,19,23,29,31];
for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)if(x!==y){
  const g=f(x)-f(y);if(!M.has(g))M.set(g,[]);M.get(g).push([x,y]);
}
function inc(m,k,w){m.set(k,(m.get(k)||0)+w);}
const sq=m=>Array.from(m.values()).reduce((s,w)=>s+w*w,0);
let buckets=0,physical=0,checked=0,haarEnergySum=0,bothSum=0;
for(const p of pBank)for(const C of [7,8,14,26,28,35,126]){
  if(mod(C,p)===0)continue;
  const bins=new Map();
  for(const [g,L] of M){
    if(!mod(g,p)||!mod(g-C,p))continue;
    const U=M.get(g-C);if(!U)continue;
    for(const r of L)for(const s of U){
      const [x,y,X,Y]=r.concat(s);
      if(new Set([x,y,X,Y]).size!==4||!mod(x-X,p)||!mod(y-Y,p)||!mod(x+y-X-Y,p))continue;
      const o=mod(g,p);
      if(!bins.has(o))bins.set(o,[]);
      bins.get(o).push([[x,y,X,Y],1+mod(2*x+y+2*X+Y,7),g]);
    }
  }
  for(const same of bins.values())for(const [E,wE,G] of same){
    const [x,y,X,Y]=E,d1=x-X,d2=y-Y,L=f(x)-f(X),Z=new Map();
    for(const [F,w,g] of same){
      if(G===g||new Set(E.concat(F)).size!==8)continue;
      assert.equal(mod(G-g,p),0);
      const [u,v,U,V]=F,a=[d1+U-u,d2+V-v].map(x=>mod(x,p)),b=[d1+v-V,d2+u-U].map(x=>mod(x,p));
      if([...a,...b].some(x=>!x))continue;
      const K=f(u)-f(U);
      const A=mod(mod(L-K,p)*(mod(x-u,p)*inv(a[0],p)+mod(y-v,p)*inv(a[1],p)-1),p);
      const B=mod(mod(L+K-C,p)*(mod(x+v,p)*inv(b[0],p)+mod(y+u,p)*inv(b[1],p)-1),p);
      const r=mod(u,p);if(!Z.has(r))Z.set(r,new Map());inc(Z.get(r),A+','+B,w);
      physical++;
    }
    for(const W of Z.values()){
      buckets++;
      const vals=Array.from(W.entries()).map(([key,wt])=>[...key.split(',').map(Number),wt]);
      const s=vals.reduce((A,[_,__,w])=>A+w,0),L=new Map(),R=new Map();
      for(const [a,b,w] of vals){inc(L,a,w);inc(R,b,w);}
      const a2=sq(W), l=sq(L),r=sq(R),exact=p*p*a2-p*(l+r)+s*s;
      assert.ok(exact>=0);assert.ok(a2*W.size>=s*s);haarEnergySum+=wE*(p*p*a2-s*s);bothSum+=wE*exact;
      if(buckets%29===0){
        const Conv=new Map();
        for(const [a,b,w] of vals)for(const [a1,b1,w1] of vals)inc(Conv,mod(a+a1,p)+','+mod(b+b1,p),w*w1);
        let got2=0,got4=0,act=0;
        for(let i=0;i<p;i++)for(let j=0;j<p;j++){
          let a=0,b=0;
          for(const [x,y,w] of vals){const th=2*Math.PI*mod(i*x+j*y,p)/p;a+=w*Math.cos(th);b+=w*Math.sin(th);}
          const u=a*a+b*b;got2+=u;got4+=u*u;if(i&&j)act+=u;
        }
        assert.ok(Math.abs(got2/(p*p)-a2)<1e-6*(1+a2));
        assert.ok(Math.abs(got4/(p*p)-sq(Conv))<1e-6*(1+sq(Conv)));
        assert.ok(Math.abs(act-exact)<1e-6*(1+exact));checked++;
      }
    }
  }
}
assert.ok(buckets>300&&physical>1000&&checked>25&&bothSum>0&&haarEnergySum>=bothSum);
console.log('literal physical pairs='+physical+'; same-E real target head bins='+buckets+
 '; explicit matching Fourier moment checks='+checked+'; positive exact both-active total='+bothSum+'.');
