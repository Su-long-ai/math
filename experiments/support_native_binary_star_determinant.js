'use strict';
const assert=require('node:assert/strict');
const abs=Math.abs, mod=(x,p)=>((x%p)+p)%p, K=(x,y)=>x+':'+y;
const prime=p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d!==0);
const primes=Array.from({length:220},(_,i)=>i+71).filter(prime);
function inverse(a,p){for(let k=1;k<p;k++)if(mod(k*a,p)===1)return k;throw Error('no inverse');}
function choose2(xs){return xs.flatMap((a,i)=>xs.slice(i+1).map(b=>[a,b]));}
function pairparts([a,b,c,d]){return [[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]];}
function purePair([a,b]){return [a+b,a**3+b**3];}
function seek(){
 const first=new Map(), n=57;
 for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++)for(let c=b+1;c<=n;c++)for(let d=c+1;d<=n;d++){
   const x=[a,b,c,d], t=K(a+b+c+d,a**3+b**3+c**3+d**3), y=first.get(t);
   if(!y){first.set(t,x);continue;}
   if(x.some(v=>y.includes(v)))continue;
   for(const [P0,P3] of pairparts(x))for(const [P1,P2] of pairparts(y)){
     const R=[P0,P1,P2,P3], z=R.map(purePair), [s,w]=z[0],
       [h,c0]=[z[1][0]-s,z[1][1]-w], [h2,c2]=[z[2][0]-s,z[2][1]-w], det=h*c2-h2*c0;
     if(!h||!h2||!det)continue;
     for(const p of primes){
       if(det%p||det%(p*p)===0||h%p===0||h2%p===0)continue;
       const k=mod(-c0*inverse(h,p),p), f=t=>t**3+k*t;
       const raw=R.flat(), score=raw.map(t=>mod(f(t),p));
       if(new Set(raw.map(t=>mod(t,p))).size!==8||new Set(score).size!==8)continue;
       if(z.some(([s,_])=>s%p===0)||new Set(z.map(([s,w])=>mod(w+k*s,p))).size!==1)continue;
       const r=mod(w+k*s,p);
       return {R,p,k,det,r,nSearched:n};
     }
   }
 }
 throw Error('no genuine native octet fixture');
}
const Q=seek(), {R,p,k,r}=Q, f=x=>x**3+k*x;
const roots=new Set(R.flat()), rawResidues=new Set([...roots].map(x=>mod(x,p))), scoreRes=new Set([...roots].map(x=>mod(f(x),p)));
for(let i=1;i<=3*p;i++){
 if(rawResidues.has(mod(i,p))||scoreRes.has(mod(f(i),p)))continue;
 roots.add(i);rawResidues.add(mod(i,p));scoreRes.add(mod(f(i),p));
}
const A=[...roots], B=[], at=new Map();
for(const raw of choose2(A)){
 const [a,b]=raw, s=a+b,w=f(a)+f(b);
 if(mod(s,p)&&mod(w,p)===r){
   assert(!B.some(y=>mod(y.s-s,p)===0));
   const v={s,w,D:a-b,raw};B.push(v);at.set(K(s,w),v);
 }
}
const P=R.map(arr=>B.find(z=>z.s===arr[0]+arr[1]&&z.w===f(arr[0])+f(arr[1])));
assert(P.every(Boolean));assert(new Set(P.flatMap(z=>z.raw)).size===8);
const first=[P[1].s-P[0].s,P[1].w-P[0].w], other=[P[2].s-P[0].s,P[2].w-P[0].w];
assert(first[1]!==0&&first[1]%p===0);assert.equal(first[1],P[3].w-P[2].w);assert.equal(first[0],P[3].s-P[2].s);
assert.equal(first[0]*other[1]-other[0]*first[1],Q.det);
assert.equal(mod(Q.det,p),0);assert.notEqual(mod(Q.det,p*p),0);
function histogram(S,T=S){
 const M=new Map();
 for(const x of S)for(const y of T){
   const v=K(y.s-x.s,y.w-x.w);
   if(!M.has(v))M.set(v,[]);
   M.get(v).push([x,y]);
 }
 return M;
}
const dif=histogram(B), energy=M=>[...M.values()].reduce((v,U)=>v+U.length**2,0), eB=energy(dif);
const U=dif.get(K(...first)).map(t=>t[0]);
assert(U.includes(P[0])&&U.includes(P[2])); assert(B.length>=7);
const shifts=[first,[0,0]];
const seed=P[0];
for(const z of B){
 const v=[z.s-seed.s,z.w-seed.w];
 if(shifts.some(([h,_])=>h===v[0]))continue;
 shifts.push(v);if(shifts.length===7)break;
}
assert.equal(shifts.length,7);
for(const [h,d] of shifts){
 const b=at.get(K(seed.s+h,seed.w+d));assert(b&&b.D!==0);
 assert.equal(3*(seed.s+h)*b.D**2,4*(seed.w+d)-(seed.s+h)**3-4*k*(seed.s+h));
}
const eU=energy(histogram(U)), eCross=energy(histogram(U,B));
assert(eCross*eCross<=eU*eB);
const cut=new Set([K(...first)]), cp=[...histogram(U,B)].filter(([t])=>cut.has(t));
assert(cp.reduce((z,[_,r])=>z+r.length,0)===U.length);
assert(eCross>=U.length**2);
const d0=first[0], c0=first[1], dets=new Map();
for(const y of B){
 const value=d0*(y.w-P[0].w)-c0*(y.s-P[0].s);
 if(!dets.has(value))dets.set(value,[]);
 dets.get(value).push(y.raw);
}
assert(dets.get(Q.det).some(z=>z[0]+z[1]===P[2].s));
let goodAux;
for(const q of [101,137,173,211,257,313,401]){
 if(shifts.some(([a,_],i)=>shifts.some(([b,_],j)=>i<j&&mod(a-b,q)===0)))continue;
 const key=(s,w,h,d)=>mod(4*(w+d)-(s+h)**3-4*k*(s+h),q);
 const sqCount=new Array(q).fill(0);
 for(let h=0;h<q;h++)sqCount[mod(h*h,q)]++;
 let count=0, unit=0, same=0;
 for(let s=0;s<q;s++){
   if(shifts.some(([h,_])=>mod(s+h,q)===0))continue;
   unit++;
   for(let w=0; w<q;w++){
     let prod=1;
     for(const [h,d] of shifts)prod*=sqCount[mod(key(s,w,h,d)*inverse(mod(3*(s+h),q),q),q)];
     count+=prod;
   }
   const branch=shifts.map(([h,d])=>mod(((s+h)**3+4*k*(s+h))*inverse(4,q)-d,q));
   if(new Set(branch).size<branch.length)same++;
 }
 assert(same<=2*21);
 goodAux={q,count,usableHorizontal:unit,collisionHorizontal:same};break;
}
assert(goodAux);
console.log(JSON.stringify({...Q,alphabetSize:A.length,points:B.length,oldCellProperParallelogram:P,baseShift:first,baseStar:U.length,seventhStar:shifts,energy:{B:eB,U:eU,mixed:eCross},goodAux,onlyFinite:true}));
