"use strict";
const assert=require("node:assert/strict");
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function rat(a,b=1n){assert.notEqual(b,0n);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),scale=(a,k)=>rat(a[0]*k,a[1]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],nz=a=>a[0]!==0n;
const raw=(x,y,u,v,k)=>{
 const f=w=>w**3n+k*w,t=f(x)-f(y)-f(u)+f(v);
 const a=x-y+u-v,b=x+y-u-v,B=x-y-u+v,S=x+y+u+v,X=a*a+b*b,P=a*b;
 const K=3n*S*S+X+3n*B*B+16n*k;
 return {x,y,u,v,k,t,a,b,B,S,X,P,K};
};
let checked=0, chart=0, exceptional=0, con=0;
for(const k of [0n,3n,37n])for(let x=1n;x<=20n;x++)for(let y=1n;y<=20n;y++)for(let u=1n;u<=20n;u++)for(let v=1n;v<=20n;v++){
 if(new Set([x,y,u,v]).size<4)continue;
 const {t,a,b,B,S,X,P,K}=raw(x,y,u,v,k);
 if(!t)continue;
 const C=16n*t-B*(3n*K-8n*B*B-32n*k);
 assert.equal(C,6n*S*(P-B*S)); assert.equal(P-B*S,4n*(y*u-x*v));
 const X1=(4n*x-S-B)**2n-2n*P;
 assert.equal(X,X1);
 assert.equal(16n*t,3n*(B-S)*K+3n*S*(3n*S*S+(4n*x-S-B)**2n+3n*B*B+16n*k)-B*(6n*S*S+8n*B*B+32n*k));
 const m=(S-B)/2n;
 assert.equal((t-(x**3n+k*x)-((B-x)**3n+k*(B-x)))%m,0n);
 const Tn=P*(2n*P+6n*S*B);
 const J=rat(16n*t*B+2n*(a*a-B*B)*(b*b-B*B),K);
 assert(eq(J,add(rat(B*B),rat(Tn,K))));
 checked++;
 if(!C)exceptional++;
 if(!P||!Tn||!B)continue;
 const Z=rat(K*P,2n*P+6n*S*B),c=add(rat(16n*t,B),rat(8n*B*B+32n*k));
 const L=sub(scale(Z,8n),rat(K)),c24=sub(c,scale(Z,24n));
 assert(eq(scale(L,6n*S*S),mul(sub(c,rat(3n*K)),sub(rat(K),scale(Z,2n)))));
 assert(eq(scale(sub(rat(K),scale(Z,2n)),P),scale(Z,6n*S*B)));
 if(nz(c24)){
  const A=Z[1]*c[1],pZ=A*Z[0]/Z[1],pc=A*c[0]/c[1],d=A*K-8n*pZ;
  assert.notEqual(d,0n);
  assert.equal(((pc-24n*pZ)*6n*pZ)%d,0n);
 } else {
  con++;
  if(nz(L))assert(eq(rat(S*P),scale(Z,3n*B)));
  else assert.equal(P,B*S);
 }
 chart++;
}
assert(checked>150000&&chart>100000&&exceptional>0&&con>0);
const E=raw(1n,9n,25n,26n,0n),F=raw(83n,85n,42n,49n,0n);
assert.equal(E.t,1223n);assert.equal(F.t,E.t);
const th=rat(E.K,16n),J=rat(16n*E.t*E.B+2n*(E.a*E.a-E.B*E.B)*(E.b*E.b-E.B*E.B),E.K);
const T=rat(F.P*(2n*F.P+6n*F.S*F.B),F.K),Z=rat(F.K*F.P,2n*F.P+6n*F.S*F.B);
const H=add(rat(F.B*F.B),Z),S=scale(mul(rat(F.K,32n),add(rat(F.X),add(T,Z))),1n);
const R=sub(S,mul(th,sub(add(J,H),rat(2n*E.B*F.B))));
assert(eq(th,rat(817n))&&eq(H,rat(-22481n))&&eq(R,rat(-177408035n,2n)));
const q=11;
for(let beta=0;beta<q;beta++)for(let a=0;a<q;a++)for(let b=0;b<q;b++){
 const sum=[0,0];for(let d=0;d<q;d++)for(let H=0;H<q;H++){
  const z=((2*(a-beta)*d+2*b*H)%q+q)%q;
  sum[0]+=Math.cos(2*Math.PI*z/q);sum[1]+=Math.sin(2*Math.PI*z/q);
 }
 const desired=a===beta&&b===0?q*q:0;
 assert(Math.abs(sum[0]-desired)<1e-7&&Math.abs(sum[1])<1e-7);
}
console.log({checked,chart,exceptional,con,operatorGram:"q^2 I",fixture:"t=1223"});
