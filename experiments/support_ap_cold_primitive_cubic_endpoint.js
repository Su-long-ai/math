'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const cube=x=>BigInt(x)**3n;
const apFree=A=>{
  const S=new Set(A);
  for(let i=0;i<A.length;i++) for(let j=i+1;j<A.length;j++) {
    if((A[i]+A[j])%2===0 && S.has((A[i]+A[j])/2)) return false;
  }
  return true;
};
const primitiveBuild=(B,start)=>{
  assert.ok(B.includes(1) && B.every(b=>b%5===1) && apFree(B));
  const G=B.reduce((a,b)=>gcd(a,cube(b)-1n),0n);
  let D=start;
  while(D%5!==1) D++;
  for(let i=0;gcd(G,cube(D+1)-cube(D))!==1n;i++,D+=5) assert.ok(i<1_000_000);
  const L=B.map(b=>D*b), R=B.map(b=>(D+1)*b), A=L.concat(R);
  assert.equal(new Set(A).size,2*B.length);
  assert.ok(apFree(A));
  assert.equal(A.reduce((a,b)=>gcd(a,BigInt(b)),0n),1n);
  assert.equal(A.reduce((a,b)=>gcd(a,cube(b)-cube(A[0])),0n),1n);
  return {D,G,L,R,A};
};
const layers=new Map();
const make=(depth,w,e)=>{
  if(depth===5){(layers.get(e)||layers.set(e,[]).get(e)).push(w);return;}
  for (let j=0;j<5;j++) make(depth+1,10*w+j,e+j*j);
};
make(0,0,0);
const [sphere,radius]=[...layers].map(([r,B])=>[B,r]).sort((a,b)=>b[0].length-a[0].length)[0];
const min=Math.min(...sphere), B=sphere.map(x=>5*(x-min)+1), N=Math.max(...B);
const wide=primitiveBuild(B,Math.max(6,Math.floor(B.length**2/N)));
const diff=new Map();
for(const x of B) for(const y of B) diff.set(x-y,(diff.get(x-y)||0)+1);
const E=[...diff.values()].reduce((a,b)=>a+b*b,0);
assert.ok(E*(2*N+1)>=B.length**4);
console.log({behrendRadius:radius,baseSize:B.length,wideSize:wide.A.length,actualHeight:Math.max(...wide.A),D:wide.D,primitiveScore:true,rawAPs:0,baseRawEnergy:E});

// Find one whole physical eight-distinct equality inside residue class 1 mod 5.
// Keep the root 1 on one shore and require its entire eight-root union 3AP-free.
const T=Array.from({length:101},(_,i)=>5*i+1);
const C=T.map(t=>t**3), bins=new Map();
for(let i=1;i<T.length;i++) for(let j=i+1;j<T.length;j++) for(let k=j+1;k<T.length;k++){
  const q=[T[0],T[i],T[j],T[k]];
  if(!apFree(q)) continue;
  const s=C[0]+C[i]+C[j]+C[k];
  (bins.get(s)||bins.set(s,[]).get(s)).push(q);
}
let witness=null;
outer: for(let i=1;i<T.length;i++) for(let j=i+1;j<T.length;j++)
for(let k=j+1;k<T.length;k++) for(let l=k+1;l<T.length;l++){
  const s=C[i]+C[j]+C[k]+C[l];
  const lefts=bins.get(s);
  if(!lefts) continue;
  const q=[T[i],T[j],T[k],T[l]];
  for(const p of lefts) if(new Set(p.concat(q)).size===8 && apFree(p.concat(q))) {
    witness=[p,q];break outer;
  }
}
assert.ok(witness);
const A0=witness.flat(), result=primitiveBuild(A0,6);
const score=q=>q.reduce((a,b)=>a+cube(b),0n);
assert.equal(score(witness[0]),score(witness[1]));
function measure(A) {
  const bins=new Map(), disj=new Map();
  for(const a of A) for(const b of A) for(const c of A) for(const d of A) {
    const v=[a,b,c,d], k=score(v);
    bins.set(k,(bins.get(k)||0)+1);
    if(new Set(v).size===4) (disj.get(k)||disj.set(k,[]).get(k)).push(v);
  }
  let pr=0;
  for(const hits of disj.values()) for(const a of hits) for(const b of hits) {
    if(new Set(a.concat(b)).size===8)pr++;
  }
  return [[...bins.values()].reduce((x,y)=>x+y*y,0),pr];
}
const all=measure(result.A), left=measure(result.L), right=measure(result.R), orig=measure(A0);
assert.deepEqual(left,orig);assert.deepEqual(right,orig);
assert.ok(all[1]>=left[1]+right[1] && left[1]>=2*24*24);
console.log({witness,score:String(score(witness[0])),pitches:[result.D,result.D+1],original:orig,left,right,whole:all,rawAPs:0});
