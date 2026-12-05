
'use strict';
const assert=require('node:assert/strict');
const poly=(p,v,t)=>{const a=p+v,m=2n*a*t*t+4n*v*t;return[m+v,m-p+2n*v,-m+a*t+p,-m-a*t+p-2n*v];};
const f=x=>x*x*x,sum=a=>a.reduce((x,y)=>x+y,0n),abs=x=>x<0n?-x:x;
const visible=poly(12n,1n,3n).map(x=>-x);
assert.equal(sum(visible.map(f)),-1729n);
const families=[[12n,1n],[10n,9n]].map(([p,v])=>{
 const rows=[];for(let t=7n;t<25n;t++){
  const tail=poly(p,v,t);
  assert.equal(sum(tail.map(f)),1729n);
  assert.equal(new Set([...visible,...tail].map(abs)).size,8);
  const a=p+v,delta=p-v,m=tail[2]-tail[3];
  assert.equal(tail[0]-tail[1],delta);
  assert.equal(a*(tail[2]+tail[3]),-m*m+4n*v*v+2n*delta*a);
  for(let i=0;i<2;i++)for(let j=2;j<4;j++){
    const s0=poly(p,v,0n),s=tail[i]+tail[j],w=s-s0[i]-s0[j],u=j===2?1n:-1n;
    assert.equal(w,u*a*t);
    assert.equal(a*(tail[i]-s0[i]),2n*w*w+u*4n*v*w);
  }
  rows.push(tail);
 }
 return rows;
});
const raw=new Set([...visible,...families.flat(2)].map(abs));
const pow=(a,e,q)=>{let p=1n;for(;e;e>>=1n,a=a*a%q)if(e&1n)p=p*a%q;return p;};
const primes=[977n,1013n,1289n,1619n,1721n,1997n,2399n,10007n,10009n,20011n,50021n];
let best;
for(const q of primes){
 const m=x=>(x%q+q)%q;
 const map=new Map();for(const x of raw){const z=m(f(x)),a=z<q-z?z:q-z;if(!map.has(a))map.set(a,new Set());map.get(a).add(x);}
 const iso=x=>{const z=m(f(x)),a=z<q-z?z:q-z;return a!==0n&&map.get(a).size===1;};
 const clean=tail=>{
   const all=[...visible,...tail].map(f);
   const seen=new Set();
   for(let bits=1;bits<128;bits++){
    let t=0n;for(let j=0;j<7;j++)if(bits&(1<<j))t+=all[j];
    const z=m(t),a=z<q-z?z:q-z;
    if(!a||seen.has(a))return false;seen.add(a);
   }
   return true;
 };
 const good=families.map(rows=>rows.filter(tail=>[...visible,...tail].every(iso)));
 if(good.some(a=>a.length<6))continue;
 for(let K=1n;K<=45n;K++){
  const rho=x=>m((K+f(x))*pow(m(K-f(x)),q-2n,q));
  const V=tail=>[...visible,...tail].reduce((a,b)=>m(a*rho(b)),1n);
  const M=(q-1n)/2n;
  function exact(v){
    if(!v||pow(v,M,q)!==1n)return false;
    let x=M;
    for(let p=2n;p*p<=x;p++){
     if(x%p===0n&&pow(v,M/p,q)===1n)return false;
     while(x%p===0n)x/=p;
    }
    return x===1n||pow(v,M/x,q)!==1n;
  }
  const selected=good.map(a=>a.filter(w=>exact(V(w))));
  if(selected.some(a=>!a.length))continue;
  const Ch=(tail,K2)=>tail.reduce((acc,s,i)=>{
    const val=f(s)+f(visible[i]),r=m((K2+val)*pow(m(K2-val),q-2n,q));
    return m(acc*r);
  },1n);
  let chord;
  for(let K2=1n;K2<=70n;K2++){
   if(K2===K)continue;
   const dich=selected.map(a=>a.filter(w=>exact(Ch(w,K2))));
   if(dich.every(a=>a.filter(clean).length)){chord={K2,dual:dich.map(a=>a.length),distinctAllCuts:dich.map(a=>a.filter(clean).length)};break;}
  }
  if(!chord)continue;
  if(selected.some(a=>a.length<3))continue;
  best={q,K,isolated:good.map(x=>x.length),selected:selected.map(x=>x.length),...chord};
  break;
 }
 if(best)break;
}
assert(best);
console.log(JSON.stringify({nonzero:1729n,pairs:6,raw:raw.size,...best},(_,v)=>typeof v==='bigint'?String(v):v));
