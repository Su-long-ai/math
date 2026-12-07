#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const mod=(x,m)=>((x%m)+m)%m;
const f=(x,k)=>x*x*x+k*x;
const diag=(x,y,z,k)=>f(x,k)+f(y,k)+f(z,k);
const fac=n=>{const t=[];for(let i=2;i<=n;i++){if(n%i)continue;let e=0;while(n%i===0){n/=i;e++;}t.push([i,e]);}return t;};
const valuation=(n,p)=>{if(n===0)return Infinity;let v=0;while(n%p===0){v++;n/=p;}return v;};
let affine=0,central=0,flex=0,congruences=0,singularRoots=0;
for(const k of [-3,0,5])for(let x=-12;x<=12;x++)for(let y=-12;y<=12;y++)for(let z=-12;z<=12;z++){
  const K=diag(x,y,z,k),s=x+y;
  if(!s)assert.equal(K,f(z,k));
  for(const a of [-3,-1,1,2])for(const c of [-2,-1,1,3]){
    const d=a*s+c*z,N=d*d*d+k*d*c*c-K*c*c*c;
    if(s)assert.equal(mod(N,Math.abs(s)),0);
    if(!N)assert.equal(d%c,0);
    affine++;
  }
  if(!k&&z){
    const A=y, B=2*x+y, C=z; // below choose arbitrary polynomial-height coefficients via two free parameters
    const a=A*z,b=B*z,c=-(A*x+B*y);
    if(c){
      assert.equal(c*c*c*(x*x*x+y*y*y)-(a*x+b*y)**3,K*c*c*c);
      central++;
    }
  }
  if(!k&&s){
    const X=-12*s*z,Y=36*s*s*(x-y),B=432*s*s*s*(4*K-s*s*s);
    assert.equal(Y*Y,X*X*X+B);
  }
}
for(const k of [-3,0,5])for(let s=1;s<=350;s++)for(let K=-60;K<=60;K++){
  const fs=fac(s),delta=-4*k*k*k-27*K*K;
  const roots=Array.from({length:s},(_,z)=>z).filter(z=>mod(f(z,k)-K,s)===0).length;
  const br=fs.reduce((R,[p,e])=>R*3*(delta%p===0?p**(e-1):1),1);
  assert.ok(roots<=br);
  if(delta){
    const g=gcd(s,delta);assert.ok(roots<=3**fs.length*g*g);
  }
  if(!k){
    let exact=1;
    for(const [p,e] of fs){
      const m=valuation(K,p);
      if(m>=e)exact*=p**(e-Math.ceil(e/3));
      else if(m%3)exact=0;
      else{
        const q=p**(e-m), target=K/(p**m);
        const unitRoots=Array.from({length:q},(_,z)=>z).filter(z=>z%p&&mod(f(z,0)-target,q)===0).length;
        exact*=unitRoots*p**(2*m/3);
      }
    }
    assert.equal(roots,exact);
    if(roots&&gcd(s,K)!==1)singularRoots++;
  }
  congruences++;
}
for(const k of [-3,0,5])for(let s=1;s<=110;s++)for(const K of [-9*s*s*s,-s*s*s,-25,0,31,s*s*s,9*s*s*s]){
  const lo=K-s**3-Math.abs(k*s),hi=K+s**3+Math.abs(k*s);
  const good=Array.from({length:14*s+1},(_,i)=>i-7*s).filter(z=>f(z,k)>=lo&&f(z,k)<=hi);
  if(good.length)assert.ok(good.at(-1)-good[0]<=8*(1+Math.abs(k))*s);
  flex++;
}
console.log('affine divisor checks='+affine+'; central exact checks='+central+'; flex arc checks='+flex+
  '; singular/congruence checks='+congruences+' ('+singularRoots+' nonunit pure roots).');
