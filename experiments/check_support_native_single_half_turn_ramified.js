"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
const f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y;
const rot=([x,y,u,v])=>[v,u,y,x],S=([x,y,u,v])=>f(y)+f(u),P=([x,y,u,v])=>(x-y)*(u-v);
const t=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const N=([x,y,u,v])=>(x-y)*Q(u,v)-(u-v)*Q(x,y);
const D=([x,y,u,v])=>(u-x)*Q(v,y)-(v-y)*Q(u,x);
const hd=([x,y,u,v])=>f(u)-f(x);
function inv(a,q){for(let x=1n;x<q;x++)if(mod(a*x,q)===1n)return x;throw Error("not a unit");}
function pow(x,n,m){let r=1n;x=mod(x,m);for(;n;n>>=1n){if(n&1n)r=r*x%m;x=x*x%m;}return r;}
const q=11n,q2=q*q,half=(q+1n)/2n;
const xi=w=>(pow(w,q-1n,q2)-1n)/q;
assert(xi(1n+q)===q-1n,"actual primitive ramified order-q Mellin");
function phi(X){if([N(X),D(X),hd(X)].some(x=>x%q===0n))return null;return mod(hd(X)*N(X)*inv(D(X),q2),q2);}
function kernel(E,F){
 const W=rot(F),j=E[0]-E[1],k=E[2]-E[3],r=W[0]-W[1],s=W[2]-W[3];
 const X=[E[0],E[1],W[0],W[1]],Y=[E[2],E[3],W[2],W[3]];
 const a=phi(E),b=phi(W),c=phi(X),d=phi(Y);
 if([a,b,c,d].some(x=>x===null)||(j-r)%q===0n||(k-s)%q===0n)return null;
 const V=mod(c*d*inv(a*b,q2),q2),H=mod((f(E[0])-f(E[1])-f(W[0])+f(W[1]))*(P(E)-P(F))*inv((j-r)*(k-s),q2),q2);
 return {V,H};
}
function coefs(E){
 const [x,y,u,v]=E,dP=f(v)-f(x),dM=f(u)-f(y),g=f(x)-f(y);
 const eta=mod(inv(dP,q)-inv(dM,q),q),c=mod(2n*g*inv((x-y+u-v)**2n,q),q);
 return {eta,c,Vself:kernel(E,E).V};
}
const E=[1n,123n,61n,108n],F0=[12n,2n,94n,9n],F1=[3928n,1899n,4321n,2997n],rows=[E,F0,F1],weights=[2,3,5];
const U=11n*239n,V=13n*157n;
assert(new Set(rows.flat()).size===12,"actual independent private rows");
for(const X of rows){
 assert(t(X)===-828135n&&t(rot(X))===t(X)&&t(X)%U===0n,"real old exact level after half-turn");
 assert((S(X)-S(E))%V===0n,"real alternative score co-bin");
}
const co=rows.map(coefs),edges=[];let diag=0,unadjustedJets=[];
for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){
 if(i===j)continue;const A=rows[i],B=rows[j],a=co[i],b=co[j],Z=kernel(A,B);
 if(!Z)continue;
 assert(S(A)!==S(B),"actual nonzero transverse level");
 const ds=A.map((x,k)=>Number(mod(x-B[k],q)));
 const mel=mod(xi(Z.V)-half*(xi(a.Vself)+xi(b.Vself)),q);
 const base=mod(Z.H+q*mel,q2);
 const corrected=mod(base+half*(b.eta*S(B)-a.eta*S(A))+b.c*P(B)-a.c*P(A),q2);
 if(ds.every(x=>x===0)){
  const WE=f(A[2])-f(A[0]),WF=f(B[2])-f(B[0]);
  const irN=(WE+t(A))*WF,irD=(WF+t(A))*WE;
  assert(irN!==irD&&mod(irN*inv(irD,q2),q2)===1n,"internal head ratio not exact but native second-order");
  assert(mod(Z.V*Z.V*inv(a.Vself*b.Vself,q2),q2)===mod(1n+(S(B)-S(A))*a.eta,q2),"literal single-word multiplicative first jet");
  assert(Z.H===mod(a.c*(P(A)-P(B)),q2),"literal old H first jet");
  assert(corrected===0n,"opposite genuine scalar gauges cancel ramified characters");
  diag+=weights[i]*weights[j];unadjustedJets.push([Number(Z.H),Number(mel)]);
 }
 edges.push([ds,Number(corrected),weights[i]*weights[j]]);
}
assert(diag===12&&unadjustedJets.some(([h,l])=>h&&l),"actual both ramified native jets nonzero before correction");
let pred=0,observed=0,sectors=0,max=-Infinity;
for(const [ds,h,w] of edges)
 pred+=w*Math.cos(2*Math.PI*h/121)*ds.reduce((a,x)=>a*(x===0?1:-1/10),1);
for(let A=1;A<11;A++)for(let B=1;B<11;B++)for(let C=1;C<11;C++)for(let D=1;D<11;D++){
 let s=0;
 for(const [ds,h,w] of edges){const qshift=A*ds[0]+B*ds[1]+C*ds[2]+D*ds[3];s+=w*Math.cos(2*Math.PI*(h+11*qshift)/121);}
 observed+=s;max=Math.max(max,s);sectors++;
}
assert(Math.abs(observed/sectors-pred)<1e-9&&pred>0&&max>=pred-1e-9,"same real primitive raw averaging");
console.log("Two exact native half-turn jets and a ramified full single word:",
 JSON.stringify({unadjustedJets,diag,pred,sectors,edges:edges.length,max}));
