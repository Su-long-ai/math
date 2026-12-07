#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const mod=(x,p)=>((x%p)+p)%p, abs=Math.abs;
const inv=(x,p)=>{for(let j=1;j<p;j++)if(mod(x*j,p)===1)return j;throw Error("inverse");};
const exp=(x,p)=>{const a=2*Math.PI*mod(x,p)/p;return [Math.cos(a),Math.sin(a)];};
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], hypot=Math.hypot;
function close(x,y,tol=1e-6){assert.ok(abs(x-y)<=tol,x+" != "+y);}
const add=(x,y,z=1)=>{x[0]+=z*y[0];x[1]+=z*y[1];};
let nDFT=0,nMean=0,nInt=0,nOld=0;
for(const p of [11,23,47,59]){
  const chi=Array(p).fill(-1);chi[0]=0;
  for(let j=1;j<p;j++)chi[mod(j*j,p)]=1;
  const K=(H,G,c)=>chi[mod(H**4+3*c*c*G*G,p)];
  const eigen=([s,r],c)=>{
    const out=[0,0];
    for(let h=0;h<p;h++)for(let g=0;g<p;g++)add(out,exp(s*h+r*g,p),K(h,g,c));
    return out;
  };
  const gauss=[0,0];for(let h=0;h<p;h++)add(gauss,exp(h*h,p));
  close(hypot(...gauss),Math.sqrt(p));
  const freq=[[0,0],[0,1],[1,0],[2,3],[3,1],[4,1],[1,7],[2,p-1]];
  for(const sf of freq)for(const c of [1,2,p-1]){
    const [s,r0]=sf,r=mod(r0*inv(c,p),p), out=eigen(sf,c); let rhs;
    if(s===0&&r===0)rhs=[0,0];
    else if(s===0||r===0)rhs=[p,0];
    else{
      const z=[0,0];for(let u=1;u<p;u++)add(z,exp(-s*s*inv(4*r*u,p),p),chi[mod(u*(1+3*u*u),p)]);
      rhs=mul(gauss,z).map(x=>x*chi[r]);
    }
    close(out[0],rhs[0]);close(out[1],rhs[1]);assert.ok(hypot(...out)<=5*p+1e-6);
    nDFT++;
  }
  for(let h=0;h<p;h++)for(let g=0;g<p;g++){
    let s=0;for(let c=1;c<p;c++)s+=K(h,g,c);
    assert.equal(s,!h&&!g?0:!h||!g?p-1:-2);nMean++;
  }
  let spikeSum=0;
  for(let h=0;h<p;h++)for(let g=0;g<p;g++)spikeSum+=K(h,g,2);
  assert.equal(spikeSum,0);assert.equal(K(0,0,2),0);
}
const p=11,qOld=5,A=Array.from({length:18},(_,i)=>i+1);
const groups=new Map, cohort=new Map;
for(const [a,b,c] of [[1,0,0],[2,-3,4],[1,2,-1]]){
  const f=x=>a*x*x*x+b*x*x+c*x;
  for(const x of A)for(const y of A)for(const u of A)for(const v of A){
    if(new Set([x,y,u,v]).size!==4)continue;
    const t=f(x)-f(y)-f(u)+f(v);if(!t)continue;
    const h=x-y-u+v,g=x*x-y*y-u*u+v*v,S=x+v;
    const B=g+h*h-2*x*h,K=(x-y)*(x-u)*(v-y)*(v-u);
    assert.ok(B&&K);
    assert.equal(ah(h,a)+3*a*g*g+4*b*h*g+4*c*h*h-4*t*h,12*a*K);
    assert.equal((2*K)%B,0);
    const H=a*h*h*h+3*a*h*g-6*a*h*x*x+2*(t-b*g-c*h);
    assert.equal(H,3*a*B*S);
    if(h){assert.equal((g+h*h-B)/(2*h),x);assert.equal(H/(3*a*B)-x,v);}
    else{assert.equal((x-v)**2-(y-u)**2,2*g);assert.equal(H/(3*a*g),S);}
    const key=[a,b,c,t,h,g].join(","), val=groups.get(key)||[];
    val.push([x,y,u,v]);groups.set(key,val);nInt++;
    if(t%qOld===0&&mod(x-u,qOld)===0&&mod(y-v,qOld)===0){
      const k=[a,b,c,t].join(","), bag=cohort.get(k)||[];
      bag.push([mod(h,p),mod(g,p),1+(x+y+u+v)%7]);cohort.set(k,bag);nOld++;
    }
  }
}
function ah(h,a){return a*h**4;}
const chi=Array(p).fill(-1);chi[0]=0;
for(let j=1;j<p;j++)chi[mod(j*j,p)]=1;
for(const rows of cohort.values()){
  const byH=Array(p).fill(0),byG=Array(p).fill(0),joint=Array(p*p).fill(0);let W=0,sum=0;
  for(const [h,g,w] of rows){W+=w;byH[h]+=w;byG[g]+=w;joint[h*p+g]+=w;}
  for(const [h,g,w] of rows)for(const [hh,gg,ww] of rows)for(let c=1;c<p;c++)
    sum+=w*ww*chi[mod((h-hh)**4+3*c*c*(g-gg)**2,p)];
  const sq=a=>a.reduce((s,v)=>s+v*v,0);
  const vh=sq(byH)-W*W/p, vg=sq(byG)-W*W/p, vj=sq(joint)-W*W/(p*p);
  close(sum/(p-1),(p+1)/(p-1)*(vh+vg)-2*p/(p-1)*vj);
}
assert.ok(nOld>0&&nInt>0&&groups.size>0);
console.log("PASS",nDFT,"Fourier modes;",nMean,"kernel average cells;",nInt,"integer fibres;",nOld,"genuine old-lag weighted atoms in",cohort.size,"levels");
