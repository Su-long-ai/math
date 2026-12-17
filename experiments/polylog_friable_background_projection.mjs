// Finite positive ledgers for the true-time background projection.
import assert from 'node:assert/strict';

const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];
function sf(n){if(n<1)return false;for(const p of primes)if(n%p===0){n/=p;if(n%p===0)return false;}return n===1;}
function countMaps(map,key,value){if(!map.has(key))map.set(key,[]);map.get(key).push(value);}
function fall(n,r){let out=1;for(let i=0;i<r;i++)out*=n-i;return out;}
function tuples(a,r,visit,path=[]){if(path.length===r){visit(path);return;}for(const x of a)if(!path.includes(x))tuples(a,r,visit,[...path,x]);}
const card=(n,m)=>Array.from({length:n},()=>Array(m).fill(0));
let seed=174516;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
let cellChecks=0,lifted=0,thin=0,thick=0,transposedPairs=0,colorChecks=0,actualCodeg=0;
for(let round=0;round<32;round++){
 const C=5,D=7,j=1+rng()%3,h=C*D*j,T=2700,K=2+rng()%3,cap=1+rng()%4;
 const S=Array.from({length:T},(_,i)=>i+1).filter(sf), B=S.filter(u=>u%C!==0&&u%D!==0);
 const bs=new Set(B), Y=S.filter(z=>z*D<=T&&z%C!==0&&sf(z-C*j));
 const X=S.filter(x=>x*C<=T&&x%D!==0&&sf(x-D*j));
 const chosen=new Map();
 function row(b){if(!chosen.has(b))chosen.set(b,B.filter(w=>bs.has(w-b)).slice(0,K));return chosen.get(b);}
 const proj=new Map(),DofX=new Map(), rightShifts=new Map();
 for(const z of Y)for(const z2 of Y)if(z!==z2) countMaps(rightShifts,z2-z,[z,z2]);
 const RofB=new Map();
 for(const v of B)for(const v2 of B)if((v2-v)%D===0) RofB.set(v2-v,(RofB.get(v2-v)??0)+1);
 let cellMass=0,cellThin=0,cellThick=0;
 for(const x of X)for(const z of Y){
  const b=C*x-D*z,r=row(b);
  if(r.length!==K)continue;
  const q=DofX.get(x)??[];q.push(z);DofX.set(x,q);
  for(const W of r) {
   if(!proj.has(x))proj.set(x,new Map());
   countMaps(proj.get(x),W,[z,W-b,b]); cellMass++;
  }
 }
 for(const [x,TW] of proj){
  let upper=0,seen=0,small=0,smallPairs=0;
  const Sx=DofX.get(x);
  for(const [p,R] of rightShifts)upper+=R.length*(RofB.get(D*p)??0);
  for(const Z of TW.values()){
   seen+=fall(Z.length,2);
   for(const [z,v] of Z)for(const [zp,vp] of Z)if(z!==zp){
    assert.equal(vp-v,D*(zp-z));
    if((RofB.get(D*(zp-z))??0)<=K)small++;
   }
  }
  for(const z of Sx)for(const zp of Sx)if(z!==zp&&(RofB.get(D*(zp-z))??0)<=K)smallPairs++;
  assert(seen<=upper);assert(small<=K*smallPairs);
  transposedPairs+=seen;
 }
 const thinProj=new Map();
 for(const [x,TW] of proj)for(const [W,zz] of TW){
  if(zz.length<=cap){cellThin+=zz.length;if(!thinProj.has(x))thinProj.set(x,new Map());thinProj.get(x).set(W,zz[0]);}
  else cellThick+=zz.length;
 }
 assert.equal(cellMass,cellThin+cellThick);
 const xkeys=[...thinProj.keys()];
 for(let i=0;i<xkeys.length;i++)for(let j=i+1;j<xkeys.length;j++){
  const x=xkeys[i],y=xkeys[j],A=thinProj.get(x),B1=thinProj.get(y);
  const shared=[...A.keys()].filter(w=>B1.has(w));
  if(shared.length<2)continue;
  actualCodeg++;
  const kx=C*(y-x);let sameB=0;
  for(const W of shared){
   const [z,v,b]=A.get(W),[q,u,c]=B1.get(W);
   assert.equal(W,v+b);assert.equal(W,u+c); // same actual W
   assert.equal(v-u,c-b);
   if(c===b){assert.equal(D*(q-z),kx);sameB++;}
   if(q===z)assert.equal(c-b,kx);
   let conflicts=0;
   for(const WW of shared)if(WW!==W){
    const ends=[A.get(WW)[2],B1.get(WW)[2]];
    if(ends.includes(b)||ends.includes(c))conflicts++;
   }
   assert(conflicts<=4*K);
   colorChecks++;
  }
  if(kx%D)assert.equal(sameB,0);
  else assert(sameB<=K*(rightShifts.get(kx/D)?.length??0));
 }
 cellChecks++;lifted+=cellMass;thin+=cellThin;thick+=cellThick;
}
assert(lifted>0&&thin>0&&thick>0&&actualCodeg>0&&transposedPairs>0);

let identities=0,threeAnchorMass=0;
for(let test=0;test<12;test++){
 const X=[1,2,3,5,6,7,10,11,13,14,15].filter(()=>rng()%4!==0);
 const B=[1,2,3,5,6,7,10,11,13,14,15,17,19,21,22,23,26,29,30].filter(()=>rng()%4!==0);
 const set=new Set(X),bs=new Set(B),D=2+test%3;
 const hs=[...new Set(X.flatMap(a=>X.flatMap(b=>a===b?[]:[D*(a-b)])))];
 const K=[...new Set(X.flatMap(z=>B.map(v=>v-D*z)))];
 for(const k of [2,3]){
  let lhs=0,rhs=0;
  for(const h of hs)for(const b of K){
   const n=X.filter(z=>set.has(z-h/D)&&bs.has(D*z+b)).length;
   lhs+=fall(n,k);
  }
  const shapes=new Map();
  tuples(X,k,js=>countMaps(shapes,js.map(z=>z-js[0]).join(':'),js[0]));
  for(const [J,starts] of shapes){
   const l=J.split(':').map(Number);
   const copies=B.filter(v=>l.every(a=>bs.has(v+D*a))).length;
   rhs+=fall(starts.length,2)*copies;
  }
  assert.equal(lhs,rhs);identities++;threeAnchorMass+=lhs;
 }
}
assert(threeAnchorMass>0);
console.log(JSON.stringify({cellChecks,lifted,thin,thick,transposedPairs,colorChecks,actualCodeg,identities,threeAnchorMass}));
