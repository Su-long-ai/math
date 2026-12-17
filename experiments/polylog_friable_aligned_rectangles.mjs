// Finite replay for the genuine central rectangle count and residue transpose.
import assert from 'node:assert/strict';

let seed=41654381;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67];
function sf(n){if(n<1)return false;for(const p of primes)if(n%p===0){n/=p;if(n%p===0)return false;}return n===1;}
const C=5,D=7,h=35;
function stock(mark,other,need){
 const got=[];
 for(let u=h+1;u<12000&&got.length<need;u++)
  if(u%mark===0&&u%other!==0&&sf(u)&&sf(u-h)&&!got.includes(u-h)) got.push(u);
 assert.equal(got.length,need);
 return got;
}
const matrix=(n,m,f)=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>f(i,j)));
const tau=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0).length;
function count(A,X,Z,cut){
 const n=X.length,m=Z.length;
 const cX=matrix(n,n,(i,j)=>A[i].reduce((s,e,k)=>s+Number(e&&A[j][k]),0));
 const cY=matrix(m,m,(i,j)=>A.reduce((s,a)=>s+Number(a[i]&&a[j]),0));
 let PX=0,PY=0,WX=0,WY=0,raw=0,badX=0,badY=0,badC=0,good=0;
 const per=matrix(n,m,()=>0);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){const k=cX[i][j];PX+=k;WX+=k*(k-1);}
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j){const k=cY[i][j];PY+=k;WY+=k*(k-1);}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let a=0;a<m;a++)for(let b=a+1;b<m;b++)
  if(A[i][a]&&A[i][b]&&A[j][a]&&A[j][b]){
   raw++;
   const genuine=new Set([X[i]-Z[a],X[i]-Z[b],X[j]-Z[a],X[j]-Z[b]]).size===4;
   if(!genuine)badC+=4;
   if(cX[i][j]<cut)badX+=4;
   if(cY[a][b]<cut)badY+=4;
   if(genuine&&cX[i][j]>=cut&&cY[a][b]>=cut){
    good++;per[i][a]++;per[i][b]++;per[j][a]++;per[j][b]++;
   }
  }
 assert.equal(WX,WY);assert.equal(WX,4*raw);
 assert(WX+1e-10>=PX*PX/(n*n)-PX&&WY+1e-10>=PY*PY/(m*m)-PY);
 assert(badX<=cut*PX&&badY<=cut*PY&&badC<=2*PX);
 return {per,good};
}
let staticChecks=0,rainbow=0,modularChecks=0,products=0;
for(let k=0;k<42;k++){
 const n=9+rand()%6,m=9+rand()%6,X=stock(C,D,n),Z=stock(D,C,m);
 const A=matrix(n,m,()=>rand()%100<52+(k%5)*11), cut=2+k%4, threshold=2+(k*3)%8;
 const W=count(A,X,Z,cut);
 const bad=matrix(n,m,(i,j)=>A[i][j]&&W.per[i][j]<threshold);
 const G=count(bad,X,Z,cut);
 const edges=bad.flat().filter(Boolean).length;
 assert(4*G.good<=threshold*edges);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)assert(G.per[i][j]<=W.per[i][j]);
 staticChecks++;rainbow+=W.good;
 const i=rand()%n,a=rand()%m;
 if(!A[i][a])continue;
 const occurrences=new Map();
 for(const u of [2,3,5,7])for(const v of [3,5,7,11])if(u!==v){
  const xs=X.flatMap((x,j)=>(x-X[i])%(C*u)===0?[j]:[]);
  const zs=Z.flatMap((z,b)=>(z-Z[a])%(D*v)===0?[b]:[]);
  const fine=count(xs.map(j=>zs.map(b=>A[j][b])),xs.map(j=>X[j]),zs.map(b=>Z[b]),2);
  let tally=0;
  for(const j of xs)for(const b of zs)if(j!==i&&a!==b&&A[j][a]&&A[i][b]&&A[j][b]){
   if(new Set([X[i]-Z[a],X[i]-Z[b],X[j]-Z[a],X[j]-Z[b]]).size!==4)continue;
   const dx=(X[j]-X[i])/C,dz=(Z[b]-Z[a])/D,p=dx*dz;
   assert(p&&p%u===0&&p%v===0);
   const o=occurrences.get(p)??[];o.push([u,v,dx,dz]);occurrences.set(p,o);tally++;
  }
  assert.equal(tally,fine.per[xs.indexOf(i)][zs.indexOf(a)]);modularChecks++;
 }
 for(const [p,os] of occurrences){
  const pairs=new Set(os.map(x=>x.slice(0,2).join(':')));
  assert(pairs.size<=tau(Math.abs(p))**2);
  for(const pair of pairs)assert(os.filter(x=>x.slice(0,2).join(':')===pair).length<=2*tau(Math.abs(p)));
 }
 products+=occurrences.size;
}
assert(rainbow>100&&products>0);
let residueChecks=0,diagTerms=0,offTerms=0;
for(let rep=0;rep<32;rep++){
 const T=140+rand()%70,S=Array.from({length:T},(_,i)=>i+1).filter(sf);
 const Ds=[2,3,5,7,11,13].filter(()=>rand()%4!==0);
 const ms=[2,3,4,5,7,8,11,13,17].filter(()=>rand()%4!==0);
 const set=new Set(S);
 for(const m of ms){
  let lhs=0,diag=0,rhs=0;
  for(const d of Ds)for(let j=-Math.floor(T/d);j<=Math.floor(T/d);j++)if(j!==0){
   const row=S.filter(x=>set.has(x-d*j)),a=Array(m).fill(0);
   for(const x of row)a[x%m]++;
   lhs+=a.reduce((s,n)=>s+n*n,0);diag+=row.length;
  }
  const f=new Map();
  for(const x of S)for(const y of S)if(x!==y&&(x-y)%m===0){
   const q=x-y;if(!f.has(q))f.set(q,[]);f.get(q).push(x);
  }
  for(const row of f.values())for(const x of row)for(const z of row)if(x!==z)
    rhs+=Ds.filter(d=>(x-z)%d===0).length;
  assert.equal(lhs,diag+rhs);
  residueChecks++;diagTerms+=diag;offTerms+=rhs;
 }
}
assert(offTerms>0);
console.log(JSON.stringify({staticChecks,rainbow,modularChecks,products,residueChecks,diagTerms,offTerms}));
