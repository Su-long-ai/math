'use strict';
// node experiments/check_pooled_native_fixed_upper_completion.js
const assert=require('node:assert/strict');
const E=[29,20,44,41],C=126;
const data=[
 {p:29,q:11,F:[1,40,30,45],secondary:[1,8],w:1},
 {p:29,q:17,F:[45,47,19,27],secondary:[4,6],w:0.75},
 {p:43,q:5,F:[13,52,36,57],secondary:[1,1],w:0.5},
 {p:43,q:19,F:[54,57,17,32],secondary:[5,7],w:1},
];
const f=x=>x*x*x,mod=(a,p)=>(a%p+p)%p;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],
  mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],sc=(x,a)=>[x*a[0],x*a[1]],
  sq=a=>a[0]*a[0]+a[1]*a[1],e=r=>[Math.cos(2*Math.PI*r),Math.sin(2*Math.PI*r)];
const gcd=(a,b)=>b?gcd(b,a%b):a;
function pow(x,e,p){let v=1; for(x=mod(x,p);e;e>>=1,x=x*x%p)if(e&1)v=v*x%p;return v;}
function close(a,b){assert(Math.abs(a-b)<1e-8*(1+Math.abs(a)+Math.abs(b)),[a,b]);}
function read(E,F,p,i,l) {
 const [a,y,A,Y]=E,[b,v,B,V]=F,T=[[a,y,b,v],[a,b,y,v]],D=[[A,Y,B,V],[A,B,Y,V]];
 const nums=(u,w)=>{
  const [x,y,B,V]=T[u],[X,Y,Z,S]=D[w],j=x-y,r=X-Y,k=B-V,s=Z-S,C=f(x)-f(y)-f(X)+f(Y);
  return [mod(C,p)*mod(j*k-r*s,p)%p,mod(j-r,p)*mod(k-s,p)%p,mod(k,p)*mod(s,p)%p];
 };
 const [n,d,t]=nums(i,l),[nn,dd]=nums(1-i,1-l);
 if(!n||!d||!t||!nn||!dd)return null;
 return [nn*pow(dd,p-2,p)%p,n*d%p*t%p];
}
function make(p,records){
 const gen=Array.from({length:p-2},(_,i)=>i+2).find(g=>new Set(Array.from({length:p-1},(_,t)=>pow(g,t,p))).size===p-1);
 assert(gen);
 const log=new Map(Array.from({length:p-1},(_,t)=>[pow(gen,t,p),t]));
 const r=records.map(({q,F,w,secondary})=>{
   assert(new Set([...E,...F]).size===8);
   const G=f(E[0])-f(E[1]), t=G-f(F[0])+f(F[1]);
   assert(t&&t%p===0&&t%q===0&&q!==p);
   assert.equal(f(F[0])-f(F[1])-f(F[2])+f(F[3]),C);
   assert.deepEqual(read(E,F,q,1,0),secondary);
   const z=sc(pow(secondary[1],(q-1)/2,q)===1?w:-w,e(secondary[0]/q));
   const pair=read(E,F,p,0,0), law=[];
   assert(pair);
   for(let X=0;X<p;X++)for(let Y=0;Y<p;Y++)
     if(mod(f(X)-f(Y)-G+C,p)===0){
       const k=read(E,[F[0],F[1],X,Y],p,0,0);
       if(k)law.push(k);
     }
   assert(law.length>=p/2);assert(law.some(k=>k[0]===pair[0]&&k[1]===pair[1]));
   return {z,pair,law};
 });
 const sum=(A,b,complete)=>{
   let x=[0,0];
   if(A===0||b===0)return x;
   for(const {z,pair,law} of r){
     const L=complete?law:[pair];let y=[0,0];
     for(const [h,i] of L)y=add(y,e(A*h/p+b*log.get(i)/(p-1)));
     x=add(x,mul(z,sc(1/L.length,y)));
   }
   return x;
 };
 return {p,r,sum};
}
const P=[29,43],B=P.map(p=>p-1).reduce((a,b)=>a*b/gcd(a,b),1),A=P.reduce((a,b)=>a*b,1);
const ps=P.map(p=>make(p,data.filter(x=>x.p===p)));
let result={};
for(const truth of [false,true]){
 const stats=ps.map(({p,sum})=>Array.from({length:p-1},(_,b)=>{
   const xs=Array.from({length:p},(_,a)=>sum(a,b,truth)),mu=sc(1/p,xs.reduce(add,[0,0]));
   return {xs,mu,variance:xs.reduce((s,x)=>s+sq(sub(x,mu)),0)/p};
 }));
 let raw=0,centered=0;
 for(let b=0;b<B;b++){
   const sl=stats.map((arr,j)=>arr[b%(P[j]-1)]);
   centered+=sl.reduce((s,x)=>s+x.variance,0)+sq(sl.map(x=>x.mu).reduce(add,[0,0]));
   for(let a=0;a<A;a++) raw+=sq(sl.map((x,j)=>x.xs[a%P[j]]).reduce(add,[0,0]));
 }
 close(raw/(A*B),centered/B);
 result[truth?'fixedUpperCompleted':'physical']=raw/(A*B);
}
assert(result.fixedUpperCompleted<result.physical/4);
console.log(JSON.stringify({E,C,indices:A*B,conditionalSizes:ps.flatMap(x=>x.r.map(r=>r.law.length)),...result}));
