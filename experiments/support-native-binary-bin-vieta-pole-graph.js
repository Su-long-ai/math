'use strict';
const assert=require('node:assert/strict');
const M=(a,p)=>((a%p)+p)%p;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const pow=(a,k,p)=>{let z=1;for(;k;k>>=1,a=M(a*a,p))if(k&1)z=M(z*a,p);return z;};
const cube=(x)=>x*x*x;
const polar=(P,Q,p)=>M(P.reduce((s,x,i)=>s+cube(x-Q[i]),0),p);
const denominator=(P,Q)=>{
 const U=P.map((x,i)=>Q[i]-x),A=U.reduce((z,x)=>z+cube(x),0),
       B=3*P.reduce((z,x,i)=>z+x*U[i]*U[i],0),g=U.reduce(gcd,0);
 return A?Math.abs(A)/gcd(A,g*(A+B)):null;
};
const isGood=(t,k,p)=>M(t*(27*t*t+16*k*k*k),p)!==0;
const rows=(p,k,t)=>{
 const f=x=>M(cube(x)+k*x,p),pair=(s)=>{
   const out=[];for(let x=0;x<p;++x)for(let y=0;y<p;++y)
     if(M(f(x)+f(y),p)===M(s,p))out.push([x,y]);
   return out;
 };
 const out=[];
 for(const A of pair(t))for(const B of pair(-t)){
   const P=[...A,...B], s=P.map(f);
   if(s.some((x,i)=>s.some((y,j)=>i<j&&M(x+y,p)===0)))continue;
   out.push(P);
 }
 return out;
};
// The quartic is verified on every relevant actual modular binary point.
const disc=(a,k,t,p)=>{
 const b=pow(a,p-2,p);
 return [k*k*(1-b)**2,12*t,-6*k*(1+b),0,-3].map(x=>M(x,p));
};
const dot=(c,x,p)=>M(c.reduceRight((s,z)=>M(s*x+z,p),0),p);
const panels=[];
for(const [p,k,t] of [[31,0,1],[37,1,1],[43,-7,2],[61,1,2]]){
 assert(isGood(t,k,p)&&isGood(-t,k,p));
 const rr=rows(p,k,t),A=Array.from({length:p},(_,i)=>i).filter(x=>pow(x,3,p)===1);
 assert.equal(A.length,3);
 const inv=Array.from({length:p},(_,i)=>i?pow(i,p-2,p):0);
 const tags=[], matched=new Map();
 let algebra=0;
 for(const a of A)for(const b of A){
   const dA=disc(a,k,t,p),dB=disc(b,k,-t,p);
   for(let mu=1;mu<p;mu++)if(dA.every((v,i)=>v===M(dB[i]*pow(mu,4-i,p),p)))
     matched.set([a,b,mu].join('/'),{a,b,mu,points:0});
   const row=rr.map(R=>{
     const u=M(R[0]+a*R[1],p),v=M(R[2]+b*R[3],p);
     const sa=M(R[0]-a*R[1],p),sb=M(R[2]-b*R[3],p);
     assert.equal(M((3*u*sa+k*(1-inv[a]))**2,p),dot(dA,u,p));
     assert.equal(M((3*v*sb+k*(1-inv[b]))**2,p),dot(dB,v,p));
     algebra+=2;
     if(v===0)return u===0?-2:-1;
     const tag=M(u*inv[v],p), ex=matched.get([a,b,tag].join('/'));
     if(ex)ex.points++;
     return tag;
   });
   tags.push(row);
 }
 let deckAtoms=0,differentAtoms=0;
 for(const [key,{a,b,mu,points}] of matched){
   assert.equal(pow(mu,3,p),p-1);
   if(!k||a===1||b===1)assert.equal(points,0,key);
   else if(points)deckAtoms++;
 }
 const eligible=rr.map((_,i)=>i).filter(i=>tags.every(K=>K[i]!==-2));
 // Bounded same-atom degree for every eligible fixed target, including the
 // matched nonlinear deck case and zero/infinite projections.
 let maxTag=0,pole=0;
 const adjacency=rr.map(()=>new Set());
 for(const i of eligible){
   const n=tags.map(()=>new Map());
   for(const j of eligible)if(i!==j&&polar(rr[i],rr[j],p)===0){
     adjacency[i].add(j);pole++;
     for(let z=0;z<tags.length;++z){
       const T=tags[z][j],w=(n[z].get(T)??0)+1;n[z].set(T,w);
       maxTag=Math.max(maxTag,w);
       assert(w<=18,[p,k,t,z,T,i,rr[i]].join(','));
     }
   }
 }
 let good=0,maxGood=0;
 for(let i=0;i<eligible.length;i+=Math.max(1,eligible.length/29|0))
   for(let j=i+1;j<eligible.length;j+=Math.max(1,eligible.length/27|0)){
     const a=eligible[i],b=eligible[j];
     if(tags.some(K=>K[a]===K[b]))continue;
     const v=[...adjacency[a]].filter(z=>adjacency[b].has(z)).length;
     assert(v<=36);
     maxGood=Math.max(maxGood,v);good++;
   }
 assert(eligible.length>0,JSON.stringify({p,k,t,good,maxTag,pole,deckAtoms}));
 const pointsInAtoms=matched.values();
 for(const _ of pointsInAtoms)differentAtoms++;
 // Some small residue panels can have no room for an anti-clean matched deck component.
 panels.push({p,k,t,vertices:eligible.length,algebra,maxTag,good,maxGood,pole,deckAtoms,matchedClasses:differentAtoms});
}
console.log('true native binary-bin algebra over residue fields',panels);
assert(panels.reduce((s,v)=>s+v.good,0)>300&&panels.some(v=>v.deckAtoms>0)&&panels.every(v=>v.pole>0));

// Separately find literal integer vertices of the same exact nonzero c,
// with one old prime matching both true binary scores.  Use coprime
// p-cleansing on each actual displayed small roster, not fictitious lifts.
let integerCases=[];
for(const [p,k,N] of [[29,0,60],[29,-7,60],[41,1,70]]){
 const f=x=>cube(x)+k*x;
 const B=Array.from({length:p},()=>[]);
 for(let x=1;x<=N;++x)for(let y=x+1;y<=N;++y){
   const t=M(f(x)+f(y),p);
   if(!isGood(t,k,p)||M(f(x)-f(y),p)===0)continue;
   B[t].push({x,y,s:f(x)+f(y)});
 }
 const cull=(U)=>{
   const rr=U.map(z=>M(f(z),p));return new Set(rr).size===U.length&&new Set(U.map(z=>M(z,p))).size===U.length;
 };
 let found=new Map();
 for(let t=1;t<p&&found.size<2;++t){
   const bin=new Map();
   for(const u of B[t])for(const l of B[t]){
     const c=u.s-l.s,P=[u.x,u.y,-l.x,-l.y];
     if(!c||!cull(P.map(Math.abs)))continue;
     const a=bin.get(c)??[];a.push(P);bin.set(c,a);
   }
   for(const [c,A] of bin)for(let i=0;i<A.length;++i)for(let j=i+1;j<A.length;++j){
     const P=A[i],Q=A[j],both=[...P,...Q].map(Math.abs);
     if(!cull(both))continue;
     const b=denominator(P,Q);
     if(b===null)continue;
     const pole=b%p===0;
     if(found.has(pole))continue;
     const dv=P.reduce((z,x,i)=>z+f(x)-f(Q[i]),0);
     assert.equal(dv,0);assert.equal(M(c,p),0);
     const lag=f(P[2])+f(P[3])-f(Q[2])-f(Q[3]);
     if(!lag)continue;
     assert.equal(M(lag,p),0);
     if(pole)assert.equal(polar(P,Q,p),0);
     found.set(pole,{p,k,c,t,lag,denominator:b,P,Q,pole});
   }
 }
 assert.equal(found.size,2);
 integerCases.push(...found.values());
}
console.log('literal integral old prime bin edges, native c and lag',integerCases);
