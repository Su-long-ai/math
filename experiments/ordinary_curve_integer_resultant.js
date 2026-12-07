#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mul=(A,B)=>{const C=Array(A.length+B.length-1).fill(0n);A.forEach((a,i)=>B.forEach((b,j)=>C[i+j]+=a*b));return C;};
const add=(A,B)=>Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)+(B[i]||0n));
const sc=(A,c)=>A.map(a=>a*c);
const pwr=(A,e)=>{let B=[1n];while(e--)B=mul(B,A);return B;};
const trim=(A)=>{const B=A.slice();while(B.length&&B.at(-1)===0n)B.pop();return B;};
function det(M){
 M=M.map(r=>r.slice());let p=1n,sg=1n;
 for(let k=0;k<M.length-1;++k){
  let i=k;while(i<M.length&&M[i][k]===0n)++i;if(i===M.length)return 0n;
  if(i!==k){[M[i],M[k]]=[M[k],M[i]];sg=-sg;}
  const q=M[k][k];
  for(let i=k+1;i<M.length;++i)for(let j=k+1;j<M.length;++j){
    const z=q*M[i][j]-M[i][k]*M[k][j];assert.equal(z%p,0n);M[i][j]=z/p;
  }
  for(let i=k+1;i<M.length;++i)M[i][k]=0n;p=q;
 }
 return sg*(M.at(-1)?.at(-1)??1n);
}
function resultant(F,H){
 F=trim(F);H=trim(H);if(!F.length||!H.length)return 0n;
 const n=F.length-1,m=H.length-1;
 const M=Array.from({length:n+m},()=>Array(n+m).fill(0n));
 for(let j=0;j<m;++j)F.forEach((v,i)=>M[j][j+i]=v);
 for(let j=0;j<n;++j)H.forEach((v,i)=>M[m+j][j+i]=v);
 return det(M);
}
const f=(a,b,c,x)=>a*x**3n+b*x*x+c*x+7n;
let physical=0, divisors=0, exceptions=0, zeroH=0, parab=0;
for(const [a,b,c] of [[1n,0n,0n],[2n,-7n,13n],[-4n,5n,-1n]]){
 for(let j=1;j<=1400;++j){
  const [x,y,u,v]=[3*j*j+2,5*j+6,j*j*j+4,7*j*j+3].map(z=>BigInt(1+z%43));if(new Set([x,y,u,v]).size!==4)continue;
  const t=f(a,b,c,x)-f(a,b,c,y)-f(a,b,c,u)+f(a,b,c,v);if(t===0n)continue;
  const s=x+v,h=s-y-u,g=x*x+v*v-y*y-u*u,C=x**3n+v**3n-y**3n-u**3n,K=(x-y)*(x-u)*(v-y)*(v-u);
  const A=g+h*h-2n*x*h,H=a*h**3n+3n*a*h*g-6n*a*h*x*x+2n*(t-b*g-c*h);
  assert.equal(A,2n*(v-y)*(v-u));assert.strictEqual(H,3n*a*A*s);
  assert.equal(a*h**4n+3n*a*g*g+4n*b*h*g+4n*c*h*h-4n*t*h,12n*a*K);
  assert.ok(A!==0n&&K!==0n);if(h===0n)++zeroH;++physical;
  const G=[0n,2n*x,-1n],HZ=[2n*t,-6n*a*x*x-4n*b*x-2n*c,6n*a*x+2n*b,-2n*a];
  const curves=[
    add([-(g*g+h**3n),0n,0n,1n],pwr(G,2)),
    add([-g+5n*h, -5n],G),
    add([-(g+h*h-2n*x*h),-2n*x,1n],G),
    add([-(g**3n-h*h+13n*h),13n,-1n],pwr(G,3))
  ];
  for(const Fx of curves){const R=resultant(Fx,HZ);if(R===0n){++exceptions;continue;}
   assert.strictEqual(R%A,0n);++divisors;
  }
  const curveParabola=add([-A,-2n*x,1n],G);
  assert.deepStrictEqual(trim(add(curveParabola,[A])),[]);++parab;
 }
}

{
 const a=1n,b=0n,c=0n,x=15n,y=1n,u=12n,v=9n;
 const t=f(a,b,c,x)-f(a,b,c,y)-f(a,b,c,u)+f(a,b,c,v), h=x-y-u+v,g=x*x-y*y-u*u+v*v;
 assert.equal(t,2375n);assert.equal(g-6n*h-95n,0n);
 assert.equal(resultant([-95n,24n,-1n],[2n*t,-6n*x*x,6n*x,-2n]),0n);++exceptions;
}
console.log('ordinary-curve integer resultant receiver PASS:',physical,'private physical quartets;',divisors,'nonzero resultant divisor tests;',exceptions,'common-root tests;',zeroH,'h=0 private cases;',parab,'exceptional parabola tests.');
