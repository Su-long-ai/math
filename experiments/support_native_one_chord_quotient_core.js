'use strict';
const assert=require('node:assert/strict');
const mod=(a,b)=>((a%b)+b)%b, gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const prime=n=>n>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).every(q=>n%q);
const fac=a=>{const N=[];for(let q=2;q*q<=a;++q)if(a%q===0){let e=0;while(a%q===0){a/=q;++e;}N.push([q,e]);}if(a>1)N.push([a,1]);return N;};
function exp(a,q){if(a===0)return Infinity;let e=0;while(a%q===0){a/=q;++e;}return e;}
let sameRaw=0,mixedRaw=0,cbad=0,noMask3=0,noMask2=0,czero=0,critcharges=0,gmax=0,goodMax=0,pitchCases=0;
for(let r=1;r<=216;r++)for(let c=-19;c<=19;c++){
  let rr=r,cc=c;
  if(r%3===0){if(c%3!==0){for(let m=0;m<r;m++)assert(mod(3*m*m+c,r));continue;}
    rr/=3;cc/=3;
  }
  let step=1,maxClasses=1;for(const [l,e] of fac(rr)){
    const a=Math.min(e,exp(cc,l));step*=l**(e-Math.floor(a/2));maxClasses*=l===2?4:2;
  }
  const cls=new Set();
  for(let m=0;m<r;m++)if(mod(3*m*m+c,r)===0)cls.add(m%step);
  assert(cls.size<=maxClasses);
  assert(step*step*9*gcd(r,c)>=r*r);
  pitchCases++;
}
for(const kappa of [-9,-1,0,11])for(const P of [2,5,11,23,53]){
  const roots=new Set();
  for(let x=-211;x<=211;x++)if(Math.abs(x)>6&&((x*x+31*x+141)%7!==0))roots.add(x);
  for(let p=P;p<=2*P;p++)if(prime(p)){roots.add(2*p+1);roots.add(2*p-1);roots.add(-2*p+1);}
  const f=x=>x*x*x+kappa*x;
  const primeList=Array.from({length:P+1},(_,i)=>P+i).filter(prime);
  const seen=new Map(),goodStats=new Map();
  for(const x of roots)for(const y of roots){
    const h=x-y,m=x+y,W=x*x+x*y+y*y+kappa,C=h*h+4*kappa,t=f(x)-f(y);
    if(t===0)continue;
    for(const p of primeList)if(t%p===0){
      const z=t/p,rec=[p,x,y];
      assert.equal(t,h*W);
      if(h%p===0){sameRaw++;assert.equal((h/p)*W,z);continue;}
      mixedRaw++;if(p===2)noMask2++;if(p===3)noMask3++;
      const r=z/h;assert(r>0&&Number.isInteger(r));assert.equal(3*m*m+C,4*r*p);
      if(C===0)czero++;
      const g=gcd(r,C);
      const B=1;
      if(P*g<=r*B*B){
        const cell=String(z)+':'+String(h),ar=goodStats.get(cell)||new Set();
        assert(!ar.has(m));ar.add(m);goodStats.set(cell,ar);
        const key=String(z),s=seen.get(key)||new Set();s.add(String(rec));seen.set(key,s);
      }else{
        cbad++;let d=1;
        for(const [l,e] of fac(g))d*=l**Math.max(0,Math.ceil((e-(l===3?1:0))/2));
        const d0=d/gcd(d,4);
        assert.equal(mod(m,d),0);assert.equal(mod(C,d),0);assert.equal(mod(x*x+kappa,d0),0);
        assert.equal(mod(x+y,d0),0);assert(3*d*d>=g);
        assert.equal((4*r*p-C)/3,m*m);
        if(g>1)critcharges++;
      }
    }
  }
  for(const v of goodStats.values())gmax=Math.max(gmax,v.size);
  for(const v of seen.values())goodMax=Math.max(goodMax,v.size);
}
assert(sameRaw&&mixedRaw&&cbad&&noMask2&&noMask3&&czero&&critcharges&&pitchCases);
console.log(JSON.stringify({sameRaw,mixedRaw,cbad,noMask3,noMask2,czero,critcharges,gmax,goodMax,pitchCases}));

let gramPooled=0,gramDirect=0,gramDiagonal=0,gramDistinctNames=0,gramTrueCubes=0;
for(const kappa of [-21,0,11])for(const P of [3,7,17]){
  const A=Array.from({length:53},(_,i)=>i-27).filter(x=>(x*x+3*x+20)%7!==0);
  const f=x=>x*x*x+kappa*x,qMap=new Map(),pairs=[];
  for(const x of A)for(const y of A){const d=f(x)-f(y);if(!d)continue;pairs.push(d);qMap.set(d,(qMap.get(d)||0)+1);}
  const bank=Array.from({length:P+1},(_,i)=>P+i).filter(prime), loc=new Map(),pool=new Map();
  for(const p of bank){
    const a=new Map();
    for(const [d,c] of qMap)if(d%p===0){const s=d/p; a.set(s,c); pool.set(s,(pool.get(s)||0)+c);}
    loc.set(p,a);
  }
  let all=0,self=0,J=0;
  for(const [s,m] of pool){assert(s);all+=m*m;}
  for(const p of bank)for(const [s,m] of loc.get(p))self+=m*m;
  for(const p of bank)for(const q of bank)if(p!==q){
    for(const d of pairs) if(p*d%q===0)J+=qMap.get(p*d/q)||0;
  }
  assert.equal(J,all-self);
  gramPooled+=all;gramDirect+=J;gramDiagonal+=self;
  if(kappa===0)gramTrueCubes+=J;
  gramDistinctNames+=bank.length*(bank.length-1);
}
assert(gramPooled&&gramDirect&&gramTrueCubes);
console.log(JSON.stringify({gramPooled,gramDirect,gramDiagonal,gramDistinctNames,gramTrueCubes}));
