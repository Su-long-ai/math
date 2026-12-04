// Run: node experiments/check_b09_fixed_score_relative_at_infinity.mjs
import assert from "node:assert/strict";

const z0=[0n,0n], one=[1n,0n], om=[0n,1n], om2=[-1n,-1n],
 mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],add=([a,b],[c,d])=>[a+c,b+d],
 eq=([a,b],[c,d])=>a===c&&b===d, neg=([a,b])=>[-a,-b], C=x=>[x,0n];
const P=(pow,coef)=>new Map([[pow,coef]]), cod=(p,k)=>p.get(k)||z0;
const A=(p,q)=>{
 const r=new Map(p);
 for(const [i,c] of q)r.set(i,add(cod(r,i),c));
 return r;
};
const M=(p,q)=>{
 const r=new Map;
 for(const [i,c] of p)for(const [j,d] of q)r.set(i+j,add(cod(r,i+j),mul(c,d)));
 return r;
};
const N=p=>new Map([...p].map(([i,c])=>[i,neg(c)]));
const S=(p,q)=>A(p,N(q)), sc=(p,c)=>M(p,P(0,c)),
 sq=p=>M(p,p), cube=p=>M(p,sq(p)), sum=(...ps)=>ps.reduce(A,new Map());
const u=P(1,one);
let checks=0;
for(const k of [-3n,0n,6n])for(const D of [-12n,3n,15n])
for(let x=2n;x<=10n;x++)for(const y of [x+3n,x-1n])
for(const rho of [om,om2]){
 const rev=rho; // rho^{-2}=rho since rho^3=1
 const aa=mul(C(k/3n),mul(add(one,neg(rho)),rev)),
       bb=mul(C(-D/3n),rev);
 const w=sum(P(1,rho),P(-1,aa),P(-2,bb));
 const f=p=>A(cube(p),sc(p,C(k)));
 for(const e of [3,2,1])assert(eq(cod(S(f(u),f(w)),e),z0));
 assert(eq(cod(S(f(u),f(w)),0),C(D)));
 const q=(p,r)=>sum(sq(p),M(p,r),sq(r),P(0,C(k)));
 const ps=P(0,C(x)),pt=P(0,C(y)),j=x-y,q0=x*x+x*y+y*y+k;
 const NN=M(S(sc(q(u,w),C(j)),sc(S(u,w),C(q0))),S(f(u),f(ps)));
 const DD=S(M(S(u,ps),q(w,pt)),M(S(w,pt),q(u,ps)));
 assert(eq(cod(NN,4),mul(C(-q0),add(one,neg(rho)))));
 assert(eq(cod(NN,3),z0));
 assert(eq(cod(DD,3),add(mul(rho,rho),neg(rho))));
 assert(eq(cod(DD,2),add(C(x),mul(add(rho,one),C(y)))));
 checks++;
}
console.log("fixed-score primitive-branch literal coefficient checks:",checks);