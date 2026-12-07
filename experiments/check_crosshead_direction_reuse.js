'use strict';
const assert=require('node:assert/strict');
let affineTests=0,swaps=0,binaryClass=0,classPairs=0;
for(let mask=1;mask<512;mask++){
 const V=Array.from({length:9},(_,i)=>i-4).filter((v,i)=>mask>>i&1);
 for(let a=-4;a<=4;a++)if(a)for(let b=-8;b<=8;b++){
  const finite=V.every(v=>V.includes(a*v+b));if(!finite||V.length===1)continue;
  assert.ok(a===1||a===-1);
  if(a===1)assert.equal(b,0);
  affineTests++;
 }
}
function checkSwap(x,y,u,v,k){
 const f=z=>z**3n+k*z,K=f(y)+f(u)+f(v),C=f(x)+K;
 const y2=y*y,y3=y2*y;
 const companion=x**6n+x**3n*(u**3n+v**3n)+k*(x*x+x*(u+v))*y2;
 assert.equal(companion,K*y3);
 assert.equal((K+x**3n)*(x*x+x*y+y*y),k*x*(x*y+(x+y)*(u+v)));
 assert.equal(x*x*C%(x+y),0n);
 if([x,y,u,v].join(',')==='1,-4,-6,7')assert.equal(C,12n);
 return C;
}
assert.equal(checkSwap(1n,-4n,-6n,7n,26n),12n);
for(let x=1n;x<=16n;x++)for(let vy=1n;vy<=16n;vy++)for(let vu=1n;vu<=16n;vu++)for(let v=1n;v<=16n;v++){
 if(new Set([x,vy,vu,v]).size!==4)continue;
 const y=-vy,u=-vu,e=x+y+u+v,D=x**3n+y**3n+u**3n+v**3n;
 if(!e||!D)continue;
 const top=-D*(x*x+x*y+y*y),bot=y*y*e;
 if(top%bot||top/bot<0n)continue;
 assert.ok(checkSwap(x,y,u,v,top/bot)!==0n);swaps++;
}
const abs=x=>x<0n?-x:x;
function cubeFree(k){
 let w=abs(k),d=1n,b=k<0n?-1n:1n;
 for(let p=2n;p*p<=w;p++)if(w%p===0n){
   let e=0;while(w%p===0n){w/=p;e++;}
   d*=p**BigInt(e%3);b*=p**BigInt(Math.floor(e/3));
 }
 d*=w;assert.equal(d*b**3n,k);return [d,b];
}
for(let C=-500n;C<=500n;C++){
 if(!C)continue;
 const at=new Map();
 for(let x=-25n;x<=25n;x++){
  if(!x)continue;const K=C-x**3n;if(!K)continue;
  const [d,b]=cubeFree(K);
  assert.equal(x**3n+d*b**3n,C);binaryClass++;
  if(!at.has(d))at.set(d,[]);
  at.get(d).push(x);
 }
 for(const [d,rs]of at){
  const [v]=cubeFree(d*d);
  for(const x of rs)for(const y of at.get(v)??[]){
   const [dd]=cubeFree((C-x**3n)*(C-y**3n));
   assert.equal(dd,1n);classPairs++;
  }
 }
}
assert.ok(affineTests>100&&swaps>10&&classPairs>100);
console.log(JSON.stringify({affineTests,swaps,binaryClass,classPairs}));
