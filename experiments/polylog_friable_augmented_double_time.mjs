// Exact checks of augmented same-color anchors and two independent true times.
import assert from 'node:assert/strict';
const ps=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];
function sf(n){if(n<1)return false;for(const p of ps)if(n%p===0){n/=p;if(n%p===0)return false;}return n===1;}
function fall(n,r){if(n<r)return 0;let p=1;for(let k=0;k<r;k++)p*=n-k;return p;}
function tuples(xs,r,v,p=[]){if(p.length===r){v(p);return;}for(const x of xs)if(!p.includes(x))tuples(xs,r,v,[...p,x]);}
function mapPush(m,k,v){if(!m.has(k))m.set(k,[]);m.get(k).push(v);}
let seed=7711131;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}

let fibers=0,tupleChecks=0,alias=0,general=0,timeTests=0,high=0;
for(let round=0;round<14;round++){
 const C=5,D=7,j=1+round%3,h=C*D*j,T=1150;
 const S=Array.from({length:T},(_,i)=>i+1).filter(sf);
 const bg=S.filter(W=>W%C&&W%D), bs=new Set(bg);
 const X=S.filter(x=>x*C<=T&&x%D&&sf(x-D*j)),Y=S.filter(z=>z*D<=T&&z%C&&sf(z-C*j));
 const K=2+round%4, R=2+round%2,Q=2+round%2;
 for(const x of X.slice(0,15)){
  const fam=new Map(), reverse=new Map();
  for(const z of Y){
   const b=C*x-D*z;
   const w=bg.filter(a=>bs.has(a-b)).slice(0,K);
   if(w.length<K)continue;
   reverse.set(z,w);
   for(const W of w)mapPush(fam,W,z);
  }
  for(const [W,zs] of fam){
   if(zs.length<R)continue;
   fibers++;
   const m=zs.length,common=new Map();
   for(const z of zs)for(const W2 of reverse.get(z))if(W!==W2)mapPush(common,W2,z);
   assert.equal([...common.values()].reduce((n,r)=>n+r.length,0),m*(K-1));
   let lhs=0,qhigh=0;
   tuples(zs,R,zs2=>{
    const first=reverse.get(zs2[0]);
    const rhs=first.filter(W2=>W!==W2&&zs2.every(z=>reverse.get(z).includes(W2)));
    lhs+=rhs.length;
    if(rhs.length>=Q)qhigh++;
   });
   assert.equal(lhs,[...common.values()].reduce((n,l)=>n+fall(l.length,R),0));
   if(qhigh>0){
    const threshold=(qhigh*Q/(2*m*(K-1)))**(1/(R-1));
    const chosen=[...common.values()].filter(z=>z.length>=threshold);
    assert(chosen.length*m**R>=qhigh*Q/2);
    high++;
   }
   for(const [W2,cs] of common)if(cs.length>=2){
    const t=W-W2,k=W-C*x;
    const [z,u]=cs,V=W-C*x+D*z,U=W-C*x+D*u;
    assert(bs.has(W)&&bs.has(W-t)&&bs.has(V)&&bs.has(V-t)&&bs.has(U)&&bs.has(U-t));
    assert(sf(z-h/D)&&sf(u-h/D));
    const d1=z*(V-t)-(z-h/D)*V,d2=u*(U-t)-(u-h/D)*U;
    assert.equal(d1,(h-t)*z+(h/D)*k);
    assert.equal(d2,(h-t)*u+(h/D)*k);
    assert.equal(t,h-(d1-d2)/(z-u));
    if(h===t){assert.equal(d1,(h/D)*k);alias++;}else {assert.notEqual(d1,d2);general++;}
    if((z-u)%17&&(h/D)%17){
     let sol=0;
     for(let a=0;a<17;a++)for(let b=0;b<17;b++)
      if(((h-a)*z+(h/D)*b-d1)%17===0&&((h-a)*u+(h/D)*b-d2)%17===0)sol++;
     assert.equal(sol,1);timeTests++;
    }
   }
   tupleChecks++;
  }
 }
}
assert(fibers>0&&general>0&&high>0);

let allMomentChecks=0,allLift=0,alignedDegens=0;
for(let rep=0;rep<14;rep++){
 const D=2+rep%3;
 const A=[1,2,3,5,6,7,10,11,13,14,15].filter(()=>rand()%5!==0);
 const B=[1,2,3,4,5,6,7,8,10,11,13,14,15,16,17,19,21,22,23,26,29,30].filter(()=>rand()%5!==0);
 const aa=new Set(A),bb=new Set(B);
 const hs=[...new Set(A.flatMap(a=>A.flatMap(b=>a===b?[]:[D*(a-b)])))];
 const ts=[...new Set(B.flatMap(a=>B.flatMap(b=>a===b?[]:[a-b])))];
 const ks=[...new Set(A.flatMap(z=>B.map(v=>v-D*z)))];
 const shapes=new Map();
 for(const r of [2,3]){
  shapes.clear();
  tuples(A,r,zs=>mapPush(shapes,zs.map(z=>z-zs[0]).join(':'),zs[0]));
  let lhs=0,rhs=0;
  for(const h of hs)for(const t of ts)for(const k of ks){
   const m=A.filter(z=>aa.has(z-h/D)&&bb.has(D*z+k)&&bb.has(D*z+k-t)).length;
   lhs+=fall(m,r);
   if(t===h||t===-h)alignedDegens+=fall(m,r);
  }
  for(const [s,orig] of shapes){
   const ds=s.split(':').map(Number);
   const supports=B.filter(w=>ds.every(q=>bb.has(w+D*q)));
   rhs+=fall(orig.length,2)*fall(supports.length,2);
  }
  assert.equal(lhs,rhs);
  allMomentChecks++;allLift+=lhs;
 }
}
assert(allLift>0&&alignedDegens>0);
console.log(JSON.stringify({fibers,tupleChecks,high,alias,general,timeTests,allMomentChecks,allLift,alignedDegens}));
