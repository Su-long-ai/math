// Run: node experiments/check_support_native_matching_pair_quotient_energy.js
"use strict";
function ok(a,msg){if(!a)throw Error(msg);}
const f=x=>x**3n;
const D=253n, X=[16n,93n,14n,91n], Y=[46n,68n,39n,61n];
const mod=(x,q)=>(x%q+q)%q;
const rootSize=new Set([...X,...Y]).size;
ok(D>BigInt(rootSize),"true compound exceeds physical root dictionary");
ok(new Set([...X,...Y].map(x=>mod(f(x),D))).size===rootSize,"global score isolation for actual roots");
const pairs=[], classes=new Map;
for(const x of X)for(const y of Y){
 const T=f(x)+f(y), s=mod(T,D), A={x,y,T,s,q:(T-s)/D,L:x+y,Q:x*x-x*y+y*y};
 ok(A.L*A.Q===T,"true pure binary factorization");
 pairs.push(A);if(!classes.has(s))classes.set(s,[]);classes.get(s).push(A);
}
let quotientCount=0,rawCount=0;
const privateRoots=a=>new Set(a.flatMap(r=>[r.x,r.y])).size===2*a.length;
const key=(s,t)=>s+"/"+t;
const Qhist=new Map, Rhist=new Map;
function bump(M,x){M.set(x,(M.get(x)||0)+1);}
for(const [s,M] of classes){
 ok(new Set(M.map(z=>z.x)).size===M.length&&new Set(M.map(z=>z.y)).size===M.length,"honest partial matching");
 for(const A of M)for(const B of M)for(const C of M)for(const E of M){
  if(!privateRoots([A,B,C,E]))continue;
  if(A.q-B.q===0n || A.q-B.q!==C.q-E.q)continue;
  const t=A.T-B.T, U=A.T-C.T;
  ok(A.T+E.T===B.T+C.T&&t%D===0n&&U%D===0n,"same two exact scalar axes");
  ok(A.T*E.T-B.T*C.T===-t*U,"exact determinant sign");
  ok((A.L*E.L*A.Q*E.Q-B.L*C.L*B.Q*C.Q)%(D*D)===0n,"true double-digit product identity");
  quotientCount++;bump(Qhist,key(s,t));
 }
}
const rows=[];
for(const x of X)for(const y of Y)for(const u of X)for(const v of Y){
 const t=f(x)-f(y)-f(u)+f(v);
 if(t!==0n && t%D===0n) rows.push({x,y,u,v,t,S:mod(f(u)+f(y),D)});
}
for(const E of rows)for(const F of rows){
 if(E.t!==F.t||E.S!==F.S)continue;
 if(new Set([E.x,E.y,E.u,E.v,F.x,F.y,F.u,F.v]).size!==8)continue;
 rawCount++;bump(Rhist,key(E.S,E.t));
}
ok(quotientCount===rawCount&&quotientCount>=2,"count comparison on actual private atoms");
ok(Qhist.size===Rhist.size&&[...Qhist].every(([r,c])=>Rhist.get(r)===c),"counts agree on each actual exact level and residue");
ok(Qhist.has(key(1n,-583165n)),"real old independent score co-bin fixture");
const qs=[11n,23n,47n], D2=qs.reduce((a,b)=>a*b,1n);
function pow(a,j,q){let x=1n;while(j){if(j&1n)x=mod(x*a,q);a=mod(a*a,q);j>>=1n;}return x;}
function CRT(v){return mod(v.reduce((sum,r,i)=>{
 const q=qs[i], d=D2/q; return sum+r*d*pow(mod(d,q),q-2n,q);
},0n),D2);}
const local=qs.map(q=>{
 const R=Array.from({length:Number(q)},(_,i)=>BigInt(i));
 const F=new Map(R.map(x=>[mod(f(x),q),x]));
 ok(F.size===Number(q),"inert cube map bijective");
 const M=[];
 for(const x of R){const y=F.get(mod(1n-f(x),q));if(x>0n&&x<y)M.push([x,y]);}
 ok(new Set(M.flat()).size===2*M.length,"native involution orientation disjoint");
 return M;
});
let lifted=[];
for(const a of local[0])for(const b of local[1])for(const c of local[2]){
 const v=[a,b,c], x=CRT(v.map(r=>r[0])), y=CRT(v.map(r=>r[1]));
 if(lifted.length<120)lifted.push([x+(5n+BigInt(lifted.length%5))*D2,y+(5n+BigInt((lifted.length*3)%5))*D2]);
}
ok(lifted.length===120&&D2>240n&&new Set(lifted.flat().map(x=>mod(f(x),D2))).size===240,"critical-height fixture global isolation");
ok(lifted.every(([x,y])=>mod(f(x)+f(y),D2)===1n),"all actual lifted scores in native unit class");
console.log("OK",JSON.stringify({rootSize,classes:classes.size,largest:Math.max(...[...classes.values()].map(z=>z.length)),rawCount,quotientCount,exactBins:Qhist.size,diffuseCRTFixture:lifted.length}));
