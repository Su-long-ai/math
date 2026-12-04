// Run: node experiments/check_full_b09_exact_squareclass_receiver.mjs
import assert from "node:assert/strict";

const T=72992n, kap=-3n;
const lo=[[47,51],[39,46],[12,40],[87,90]], hi=[[38,22],[56,52],[32,28],[14,6]];
const f=x=>x*x*x+kap*x, Q=(x,y)=>x*x+x*y+y*y+kap;
const gcd=(a,b)=>b?gcd(b,a%b):a, abs=x=>x<0n?-x:x;
const F=(a,b=1n)=>{
  assert(b);const g=gcd(abs(a),abs(b))*(b<0n?-1n:1n);
  return [a/g,b/g];
};
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),
      div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),
      sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const key=a=>a[0].toString()+"/"+a[1].toString();
function sq(x){
  if(x<0n)return false;
  let a=0n,b=x+1n;
  while(b-a>1n){const c=(a+b)/2n;if(c*c>x)b=c;else a=c;}
  return a*a===x;
}
const sameclass=(a,b)=>{
  const q=div(a,b);
  return sq(q[0])&&sq(q[1]);
};
const conflict=a=>sameclass(a,F(1n))||sameclass(a,F(-3n));
const chord=r=>r.map(BigInt), score=([x,y])=>f(x)-f(y);
const sw=([x,y],a,b)=>(a-x)*Q(b,y)-(b-y)*Q(a,x);
const sources=hi.map((r,i)=>{
  const c=chord(r),c1=chord(lo[i]),G=score(c),G1=score(c1);
  assert.equal(G-G1,T);
  return {c,c1,G,G1,j:c[0]-c[1],j1:c1[0]-c1[1]};
}).filter(o=>!conflict(F(o.G1,o.G)));

const pool=new Map;
for(let a=2n;a<=90n;a++)for(let b=2n;b<=90n;b++)if(a!==b){
 const s=f(a)-f(b);
 if(!pool.has(s))pool.set(s,[]);
 pool.get(s).push([a,b]);
}
const targets=[];
for(const [s,rows] of pool)for(const r of rows)for(const q of pool.get(s-T)||[]){
 if(new Set([...r,...q]).size===4)targets.push({a:r[0],b:r[1],c:q[0],d:q[1],D:s});
}
function port(r, a, b){
  const [x,y]=r,j=x-y,G=score(r),g=a-b;
  const ds=sw(r,a,b), hn=j-g;
  const M=(j*Q(a,b)-g*Q(x,y))*(f(a)-f(x));
  if(!ds||!M||!hn)return null;
  return {h:F(a-x,hn),q:F(M,G*ds)};
}
function phases(src,o){
  if(src.G===o.D)return null;
  const a=port(src.c,o.a,o.b),b=port(src.c1,o.c,o.d);
  if(!a||!b)return null;
  return {h:mul(F(src.G-o.D),sub(a.h,b.h)),
          q:mul(F(-src.G1,o.D-T),mul(a.q,b.q))};
}
let good=0,live=0,relative=0,max=0;
for(const s of sources)for(const r of sources){
 if(s===r||s.c[0]===r.c[0]||s.c1[0]===r.c1[0]||s.c1[1]===r.c1[1]||s.j1===r.j1||
   key(F(s.G,s.j*s.j))===key(F(r.G,r.j*r.j))||conflict(F(r.G1,s.G)))continue;
 good++;
 const heads=new Map;
 for(const t of targets){
  const a=phases(s,t),b=phases(r,t);
  if(!a||!b)continue;
  live++;
  const h=key(sub(a.h,b.h)), q=div(a.q,b.q);
  const hs=t.a.toString()+"/"+h;
  const prev=heads.get(hs)||[];
  let k=1;
  for(const q1 of prev)if(sameclass(q1,q))k++;
  max=Math.max(k,max);
  prev.push(q);
  heads.set(hs,prev);
  // Direct coefficient placement: actual first and primed theta ratios share D and T.
  const alt=mul(F(s.G1,r.G1),
      mul(div(port(s.c,t.a,t.b).q,port(r.c,t.a,t.b).q),
          div(port(s.c1,t.c,t.d).q,port(r.c1,t.c,t.d).q)));
  assert.equal(key(alt),key(q));
  relative++;
 }
}

let alg=0;
for(const s of sources)for(const [x,y] of [s.c,s.c1])for(let g=-8n;g<=8n;g++){
  // D(c,c−g) has quadratic leading coefficient -g-2(x−y).
  const d0=sw([x,y],0n,-g),d1=sw([x,y],1n,1n-g),d2=sw([x,y],2n,2n-g);
  assert.equal(d2-2n*d1+d0,2n*(-g-2n*(x-y)));
  alg++;
}
assert(good>0&&live>0&&alg>0);
console.log("true t =",String(T),"matched source pairs =",good,"real targets =",targets.length);
console.log("full literal relative values and weighted-fibre keys:",relative,"finite max at (a,h,[Q]) =",max);
console.log("moving-denominator infinity coefficient checks:",alg);

// A genuine old p|T full-projector collision, not merely one Legendre bit.
const p=2281n;
for(let i=2n;i*i<=p;i++)assert(p%i);
assert.equal(T,32n*p);
const src=sources[0], ref=sources[1], nativeTargets=[
  [429n,505n,134n,374n],
  [76n,75n,136n,137n]
];
const all=[...src.c,...src.c1,...ref.c,...ref.c1,...nativeTargets.flat()];
assert.equal(new Set(all).size,16);
const M=x=>((x%p)+p)%p;
const signed=x=>{const r=M(x);return r<p-r?r:p-r;};
assert.equal(new Set(all.map(x=>signed(f(x)))).size,16);
assert(all.every(x=>M(f(x))));
assert.equal(new Set(all.map(signed)).size,16);
const inv=x=>{let a=M(x),b=p-2n,c=1n;assert(a);
    while(b){if(b&1n)c=M(c*a);a=M(a*a);b>>=1n;}return c;};
const red=a=>M(M(a[0])*inv(a[1]));
const data=nativeTargets.map(([a,b,c,d])=>{
 const o={a,b,c,d,D:f(a)-f(b)};
 assert.equal(o.D-score([c,d]),T);
 assert(M(o.D)&&M(o.D-T));
 for(const s of [src,ref]){
   assert(M(s.G)&&M(s.G1)&&M(s.G-o.D));
   for(const [r,x,y] of [[s.c,a,b],[s.c1,c,d]]){
     const [xx,yy]=r,j=xx-yy,g=x-y;
     assert([j,g,j-g,f(x)-f(xx),f(y)-f(yy),
        sw(r,x,y),j*Q(x,y)-g*Q(xx,yy)].every(v=>M(v)));
   }
 }
 const u=phases(src,o),v=phases(ref,o);
 return [sub(u.h,v.h),div(u.q,v.q)];
});
for(const [h,q] of data){assert.equal(red(h),1110n);assert.equal(red(q),1468n);}
assert.notEqual(key(data[0][0]),key(data[1][0]));
assert(!sameclass(data[0][1],data[1][1]));
assert(data[0][1][0]<0n&&data[1][1][0]>0n);
console.log("genuine old p=2281 shared full (H,Q) collision, exact H and [Q] both different");