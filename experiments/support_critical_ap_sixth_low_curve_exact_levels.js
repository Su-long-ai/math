'use strict';
const assert=require('node:assert/strict');
const f=(x,k)=>x**3n+k*x,mod=(x,p)=>(x%p+p)%p;
const sum=v=>v.reduce((u,x)=>u+x,0n);
const check=(pair,p,r,k)=>{
  assert.equal(new Set(pair.flat()).size,6);
  assert(pair.flat().every(x=>x>0n&&mod(x,p)===r));
  assert(mod(3n*r*r+k,p)!==0n&&mod(3n*r,p)!==0n);
  const w=sum(pair[0].map(x=>f(x,k)));
  assert.equal(w,sum(pair[1].map(x=>f(x,k))));
  const sy=pair.map(a=>sum(a.map(x=>(x-r)/p)));
  assert(sy[0]!==sy[1]&&mod(sy[0]-sy[1],p)===0n&&(sy[0]-sy[1])%p===0n);
  for(const X of pair){
    const M=sum(X),Kp=(X[0]+X[1])*(X[1]+X[2])*(X[2]+X[0]);
    assert(Kp>0n);
    assert.equal(3n*Kp,M**3n+k*M-w);
  }
  return {w,d1:sy[0]-sy[1]};
};
const m=41n,p=11n,r=9n,Z=m**4n;
const ap=t=>[9n*t**4n,m**4n-9n*m*t**3n,3n*m**3n*t-9n*t**4n];
const aa=[ap(1n),ap(12n)],c1=check(aa,p,r,0n);
assert.equal(c1.w,Z**3n);
for(const [X,Y,W] of aa){
 const U=X+Y,V=X-Y,A=W-Z;
 // z=z_*+lambda U, lambda=A/U. Clear the rational pencil exactly.
 assert.equal(3n*V*V*U,-(U**3n+4n*A**3n)-12n*Z*A*A-12n*Z*Z*A);
}
// A degree-three polynomial parametrization with positive real points,
// fixed nonpure critical point, no assumed line attachment.
const h=2442n,k=-3n*h*h,A=8748n,p2=5n,r2=4n;
function q(t){
 const z=2n*h-t*t,B=(z+h)*t/81n;
 assert.equal(81n*B,(z+h)*t);assert.equal((A+B)%2n,0n);
 return [(A+B)/2n,(A-B)/2n,z];
}
const pp=[q(30n),q(60n)],c2=check(pp,p2,r2,k);
assert.equal(c2.w,A**3n/4n+k*A+f(-h,k));
let nRoots=0;
for(let z=-20000n;z<=20000n;++z)if(f(z,k)===c2.w)nRoots++;
assert.equal(nRoots,0);
assert(f(20000n,k)>c2.w&&f(-20000n,k)<c2.w);
assert(3n*20000n*20000n+k>0n);
let finiteLocal=0,distinctLocal=0;
for(const P of [5,7,11])for(const E of [1,2,3]){
 const q=P**E,prim=new Map(),scores=y=>Number(mod(BigInt(y)+3n*BigInt(P)*BigInt(y)**2n+BigInt(P*P)*BigInt(y)**3n,BigInt(q)));
 for(let y=0;y<q;y++)prim.set(scores(y),y);
 assert.equal(prim.size,q);
 for(const w of [0,1,2,17]){
   let cnt=0,cntDist=0,base=0;
   for(let x=0;x<q;x++)for(let y=0;y<q;y++){
     const z=prim.get(((w-scores(x)-scores(y))%q+q)%q);
     assert.notEqual(z,undefined);
     cnt++;
     if(new Set([x%P,y%P,z%P]).size===3)cntDist++;
   }
   for(let x=0;x<P;x++)for(let y=0;y<P;y++){
     const z=((w-x-y)%P+P)%P;
     if(new Set([x,y,z]).size===3)base++;
   }
   assert.equal(cnt,q*q);assert.equal(cntDist,base*(q/P)**2);
   finiteLocal+=cnt;distinctLocal+=cntDist;
 }
}
for(let j=0;j<=24;j++){
 const eta=2/9+j*(1/3-2/9)/24,
  fiber=(1-3*eta)/4,short=2*eta,det1=2*Math.sqrt(2*eta*(1+eta)/3),det2=(1+3*eta)/Math.sqrt(3);
 assert(det1>short&&det2>short&&short>fiber);
}
console.log(JSON.stringify({lineBearingCrossD1:String(c1.d1),constantPairSumCrossD1:String(c2.d1),pureW:String(c1.w),nonpureW:String(c2.w),noRationalRootUnderMonicBound:nRoots===0,finiteLocal,distinctLocal}));
