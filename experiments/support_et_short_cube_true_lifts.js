'use strict';
const assert = require('node:assert/strict');
const p=4093;
for(let d=2;d*d<=p;d++)assert.notEqual(p%d,0);
const H=Math.floor(Math.sqrt(p/32)), R=Math.floor(Math.sqrt(p));
const r=Array.from({length:p},(_,j)=>(j*j)%p);
const f=x=>2n*x**3n-3n*x*x+5n*x+7n;
const fp=x=>6n*x*x-6n*x+5n;
const fpp2=x=>6n*x-3n;
const scores=r.map((a,j)=>f(BigInt(2*p*j+a)));
const mod=(x,q)=>(x%q+q)%q;
const B=BigInt(p), depth=B**3n;
const sign=Array.from({length:64},(_,i)=>
  (i.toString(2).split('1').length-1)%2 ? -1n:1n);
let noPromotion=0;
for(let j=0;j<p;j++) {
  const J=BigInt(j), v=BigInt(2*j-Math.floor(j*j/p));
  assert.equal(mod(scores[j],depth),mod(
    f(J*J)+B*v*fp(J*J)+B*B*v*v*fpp2(J*J),depth));
  if(mod(scores[j]-f(J*J),depth)!==0n) {
    noPromotion++;
    assert.equal(mod(scores[j]-f(J*J),B),0n);
  }
}
assert.ok(noPromotion>p/2);
const binJ=j=>Math.floor(4*j/p), binR=j=>Math.floor(16*r[j]/p);
const prod=a=>a.reduce((c,b)=>c*BigInt(b),1n);
const sixth=(base,h,isShort)=>{
  const js=[base];
  const jbin=binJ(base), rbin=binR(base);
  for(let i=1;i<64;i++){
    const low=i&-i, k=31-Math.clz32(low);
    const j=mod(js[i^low]+h[k],p);
    if(!j||binJ(j)!==jbin||binR(j)!==rbin)return null;
    js.push(j);
  }
  let u=0n;
  for(let i=0;i<64;i++){
    u+=sign[i]*scores[js[i]];
    for(let a=0;a<6;a++) if(!(i&(1<<a))) {
      assert.equal(js[i|(1<<a)]-js[i],h[a]);
      if(isShort)for(let b=a+1;b<6;b++)if(!(i&(1<<b))) {
        const ia=i|(1<<a), ib=i|(1<<b), iab=ia|(1<<b);
        assert.equal(r[js[iab]]-r[js[ia]]-r[js[ib]]+r[js[i]],2*h[a]*h[b]+0);
      }
    }
  }
  if(isShort)assert.equal(u,1440n*prod(h));
  return u;
};
let count=0, nonzero=0, zero=0;
for(let mask=0;mask<64;mask++) {
  const h=Array.from({length:6},(_,i)=>mask&(1<<i)?1:-1);
  for(let j=1;j<p;j++){
    const u=sixth(j,h,true);
    if(u!==null){count++;if(u)nonzero++;else zero++;}
  }
}
let seed=1391;
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
for(let a=0;a<30_000;a++){
  const j=1+Math.floor(rand()*(p-1));
  const range=a%3===0 ? H-1 : a%3===1 ? 3 : 1;
  const h=Array.from({length:6},()=>Math.floor(rand()*(2*range+1))-range);
  const u=sixth(j,h,true);
  if(u!==null){count++;if(u)nonzero++;else zero++;}
}
assert.ok(count>1_000 && nonzero>0 && zero>0);

// An actual long cube in a single coarse box: the wrong non-wrapped
// t^2 reading survives mod p but differs over the original integers.
const long=[64,64,64,64,64,64];
const good=sixth(64,long,false);
assert.equal(good,1440n*27n);
assert.notEqual(good,1440n*prod(long));
assert.equal(mod(good-1440n*prod(long),B),0n);

// Native quotient rectangle: differences in the floor coordinate are
// exact whenever a genuine cube affinely agrees mod K on that block.
const K=20;
let quotient=0, quotientNonzero=0;
for(let j0=1;j0+R<p;j0+=R){
  const baseFloor=Math.floor(j0*j0/p);
  const v=t=>Math.floor((j0+t)**2/p)-baseFloor;
  for(let a=0;a<300;a++){
    const y=10+Math.floor(rand()*(R-21));
    const h=Array.from({length:6},()=>Math.floor(rand()*5)-2);
    const k=h.map(d=>v(y+d)-v(y));
    let u=0n, pass=true, loc=[];
    for(let i=0;i<64;i++){
      let t=y, q=v(y);
      for(let b=0;b<6;b++)if(i&(1<<b)){t+=h[b];q+=k[b];}
      if(t<0||t>=R||mod(v(t)-q,K)!==0){pass=false;break;}
      assert.equal(v(t),q);loc.push(t);
      u+=sign[i]*scores[j0+t];
    }
    if(pass){ quotient++;if(u)quotientNonzero++; assert.equal(u,1440n*prod(h)); }
  }
}
assert.ok(quotient>1_000 && quotientNonzero>0);
console.log({p,H,R,shortCubes:count,nonzero,zero,noPromotion,quotient,quotientNonzero,
  actualLongFrequency:String(good), incorrectlyUnwrapped:String(1440n*prod(long))});
