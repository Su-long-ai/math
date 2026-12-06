#!/usr/bin/env node
"use strict";
const ok=(u,m)=>{if(!u)throw Error(m);};
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>y?gcd(y,x%y):abs(x);
function Q(x,y=1n){x=BigInt(x);y=BigInt(y);ok(y!==0n,"unit denominator");if(y<0n){x=-x;y=-y;}const h=gcd(x,y);return [x/h,y/h];}
const a=(x,y)=>Q(x[0]*y[1]+x[1]*y[0],x[1]*y[1]), m=(x,y)=>Q(x[0]*y[0],x[1]*y[1]);
const n=x=>[-x[0],x[1]], s=(x,y)=>a(x,n(y)), q=(x,y)=>m(x,Q(y[1],y[0]));
const sq=x=>m(x,x), sc=(k,x)=>m(Q(k),x), eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
function had(B,K){
 const [x,y,z,t]=B.map(BigInt);
 const l=x+y+z+t,u=x+y-z-t,v=x-y+z-t,w=x-y-z+t;
 const f=x=>x**3n+K*x, S=f(x)+f(y)+f(z)+f(t);
 if(!S||!l||!u||!v||!w||u*u===v*v)return;
 const [α,β]=[u,v].map(j=>Q(l*j*j+3n*u*v*w,4n*S));
 const C=s(α,β), c1=a(s(Q(4),sc(3,α)),β), c2=a(s(Q(-4),α),sc(3,β));
 if(!α[0]||!β[0])return;
 return {x,l,u,v,w,S,K,α,β,C,c1,c2};
}
const first=[1,5,-2,-7], opp=[10,23,-14,-22];
ok(new Set([...first,...opp].map(Math.abs)).size===8,"all eight physical roots private");
const ht=had(first,2n), ot=had(opp,2n);
ok(ht.S===-231n&&ot.S===ht.S&&ht.l===-3n&&ot.l===ht.l,"exact physical same score and ordinary defect");
ok(eq(ht.α,Q(90,77))&&eq(ht.β,Q(34,77)),"actual CM label values");

let reasons=0, deg=0, ruling=0, tags=0;
for(const κ of [0n,1n,2n,-4n,8n])for(let x=1;x<=15;x++)for(let y=x+1;y<=16;y++)for(let z=1;z<=8;z++)for(let t=z+1;t<=12;t++){
 if(new Set([x,y,z,t]).size<4)continue;
 const h=had([x,y,-z,-t],κ);if(!h)continue;
 const {α,β,l,u,v,w,C,c1,c2}=h;
 const r=Q(u,v),r2=sq(r),W=s(m(β,r2),α),R=a(sq(W),sc(3,m(sq(C),r2))),E=a(m(c1,r2),c2);
 const CC=m(C,r),θ=q(W,sc(3,CC));
 ok(eq(Q(w),m(θ,Q(l))),"true projective ruled cubic");
 const A=a(W,sc(3,CC)),B=sc(3,m(CC,a(r,Q(1)))),X=sc(12*x,CC);
 ok(eq(a(sc(l,A),sc(v,B)),X),"one actual physical anchor");
 const K=sc(3,m(m(r2,C),E)),F=sc(-48n*κ,m(r2,sq(C)));
 ok(eq(s(sc(l*l,R),sc(v*v,K)),F),"true nonpure norm");
 const D=s(m(E,a(sc(3*x*x,R),sc(κ,sq(A)))),sc(3n*κ,m(m(C,R),sq(a(r,Q(1))))));
 const T=s(m(R,sq(B)),m(K,sq(A)));
 const lhs=s(sc(v,T),m(m(R,X),B)),rhs=m(sc(12,m(C,m(r2,A))),Q(1));
 ok(eq(sq(lhs),m(sq(rhs),m(C,D))),"actual scaled sextic discriminant");
 if(!A[0])deg++;
 // A genuine opposite raw anchor b2; verify the resulting independent l,v formulas.
 if(s(W,sc(3,C))[0]){
  const U=Q(2*(x+y)),V=Q(2*(x-y)), den=s(W,sc(3,C));
  const vv=q(s(m(U,W),sc(3,m(V,CC))),m(r,den));
  const ll=q(sc(3,m(C,s(m(V,r),U))),den);
  ok(eq(vv,Q(v))&&eq(ll,Q(l)),"actual b1,b2 two-anchor reading");ruling++;
 }

 const Er=sc(v*v,E),Lr=sc(l*l,R);
 const ck=m(C,Q(4n*h.S,l));
 const P1=a(a(sc(2,r2),sc(-3,r)),Q(5)),q0=sc(v*v,P1);
 const P2=a(a(sc(3,sq(θ)),sc(-2,θ)),Q(2)),q1=sc(l*l,P2);
 const Φ=sc(9,m(m(sq(C),r2),P2));
 const test=(L,Z,msg)=>{ok(eq(sq(L),Z),msg);tags++;};
 test(sc(3n*v,m(m(C,r),E)),sc(3,m(m(C,E),a(Lr,sc(48n*κ,m(sq(C),r2))))),"true l anchor");
 test(q(sc(l,R),r),sc(3,m(m(C,R),s(Er,sc(16n*κ,C)))),"true v anchor");
 test(sc(l,R),sc(3,m(m(C,R),s(sc(u*u,E),sc(16n*κ,m(C,r2))))),"true u anchor");
 test(sc(v,m(W,E)),m(m(E,C),a(sc(3n*w*w,R),sc(16n*κ,sq(W)))),"true w anchor");
 test(q(sc(l,m(R,s(r2,Q(1)))),r),sc(3,m(m(m(sq(C),R),s(r2,Q(1))),s(m(Q(4n*h.S,l),E),sc(16n*κ,s(r2,Q(1)))))),"true early K=4s/l anchor");
 test(q(sc(l,m(R,P1)),r),sc(3,m(m(m(C,R),P1),s(m(q0,E),sc(16n*κ,m(C,P1))))),"true block u,v");
 test(sc(v,m(E,Φ)),m(m(m(C,E),Φ),a(sc(3,m(q1,R)),sc(16n*κ,Φ))),"true block l,w");
 ok(eq(Er, m(C,Q(l*l+3n*w*w+16n*κ))),"persistent norm case");tags++;

 reasons++;
}
ok(reasons>23000&&tags===8*reasons,"scale receipt coverage");
console.log("PASS "+reasons+" rows, "+tags+" scale identities across 5 fixed cubics");
