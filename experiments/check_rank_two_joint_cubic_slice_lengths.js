#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const mod=(a,m)=>(a%m+m)%m;
const gcd=(a,b)=>b===0?Math.abs(a):gcd(b,a%b);
function vp(x,p){
  if(x===0)return Infinity;
  let v=0; while(x%p===0){x/=p;v++;} return v;
}
const F=([a,b,c,d],x)=>((a*x+b)*x+c)*x+d;
const D=([a,b,c,d],z)=>{
  const w=d-z;return b*b*c*c-4*a*c*c*c-4*b*b*b*w-27*a*a*w*w+18*a*b*c*w;
};
let residueFibres=0, physicalResidueRoots=0, testedBadPrimeFibres=0, discriminantZero=0;
for(const coeff of [[1,0,0,0],[1,0,1,0],[1,0,-3,0],[1,0,-9,5],[2,3,1,2],[3,2,-7,-5],[9,-3,12,2]]){
  const [a,b,c,d]=coeff, pure=b*b===3*a*c;
  for(const p of [2,3,5,7,11,13]){
    const ap=vp(a,p), inv= pure?0:vp(2*(b*b-3*a*c),p)-2*ap;
    for(let e=1,s=p;s<=4500;e++,s*=p){
      const fibre=new Map();
      for(let x=0;x<s;x++){
        const z=mod(F(coeff,x),s);
        if(!fibre.has(z))fibre.set(z,[]);
        fibre.get(z).push(x);
      }
      for(const [z,roots] of fibre){
        const v=pure?vp(z,p):vp(D(coeff,z),p);
        const exponent=pure?Math.ceil(e-(2/3)*Math.min(e,v)-1e-12):
            Math.max(0,Math.ceil(e-(1/2)*Math.min(e,v)-ap-Math.max(0,inv)/2));
        const covered=new Set(roots.map(x=>x%p**exponent));
        assert.ok(covered.size<=3);
        residueFibres++; physicalResidueRoots+=roots.length;
        if(ap>0||inv!==0)testedBadPrimeFibres++;
        if(!pure&&D(coeff,z)===0)discriminantZero++;
      }
    }
  }
}
const bigD=([a,b,c,d],z)=>{
  const w=d-z;return b*b*c*c-4n*a*c*c*c-4n*b*b*b*w-27n*a*a*w*w+18n*a*b*c*w;
};
function bigGcd(a,b){for(;b;){[a,b]=[b,a%b];}return a<0n?-a:a;}
const divisors=n=>{const out=[];for(let d=1;d*d<=n;d++)if(n%d===0){out.push(d);if(d*d!==n)out.push(n/d);}return out;};
let pooledTranches=0, pureTranches=0, archLive=0, maximalRatio=0;
for(const coeff0 of [[1,0,0,0],[1,0,5,0],[1,0,-3,0],[2,3,1,2]]){
 const coeff=coeff0.map(BigInt), pure=coeff0[1]**2===3*coeff0[0]*coeff0[2];
 for(const B of [6,17,48,117])for(const K of [B,B*B,10*B*B]){
  for(const s of [1,2,54,72,729,1001,4096,1000003]){
   const ds=divisors(s);
   for(const t of [Math.ceil(103*K)*s,Math.ceil(107*K)*s+s/Math.max(1,gcd(3,s)),7,-(105*K+17)*s]){
    if(!Number.isInteger(t)||t===0)continue;
    const Ps=s/gcd(s,t), arch=Ps<=B;
    if(arch&&Math.abs(t)/s<90*K/Ps)continue;
    for(const j0 of [-B/7,0,1/7,B/2,4*B/3]){
     const u=-Math.round(t*j0);
     for(const theta of [0.25,1]){
      const alpha=2*theta/3,beta=pure?alpha:theta/2;
      let actual=0,pool=0;
      for(let j=0;j<=B;j++){
        const Z=BigInt(u)+BigInt(t)*BigInt(j);
        const z=Number(Z);
        const A=z===0?1:Math.min(1,(s*K/Math.abs(z))**alpha);
        const W=arch?(z===0?1:Math.min(1,(Ps/Math.abs(j+u/t))**alpha)):1;
        if(arch)assert.ok(A<=W+1e-10);
        const gj=Number(bigGcd(BigInt(s),pure?Z:bigD(coeff,Z)));
        actual+=(gj/s)**beta*A;
        for(const d of ds)if(gj%d===0)pool+=(d/s)**beta*W;
      }
      assert.ok(actual<=pool+1e-9);
      const rhs=(B+1)**(1-alpha)*ds.length*(pure?1:2*ds.length);
      const ratio=actual*s**(beta-alpha)/rhs;
      maximalRatio=Math.max(maximalRatio,ratio);
      assert.ok(ratio<4);
      pooledTranches++;if(pure)pureTranches++;if(arch)archLive++;
     }
    }
   }
  }
 }
}
console.log(JSON.stringify({residueFibres,physicalResidueRoots,testedBadPrimeFibres,discriminantZero,pooledTranches,pureTranches,archLive,maximalRatio}));
