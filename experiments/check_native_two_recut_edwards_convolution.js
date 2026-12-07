#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const mod=(a,p)=>(a%p+p)%p;
function pow(a,n,p){let v=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)v=v*a%p;return v;}
const inv=(a,p)=>{assert.ok(mod(a,p)!==0);return pow(a,p-2,p);};
const chi=(a,p)=>{const t=pow(a,(p-1)/2,p);return t===p-1?-1:t;};
const pp=[7,11,13,17,19,23,29,31,37,41,47,53,59,61,71,73];
const pointEq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let smooth=0, splitSmooth=0, smoothSkipped=0, circles=0, circleSplit=0, circleInert=0, scoreFibres=0,maxScore=0;
for(const p of pp){
 const inv2=inv(2,p), inv4=inv(4,p), cube=x=>mod(x*x*x+5*x,p);
 for(let d=1;d<p;d++){if(d===1)continue;
  const pts=[];
  for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(mod(x*x+y*y-1-d*x*x*y*y,p)===0)pts.push([x,y]);
  const D=(x,y)=>mod((1-x)*(1+y)*inv(x*y,p),p);
  for(const E of pts)for(const F of pts){
    const [x,y]=E,[u,v]=F;
    const k=mod(d*x*y*u*v,p), s1=mod(1+k,p),s2=mod(1-k,p);
    if(!s1||!s2||pointEq(F,[mod(-x,p),mod(-y,p)])){smoothSkipped++;continue;}
    const X=mod((x*v+y*u)*inv(s1,p),p),Y=mod((y*v-x*u)*inv(s2,p),p);
    assert.equal(mod(X*X+Y*Y-1-d*X*X*Y*Y,p),0);
    if(X===1){smoothSkipped++;continue;}
    const L=(inv(x,p)+inv(u,p))*(inv(y,p)+inv(v,p));
    const R=mod(X*inv(1-X,p),p);
    assert.equal(chi(L,p),chi(D(x,y)*D(u,v)*inv2*R,p));
    smooth++;if(chi(d,p)===1)splitSmooth++;
  }
 }
 const mul=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0],p)];
 const power=(z,n)=>{let v=[1,0];for(;n;n=Math.floor(n/2),z=mul(z,z))if(n%2)v=mul(v,z);return v;};
 const size=chi(-1,p)>0?p-1:p+1;
 const torus=[];
 for(let e=1;e<p;e++)for(let f=1;f<p;f++)if(mod(e*e+f*f,p)===1) torus.push([e,f]);
 for(const z of torus)for(const z2 of torus){
    if(pointEq(z2,[mod(-z[0],p),mod(-z[1],p)]))continue;
    const w0=mul(z,z2),a=inv(z[0],p),b=inv(z[1],p),a2=inv(z2[0],p),b2=inv(z2[1],p);
    const t=power(z,size/2),t2=power(z2,size/2);
    assert.equal(t[1],0);assert.equal(t2[1],0);assert.ok(t[0]===1||t[0]===p-1);assert.ok(t2[0]===1||t2[0]===p-1);
    const gauge=chi(z[0]*z[1]*z2[0]*z2[1],p)*(t[0]===1?1:-1)*(t2[0]===1?1:-1);
    assert.equal(chi((a+a2)*(b+b2),p),gauge*chi(w0[1]*inv2,p));
    circles++;if(chi(-1,p)>0)circleSplit++;else circleInert++;
 }
 for(const h of [1,2,3])for(const w of [0,1,2,3,4])for(let c=1;c<p;c++){
   const fibre=new Map();
   for(let a=0;a<p;a++)for(let b=0;b<p;b++){
      if(mod((1-a*a)*(1-b*b),p)!==c)continue;
      const u=mod((1+a)*inv2,p),v=mod((1+b)*inv2,p);
      const x0=mod((w-1+2*u+2*v-2*u*v)*inv2,p);
      const k=mod(h*u,p), A=mod(h*v,p), x=mod(h*x0,p),y=mod(x-k,p),X=mod(x-A,p),Y=mod(x+h-k-A,p);
      assert.equal(mod(x*x+Y*Y-y*y-X*X,p),mod(w*h*h,p));
      const score=mod(cube(x)-cube(y),p), Q=mod(w*inv2+b*(1-a)*inv4,p);
      const pred=mod(h**3*u*mod(3*Q*Q+u*u*inv4+5*inv(h*h,p),p),p);
      assert.equal(score,pred);fibre.set(score,(fibre.get(score)||0)+1);
   }
   for(const m of fibre.values()){assert.ok(m<=20);maxScore=Math.max(maxScore,m);scoreFibres++;}
 }
}
assert.ok(splitSmooth>0&&smooth>0&&circleSplit>0&&circleInert>0);
console.log(JSON.stringify({smooth,splitSmooth,smoothSkipped,circles,circleSplit,circleInert,scoreFibres,maxScore}));
let normalizedStates=0, normalizedMax=0, determinantChecks=0, liftCases=0, criticalRowChecks=0;
function det4(M){
  let out=0;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)for(let l=0;l<4;l++){
     const perm=[i,j,k,l];if(new Set(perm).size!==4)continue;
     let n=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(perm[a]>perm[b])n++;
     out+=(n%2?-1:1)*M[0][i]*M[1][j]*M[2][k]*M[3][l];
  }
  return out;
}
function labels(x,y,X,Y,p,kap){
 const f=x=>x*x*x+kap*x;
 const G=f(x)-f(y),C=G-f(X)+f(Y),h=x-y-X+Y,Q=x*x-y*y-X*X+Y*Y;
 return [mod(G,p),mod(C,p),mod(h,p),mod(Q,p)];
}
function jac(x,y,X,Y,kap){
 const f=x=>3*x*x+kap;
 return det4([[f(x),-f(y),0,0],[f(x),-f(y),-f(X),f(Y)],[1,-1,-1,1],[2*x,-2*y,-2*X,2*Y]]);
}
const special=[42,7,24,8];
assert.equal(jac(...special,0),0);
assert.equal(3*special[0]*special[1],18*(special[0]+special[1]));
assert.equal(3*special[2]*special[3],18*(special[2]+special[3]));
criticalRowChecks++;
for(const p of [7,11,13,17,19,23])for(const kap of [0,5]){
 let count=new Map(),testset=[];
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)for(let X=1;X<p;X++)for(let Y=1;Y<p;Y++){
   if(new Set([x,y,X,Y]).size!==4)continue;
   const [G,C,h,Q]=labels(x,y,X,Y,p,kap);
   if(!C||!h)continue;
   const a=mod(2*(x-y)*inv(h,p)-1,p), b=mod(2*(x-X)*inv(h,p)-1,p);
   const key=[G,C,a,b].join(",");
   count.set(key,(count.get(key)||0)+1);
   if(determinantChecks<15000){
     const z=jac(x,y,X,Y,kap),D0=6*(x-y)*(X-Y)*((x+y)*(3*X*Y-kap)-(X+Y)*(3*x*y-kap));
     assert.equal(Math.abs(z),Math.abs(D0));determinantChecks++;
   }
   if(p<=13&&testset.length<9&&mod(jac(x,y,X,Y,kap),p)!==0)testset.push([x,y,X,Y]);
 }
 for(const n of count.values()){assert.ok(n<=6);normalizedStates++;normalizedMax=Math.max(n,normalizedMax);}
 for(const [x,y,X,Y] of testset){
   const pp=p*p,z1=x+p,z2=y+2*p,z3=X+3*p,z4=Y+4*p,z=labels(z1,z2,z3,z4,pp,kap).join(",");
   let matching=0;
   for(let i=0;i<p;i++)for(let j=0;j<p;j++)for(let k=0;k<p;k++)for(let l=0;l<p;l++){
     if(labels(x+p*i,y+p*j,X+p*k,Y+p*l,pp,kap).join(",")===z)matching++;
   }
   assert.equal(matching,1);liftCases++;
 }
}
console.log(JSON.stringify({normalizedStates,normalizedMax,determinantChecks,liftCases,criticalRowChecks}));
