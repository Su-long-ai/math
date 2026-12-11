import assert from 'node:assert/strict';
const mod=(a,p)=>(a%p+p)%p;
const add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const sumA=a=>a.reduce((p,x)=>p+x,0);
const sq=m=>[...m.values()].reduce((s,w)=>s+w*w,0);
const mkA=(n,f)=>Array.from({length:n},(_,j)=>f(j+1));
function init(A,rawPrivate=false) {
 const P=[];
 for(let i=0;i<A.length;i++)for(let j=(rawPrivate?i+1:0);j<A.length;j++)
  P.push({s:A[i]+A[j],r:[i+1,j+1]});
 const V=new Map();
 for(const U of P)for(const L of P){const c=U.s-L.s;
  if(!V.has(c))V.set(c,[]);
  V.get(c).push({U,L,beta:L.s,roots:[...U.r,...L.r]});
 }
 return {P,V};
}
function h4(A) {
 const b=new Map(),quad=new Map();
 for(const u of A)for(const v of A)add(b,u+v);
 for(const [u,m] of b)for(const [v,k] of b)add(quad,u+v,m*k);
 return quad;
}
const n=18, p=[5,7], R=p[0]*p[1],D=R*11, tests=[];
for(const k of [0,2]){
 const f=x=>x**3+k*x,A=mkA(n,f),{V}=init(A),M=new Map();
 let T=0;
 for(const W of V.values()){
  T+=W.length**2;
  for(const E of W)for(const F of W){
   const d=E.beta-F.beta;
   if(d&&d%R===0){assert.equal(E.U.s-F.U.s,d);add(M,d);}
  }
 }
 assert.equal(T,sq(h4(A)));
 for(const [d,W] of V)if(d&&d%R===0)assert.equal(M.get(d),W.length**2);
 assert.equal(M.size,[...V.keys()].filter(d=>d&&d%R===0).length);
 tests.push({k,T,matchedLabels:M.size,nativeReal:[...M].reduce((v,[d,w])=>v+w*Math.cos(2*Math.PI*mod(d,D)/D),0)});
 const U=mkA(10,f),Q=23*D,small=init(U).V;
 let a=0,b=0;
 for(const W of small.values()){
  let re=0,im=0;
  for(const E of W){const x=2*Math.PI*mod(E.beta,D)/D;re+=Math.cos(x);im+=Math.sin(x);}
  a+=re*re+im*im;
 }
 function F4(j){
   let re=0,im=0;
   for(const u of U){const x=2*Math.PI*mod(u*j,Q)/Q;re+=Math.cos(x);im+=Math.sin(x);}
   return (re*re+im*im)**2;
 }
 const h=Array.from({length:Q},(_,j)=>F4(j));
 for(let j=0;j<Q;j++)b+=h[j]*h[(j+23)%Q];
 assert.ok(Math.abs(a-b/Q)<1e-6);
 tests.at(-1).actualAutocorrelation=a;
}
const A=mkA(64,x=>x**3), quartet=h4(A);
const raw=[[[1,17],[8,10]],[[6,15],[4,5]],[[33,39],[9,45]],[[25,26],[2,31]]];
const v=raw.map(([U,L])=>({u:sumA(U.map(x=>A[x-1])),l:sumA(L.map(x=>A[x-1])),roots:[...U,...L]}));
assert.equal(new Set(v.flatMap(E=>E.roots)).size,16);
assert.ok(v.every(E=>E.u-E.l===3402));
const s=[];
for(let i=0;i<v.length;i++)for(let j=0;j<i;j++){assert.equal(v[i].u+v[j].l,v[j].u+v[i].l);s.push(v[i].u+v[j].l);}
assert.equal(new Set(s).size,6);
assert.ok(s.every(t=>quartet.has(t)));
const d=v[2].l-v[3].l;
assert.equal(d,62055);
assert.ok(d>0&&d%5===0&&d%7===0&&d%D!==0);
const lifting=[0,1,2,11,17,34].map(a=>mod(d*(1+a*11),D));
assert.ok(lifting.every(a=>a===lifting[0]));
assert.ok(Math.cos(2*Math.PI*lifting[0]/D)>0);
console.log(JSON.stringify({tests,actual16:{c:3402,s,sWeights:s.map(t=>quartet.get(t)),d,R,lifting}}));

let rng=17483;
function xorshift(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return rng>>>0;}
const result=[];
for(const n of [14,20]){
 const N=Math.ceil(n**2.8),S=new Set();
 while(S.size<n)S.add(1+xorshift()%N);
 const X=[...S],{V,P}=init(X),scores=h4(X);
 let T=0,E=0,cDisplay=[];
 for(const [c,vs] of V){
  T+=vs.length**2;
  const sc=new Map();
  for(const u of vs)for(const v of vs)add(sc,u.beta+v.beta+c);
  const ec=sq(sc);E+=ec;
  if(c&&vs.length>=n)cDisplay.push([c,vs.length,ec]);
 }
 assert.equal(T,sq(scores));
 assert.ok(T>=n**8/(4*N));
 for(const [c,q,e] of cDisplay)assert.ok(e>=q*q);
 result.push({n,N,T,E,peakScore:Math.max(...scores.values()),peakGap:Math.max(...[...V].filter(([c])=>c).map(r=>r[1].length)),largestDispersedBins:cDisplay.sort((a,b)=>b[1]-a[1]).slice(0,4)});
}
console.log(JSON.stringify({scalarFixtures:result,scope:'finite exact scalar examples, not fixed cubic or asymptotic evidence'}));
const dRow=v[0].l-v[1].l,dCol=d;
const pRow=7,pCol=5,aux=11,aRow=5,aCol=4;
assert.ok(dRow&&dRow%pRow===0&&dCol%pCol===0);
assert.equal(mod(dRow*aRow,pRow*aux)/(pRow*aux),10/11);
assert.equal(mod(dCol*aCol,pCol*aux)/(pCol*aux),1/11);
const angular=x=>Math.min(mod(x,1),1-mod(x,1));
assert.ok(angular(dRow*aRow/(pRow*aux))<1/6);
assert.ok(angular(dCol*aCol/(pCol*aux))<1/6);
console.log(JSON.stringify({dualActualPhase:{dRow,dCol,pRow,pCol,aux,aRow,aCol,trueScoreWeights:s.map(t=>quartet.get(t))}}));
