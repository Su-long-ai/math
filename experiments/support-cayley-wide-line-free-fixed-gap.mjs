import assert from 'node:assert/strict';
const abs=x=>x<0n?-x:x;
const cv=n=>BigInt(n);
function T(t,n){
 if(n===0)return 1n;
 let a=1n,b=t;for(let k=2;k<=n;k++)[a,b]=[b,2n*t*b-a];
 return b;
}
function block(t,j){
 const u=T(t,7),Z=T(t,8),V=T(t,15);
 assert.equal(u*u+Z*Z+V*V-2n*u*Z*V,1n);
 const raw=[V-Z+1n+u,V+Z+1n-u,V-Z-1n-u,V+Z-1n+u];
 const cube=raw.map(x=>x**3n),alpha=cube[2]+cube[3],up=cube[0]+cube[1];
 assert.equal(up-alpha,16n);assert.equal(raw[0]+raw[1]-raw[2]-raw[3],4n);
 assert.ok(raw.every(x=>x>0n));
 assert.ok(raw[2]<raw[0]&&raw[0]<raw[1]&&raw[1]<raw[3]);
 return {t,j,raw,cube,alpha,up};
}
for(const m of [7,16]){
 const t0=1000000000n*cv(m)**4n,B=256n,blocks=Array.from({length:m},(_,j)=>block(t0+B*cv(j),j));
 const A=blocks.flatMap(E=>E.raw.map((x,b)=>({x,b,j:E.j})));
 assert.equal(A.length,new Set(A.map(a=>a.x)).size);
 const paired=new Map();
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
  const p=[A[i],A[j]],s=p[0].x**3n+p[1].x**3n;
  if(!paired.has(s))paired.set(s,[]);
  paired.get(s).push(p);
 }
 const exact=[];
 for(const [s,Ls] of paired)for(const L of Ls)for(const U of paired.get(s+16n)||[]){
   if(new Set([...U,...L].map(a=>a.x)).size!==4)continue;
   assert.equal(new Set([...U,...L].map(a=>a.j)).size,1);
   assert.deepEqual(U.map(a=>a.b).sort(),[0,1]);
   assert.deepEqual(L.map(a=>a.b).sort(),[2,3]);
   exact.push(U[0].j);
 }
 assert.equal(exact.length,m);
 assert.equal(new Set(exact).size,m);
 const short=[],long=[];
 for(const E of blocks){
  const a=[],b=[];
  for(let r=0;r<4;r++)for(let s=r+1;s<4;s++)
    ([0,2].includes(r)===[0,2].includes(s)?a:b).push(abs(E.cube[r]-E.cube[s]));
  short.push(a);long.push(b);
 }
 for(const K of [short,long])for(let j=1;j<m;j++)
  for(const a of K[j])for(const b of K[j-1])assert.ok(a>b+16n);
 assert.ok(long[0].every(a=>short[m-1].every(b=>a>b+16n)));
 const idx=[0,Math.floor(m/3),Math.floor(2*m/3),m-1],q=[];
 for(let i=0;i<4;i++)for(let j=0;j<i;j++){
  const E=blocks[idx[i]],F=blocks[idx[j]],s=16n+E.alpha+F.alpha;
  const signs=[E.cube[0],E.cube[1],F.cube[2],F.cube[3],-E.cube[2],-E.cube[3],-F.cube[0],-F.cube[1]];
  for(let k=1;k<255;k++){
   let v=0n;for(let a=0;a<8;a++)if(k>>a&1)v+=signs[a];
   assert.notEqual(v,0n);
  }
  let r=0;for(const [t,L] of paired)r+=4*L.length*(paired.get(s-t)?.length||0);
  assert.ok(r>=48);q.push({s,r});
 }
 assert.equal(new Set(q.map(E=>E.s)).size,6);
 const gaps=blocks.slice(1).map((x,j)=>x.alpha-blocks[j].alpha);
 const minG=gaps.reduce((u,v)=>u<v?u:v);
 assert.ok(minG>t0**44n);
 console.log(JSON.stringify({m,t0,B,rawN:A.length,exactWholeGapVertices:exact.length,firstRaw:blocks[0].raw,leastLowerScoreDigitSpacing:String(minG).length,firstGapDigits:String(16n).length,sixWeights:q.map(E=>E.r)},(_k,v)=>typeof v==='bigint'?v.toString():v));
}

const lim=140, seen=new Set();let quadraticTriples=0,lowDegree=0,integerRaw=0;
for(let k=3;k<=lim;k++){
 const W=[2,k];while(W.at(-1)<=2*lim**2)W.push(k*W.at(-1)-W.at(-2));
 for(let r=1;r<W.length&&W[r]<=lim;r++)for(let s=1;s<W.length&&W[s]<=lim;s++){
  for(const j of [r+s,Math.abs(r-s)]){
   if(j>=W.length||W[j]>lim)continue;
   const U=W[r],Z=W[s],V=W[j];
   assert.equal((2*V-U*Z)**2,(U*U-4)*(Z*Z-4));
   const r2=[V-Z+2+U,V+Z+2-U,V-Z-2-U,V+Z-2+U];
   if(r2.every(x=>x%2===0)){
    const x=r2.map(n=>cv(n/2));
    assert.equal(x[0]**3n+x[1]**3n-x[2]**3n-x[3]**3n,16n);
    assert.equal(x[0]+x[1]-x[2]-x[3],4n);
    integerRaw++;
   }
   seen.add([U,Z,V].join(','));
   if(Math.max(r,s,j)<=2)lowDegree++;
   else assert.ok((k/2)**3<=lim/2);
  }
 }
}
for(let u=3;u<=lim;u++)for(let z=3;z<=lim;z++){
 const q=(u*u-4)*(z*z-4),s=Math.round(Math.sqrt(q));
 if(s*s!==q)continue;
 for(const v of [(u*z+s)/2,(u*z-s)/2])if(Number.isInteger(v)&&v<=lim){
  quadraticTriples++;
  assert.ok(seen.has([u,z,v].join(',')));
 }
}
console.log(JSON.stringify({completeSmallTraceBox:lim,quadraticTriples,polynomialTraceTriples:seen.size,integerRaw,lowDegree}));

const slices=[];
for(const C of [2,4,6,10,24]){
 let exact=0,ratio=0,unbalanced=0;
 for(let u=C+1;u<=8*C;u++)for(let z=C+1;z<=8*C;z++){
   const discr=(u*u-C*C)*(z*z-C*C),q=Math.round(Math.sqrt(discr));
   if(q*q!==discr)continue;
   for(const V of [(u*z+q)/C,(u*z-q)/C]){
    if(!Number.isInteger(V)||V<=C||V>40*C)continue;
    const numer=[V-z+C+u,V+z+C-u,V-z-C-u,V+z-C+u];
    if(numer.some(x=>x%4!==0||x<=0))continue;
    const raw=numer.map(x=>cv(x/4)),f=raw.map(x=>x**3n);
    assert.equal(f[0]+f[1]-f[2]-f[3],cv(C)**3n/4n);exact++;
    const [a,b,k]=[u,z,V].sort((x,y)=>x-y);
    if(a===b)continue;
    let w;
    if(2*a*a-C*C<=b*C){w=a/C;unbalanced++;}
    else {w=(2*a*b-C*k)/(C*C);ratio++;}
    assert.ok(w>1);
    assert.ok(4*w**3-3*w<=k/C+1e-9);
   }
 }
 slices.push({C,exact,ratio,unbalanced});
}
let sd=723051,audit=0;
function random(){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return(sd>>>0)%997+1;}
for(const k of [0n,2n])for(let i=0;i<1000;i++){
 const [a,b,d1,d2]=Array.from({length:4},()=>cv(random()));
 const D=[a,b,d1,d2].reduce((u,v)=>u>v?u:v);
 const C=a+b-d1-d2,cs=[a,b,d1,d2].map(x=>x**3n+k*x),c=cs[0]+cs[1]-cs[2]-cs[3];
 const max=(x,y)=>x>y?x:y;
 const g1=max(abs(a-d1),abs(b-d2)),g2=max(abs(a-d2),abs(b-d1)),g=g1<g2?g1:g2;
 assert.ok(D*g*g<=32n*(abs(C)*D*D+abs(c)));
 audit++;
}
console.log(JSON.stringify({variableTrueCayleySlices:slices,arbitraryPureNonpureHeightChecks:audit}));
