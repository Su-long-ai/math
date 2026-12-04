'use strict';
const assert=require('node:assert/strict');
const h=45773, q=503, n=150; // h=91q, fixed integer level.
const f=x=>x**3, mod=(x,p)=>((x%p)+p)%p;
const pow=(x,k,p)=>{let b=1;for(x=mod(x,p);k;k>>=1,x=mod(x*x,p))if(k&1)b=mod(b*x,p);return b};
const inv=(x,p)=>{assert.notEqual(mod(x,p),0);return pow(x,p-2,p)};
const prime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1;};
const A=Array.from({length:n},(_,i)=>i+1), pbank=[359,383,419,431,443,449];
assert.equal(h,45773);assert.equal(mod(h,q),0);
for(const p of [q,...pbank]){
 assert(prime(p)&&p>2*n&&p%3===2);
 assert.equal(new Set(A.flatMap(x=>[mod(f(x),p),mod(-f(x),p)])).size,2*n);
 if(p!==q)assert(p<q&&mod(h,p));
}
const pairs=new Map(), add=(M,k,v)=>{if(M.has(k))M.get(k).push(v);else M.set(k,[v]);};
for(const x of A)for(let w=x+1;w<=n;w++)add(pairs,f(x)+f(w),[x,w]);
const rows=[];
for(const [S,plus] of pairs)for(const [x,w] of plus)for(const [y,z] of pairs.get(S-h)||[]){
 if(new Set([x,w,y,z]).size===4)rows.push({raw:[x,w,y,z],S,U:mod(x-y,q),G:mod(f(x)-f(y),q),V:mod(x-z,q),J:mod(f(x)-f(z),q)});
}
assert.equal(rows.length,113);
const first=new Map();
for(const R of rows)for(let a=0;a<q;a++)add(first,[a,mod(R.G-a*R.U,q)].join(','),R);
let m1=0,m2=0,lim=0;for(const list of first.values()){m1+=list.length;m2+=list.length**2;lim=Math.max(lim,list.length);}
let projectedPairs=0,equalPairs=0;
for(const R of rows)for(const S of rows){if(R.U!==S.U)projectedPairs++;else if(R.G===S.G)equalPairs++;}
assert.equal(m1,q*rows.length);
assert.equal(m2,projectedPairs+q*equalPairs);
const profiles=new Map();let liveMarkedPairs=0, distinctMarkedPrimeNames=0;
for(const p of pbank){
 let count=0;
 for(let r=0;r<rows.length;r++)for(let s=r+1;s<rows.length;s++){
  const R=rows[r],T=rows[s];
  if(R.S===T.S||mod(R.S-T.S,p)||new Set([...R.raw,...T.raw]).size!==8)continue;
  count++;if(R.U===T.U||R.V===T.V)continue;
  const a=mod((T.G-R.G)*inv(T.U-R.U,q),q),b=mod(R.G-a*R.U,q),g=mod((T.J-R.J)*inv(T.V-R.V,q),q),d=mod(R.J-g*R.V,q);
  const key=[a,b,g,d].join(',');
  if(!profiles.has(key)){
   const list=(first.get([a,b].join(','))||[]).filter(Z=>mod(Z.J-g*Z.V,q)===d);
   assert(list.length>=2&&list.includes(R)&&list.includes(T));
   const read=new Map();
   for(const Z of list){
    const X=mod((Z.G*inv(Z.U,q)-Z.J*inv(Z.V,q)-Z.U**2+Z.V**2)*inv(3*(Z.V-Z.U),q),q);
    assert.equal(X,Z.raw[0]);add(read,[Z.V,Z.J].join(','),Z);
   }
   assert([...read.values()].every(arr=>arr.length<=6)); // ≤2 first heads ×3 genuine first mates.
   profiles.set(key,list);
  }
 }
 if(count)distinctMarkedPrimeNames++;
 liveMarkedPairs+=count;
}
assert.equal(liveMarkedPairs,64);assert.equal(distinctMarkedPrimeNames,6);
assert(profiles.size>=40);
const triQ=101, triH=8181, triRows=[[5,36,18,32],[13,41,30,33],[12,24,8,19]];
assert.equal(mod(triH,triQ),0);assert.equal(new Set(triRows.flat()).size,12);
for(const [x,w,y,z] of triRows){
 assert.equal(f(x)+f(w)-f(y)-f(z),triH);
 assert.equal(mod(f(x)-f(y)-27*(x-y)-98,triQ),0);
 assert.equal(mod(f(x)-f(z)-2*(x-z)-34,triQ),0);
}
console.log(JSON.stringify({q,h,n,physicalRows:rows.length,firstLineWeightedMass:m1,firstLineSquaredMass:m2,maxFirstPool:lim,physicalMarkedPairs:liveMarkedPairs,distinctMarkedPrimeNames,candidateProfiles:profiles.size,extraTrueThreeRowProfile:triRows.length,maxProfile:Math.max(...[...profiles.values()].map(list=>list.length))}));
