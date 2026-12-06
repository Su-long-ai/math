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

let reasons=0, deg=0, ruling=0;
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
 reasons++;
}
const padd=(x,y)=>Array.from({length:Math.max(x.length,y.length)},(_,i)=>a(x[i]||Q(0),y[i]||Q(0)));
const pmul=(x,y)=>{const f=Array(x.length+y.length-1).fill(Q(0));for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++)f[i+j]=a(f[i+j],m(x[i],y[j]));return f;};
const psc=(x,c)=>x.map(v=>m(v,c));
const {α,β,C,c1,c2}=ht;
const W=[n(α),Q(0),β],A=padd(W,[Q(0),sc(3,C)]), R=padd(pmul(W,W),[Q(0),Q(0),sc(3,sq(C))]), E=[c2,Q(0),c1];
const D=padd(pmul(E,padd(psc(R,Q(3)),psc(pmul(A,A),Q(2)))),psc(pmul(R,[Q(1),Q(2),Q(1)]),sc(-6,C)));
const clear=D.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n);
const raw=D.map(z=>z[0]*(clear/z[1])), h=raw.reduce(gcd,0n);
const aa=raw.map(x=>Number(x/h));ok(aa+""===[-459675,389340,-528615,-416472,21535,27132,867]+"","actual S6 arithmetic sextic");

for(const [p,expected] of [[19,[1,1,1,0,0,0]],[43,[1,0,0,0,1,0]],[59,[0,0,0,0,0,1]]]){
 const md=x=>((x%p)+p)%p, trim=f=>{while(f.length&&f.at(-1)===0)f.pop();return f;};
 const inv=x=>{for(let i=1;i<p;i++)if(md(i*x)===1)return i;throw Error("no inverse");};
 const rem=(a,b)=>{const r=a.slice();while(r.length>=b.length){const k=r.length-b.length,v=md(r.at(-1)*inv(b.at(-1)));for(let i=0;i<b.length;i++)r[k+i]=md(r[k+i]-v*b[i]);trim(r);}return r;};
 const gg=(a,b)=>{while(b.length){const z=rem(a,b);a=b;b=z;}return a;};
 const mm=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=md(c[i+j]+a[i]*b[j]);return trim(c);};
 const f=trim(aa.map(md)),df=trim(f.slice(1).map((x,i)=>md(x*(i+1))));
 ok(f.length===7&&gg(f,df).length===1,"good squarefree Frobenius prime");
 const modpow=(x,k)=>{let z=[1];for(let b=x;k;k>>=1){if(k&1)z=rem(mm(z,b),f);b=rem(mm(b,b),f);}return z;};
 let g=[0,1], factors=[];
 for(let j=1;j<=6;j++){
  g=modpow(g,p);const z=g.slice();z[1]=md((z[1]||0)-1);
  const sum=factors.reduce((acc,c,i)=>j%(i+1)===0?acc+(i+1)*c:acc,0);
  factors.push((gg(f,trim(z)).length-1-sum)/j);
 }
 ok(factors+""===expected+"","Frobenius partition "+p);
}
ok(reasons>2000&&ruling>1800,"regression coverage");
console.log("PASS "+reasons+" real signed rows, "+ruling+" exact two-anchor reads, "+deg+" A=0 identities, all-private fixed-s fixed-l kernel, S6 Frobenius types 19:(1,2,3), 43:(1,5), 59:(6)");
