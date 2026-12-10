"use strict";
const assert=require("node:assert/strict");
const mod=(a,p)=>(a%p+p)%p;
function testConic(p,k){
  let checked=0,max=0,zero=0,split=0;
  for(let A=0;A<p;A++){
    const byH=new Uint16Array(p);
    for(let b=0;b<p;b++)for(let D=0;D<p;D++){
      const r=mod(2*A-b,p),s=mod(r-D,p),H=mod(4*b*b-D*D,p);
      if(mod(3*b*b+r*r+r*s+s*s+4*k,p))continue;
      assert.equal(mod(3*(2*r-D)**2+16*b*b-H+16*k,p),0);
      byH[H]++;
      if(H===0)split++;
    }
    for(const n of byH){assert(n<=4);max=Math.max(max,n);checked++;}
    zero+=byH[0];
  }
  return {p,k,parameterFibres:checked,max,zeroHPoints:zero,split};
}
let seed=5414477;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function tests(p,k,limit){
  const f=x=>mod(x*x*x+k*x,p);
  const raw=[...Array((p-1)/2).keys()].map(i=>i+1);
  const used=new Set(),A=[];
  for(const x of raw){if(f(x)&&!used.has(f(x))&&!used.has(mod(-f(x),p))){A.push(x);used.add(f(x));}}
  if(A.length<8)return {p,k,n:A.length,samples:0,bad:0,conic:0,score:0};
  const chords=new Map();
  for(const x of A)for(const y of A)if(x!==y){
    const u=mod(f(x)-f(y),p);if(!chords.has(u))chords.set(u,[]);
    chords.get(u).push([x,y]);
  }
  const rows=[];
  for(const group of chords.values())for(const [a,b] of group)for(const [c,d] of group)
    if(new Set([a,b,c,d]).size===4)rows.push([a,b,c,d]);
  function reflected([x,y],r){return r?[-y,-x]:[x,y];}
  function s(x){return mod(x,p);}
  function live(top,bottom){
    for(let i=0;i<16;i++){
      const [x,y]=reflected(top.slice(0,2),i&1),[z,w]=reflected(top.slice(2),i&2);
      const [a,b]=reflected(bottom.slice(0,2),i&4),[c,d]=reflected(bottom.slice(2),i&8);
      const gx=x-z,gy=y-w,gX=a-c,gY=b-d;
      const C=f(x)+f(y)-f(z)-f(w)-(f(a)+f(b)-f(c)-f(d));
      if(s(gx*gy-gX*gY)&&s(gx-gX)&&s(gy-gY)&&s(C)&&s(gy)&&s(gY))return true;
    }
    return false;
  }
  let samples=0,bad=0,conic=0,score=0;
  if(rows.length)for(let i=0;i<limit;i++){
    const top=rows[rng(rows.length)],bottom=rows[rng(rows.length)];
    if(new Set([...top,...bottom]).size!==8)continue;
    samples++;
    if(live(top,bottom))continue;
    bad++;
    const [x,y,z,w]=top,[a,b,c,d]=bottom;
    const P=[s(x+y+z+w),s(x+y-z-w)],Q=[s(a+b+c+d),s(a+b-c-d)];
    const J=[s(f(x)+f(y)+f(z)+f(w)),s(f(x)+f(y)-f(z)-f(w))];
    const K=[s(f(a)+f(b)+f(c)+f(d)),s(f(a)+f(b)-f(c)-f(d))];
    const ell=x-y-z+w,D=a-b-c+d;
    let usable=false;
    for(let j=0;j<2;j++)for(let l=0;l<2;l++)
      if(P[j]&&Q[l]&&s(P[j]**2-Q[l]**2-ell**2+D**2)){
        usable=true;assert.equal(s(J[j]**2-K[l]**2),0);
      }
    if(usable){score++;continue;}
    conic++;
    const nzP=P.filter(Boolean),nzQ=Q.filter(Boolean);
    assert.equal(nzP.length,1);assert.equal(nzQ.length,1);
    const B=s(a+b),H=s(nzP[0]**2-ell**2),r=s(a-b),h=s(c-d);
    assert.equal(s(D**2-4*B**2+H),0);assert(s(D));
    assert.equal(s(3*B*B+r*r+r*h+h*h+4*k),0);
  }
  return {p,k,n:A.length,samples,bad,conic,score};
}
const conics=[17,19,31,53,71].flatMap(p=>[0,1,5,-3].map(k=>testConic(p,k)));
const realResidues=[23,31,47,53,59,71].flatMap(p=>[0,1,5].map(k=>tests(p,k,100000)));
assert(realResidues.reduce((s,x)=>s+x.samples,0)>1000);
assert(conics.every(x=>x.split>0));
console.log(JSON.stringify({verification:"PASS",conics,realResidues,fullExactLagClaimFromResidueTest:false}));
