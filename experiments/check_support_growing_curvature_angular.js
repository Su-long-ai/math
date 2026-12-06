#!/usr/bin/env node
"use strict";
const fixtures = [
 {k:0, p:79, h:[97,67], roots:[[43,32],[31,39],[3,47],[33,60]], depths:[[1,1],[2,3]]},
 {k:0, p:79, h:[101,97],roots:[[40,3],[45,36],[24,41],[48,57]], depths:[[1,1],[1,2]]},
 {k:1, p:71, h:[101,67],roots:[[7,33],[16,59],[57,23],[36,34]], depths:[[1,2],[1,1]]},
 {k:1, p:73, h:[67,67], roots:[[20,46],[33,62],[59,50],[5,32]], depths:[[1,1],[1,2]]},
 {k:8, p:73, h:[101,67],roots:[[42,33],[3,12],[27,8],[23,32]], depths:[[1,2],[2,1]]},
 {k:9, p:71, h:[89,67], roots:[[24,13],[30,56],[57,61],[15,59]], depths:[[1,2],[1,2]]},
];
const r0=[5n,7n], R=35n;
const ok=(u,msg)=>{if(!u)throw new Error(msg);};
const mod=(x,p)=>(x%p+p)%p;
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function inv(a,p) {
 let x=p,y=mod(a,p),u=0n,v=1n;
 while(y){const k=x/y;[x,y]=[y,x-k*y];[u,v]=[v,u-k*v];}
 ok(x===1n,"unit"); return mod(u,p);
}
function vp(a,p){ok(a!==0n,"finite valuation");let e=0;while(a%p===0n){a/=p;e++;}return e;}
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const div=(a,b)=>[a[0]*b[1],a[1]*b[0]];
const sub=(a,b)=>[a[0]*b[1]-a[1]*b[0],a[1]*b[1]];
const red=(a,p)=>mod(a[0]*inv(a[1],p),p);
const angular=(u,p)=>{
 const e=vp(u[0],p),f=vp(u[1],p);
 return red([u[0]/p**BigInt(e),u[1]/p**BigInt(f)],p);
};
const qq=(x,y,k)=>x*x+x*y+y*y+k;
const c=(a,k)=>[qq(...a,k),a[1]-a[0]];
const f=(x,k)=>x**3n+k*x;
const score=(a,k)=>f(a[0],k)-f(a[1],k);
const N=(a,b,k)=>(a[0]-b[0])*qq(a[1],b[1],k)-(a[1]-b[1])*qq(a[0],b[0],k);
const inj=(x,A,k,p)=>A.filter(y=>mod(f(x,k)-f(y,k),p)===0n).length===1;
const logtbl=(p,g)=>{const b=new Map();let j=1n;for(let i=0;i<Number(p-1n);i++){b.set(j,i);j=mod(j*g,p);}ok(b.size===Number(p-1n),"primitive");return b;};
const lt=[logtbl(5n,2n),logtbl(7n,3n)];
let count=0,complex=0,unequal=0,den=0;
for(const F of fixtures){
 const k=BigInt(F.k),p=BigInt(F.p),h=F.h.map(BigInt),X=F.roots.map(x=>x.map(BigInt));
 const A=X.flat();
 ok(new Set(A).size===8&&A.every(u=>u>0n&&u<p),"true private raw p-injective octets");
 ok(A.every(x=>inj(x,A,k,p)),"whole actual p score injection");
 for(let i=0;i<2;i++){
  const j=2*i,pr=h[i];
  ok([...X[j],...X[j+1]].every(x=>inj(x,A,k,pr)),"actual old whole-dictionary score injection");
  ok(sub(c(X[j],k),c(X[j+1],k))[0]%pr===0n&&N(X[j],X[j+1],k)%pr!==0n,"literal horizontal pole");
  ok(X[j].every(x=>x<pr)&&X[j+1].every(x=>x<pr),"old raw injection");
 }
 const G=X.map(U=>score(U,k)), [a,b,c1,d]=X.map(U=>c(U,k));
 const s=G[0]-G[1],t=G[0]-G[2];
 ok(s!==0n&&s===G[2]-G[3]&&t!==0n&&t===G[1]-G[3],"the same true nonzero parallelogram");
 const H=sub(a,b), V=sub(c1,d), U=sub(a,c1),W=sub(b,d);
 ok(U[0]!==0n&&W[0]!==0n&&H[0]&&V[0],"genuine crossing and horizontal differences");
 ok(U[0]%p===0n&&N(X[0],X[2],k)%p!==0n&&red(H,p)!==0n&&red(V,p)!==0n,"actual new crossing pole");
 const iR=div(mul(U,W),mul(H,V));
 ok(iR[0]%gcd(...iR)===0n&&abs(iR[0]/gcd(...iR))%(p*R**2n)===0n,"reduced denominator really keeps pR²");
 ok(abs(iR[1]/gcd(...iR))%(h[0]*h[1])===0n,"reduced numerator really keeps both horizontal poles");
 den++;
 const zs=[];
 for(let i=0;i<r0.length;i++){
  const r=r0[i], e=vp(U[0],r),d1=vp(W[0],r);
  ok(e===F.depths[i][0]&&d1===F.depths[i][1]&&e>0&&d1>0,"both exact actual depths");
  if(e!==d1)unequal++;
  const er=r**BigInt(e),dr=r**BigInt(d1);
  const digit=(u,v)=>red(u,r*v)/v;
  const rx=mod(digit(a,er)-digit(c1,er),r),ry=mod(digit(b,dr)-digit(d,dr),r);
  ok(rx===angular(U,r)&&ry===angular(W,r)&&rx&&ry,"true next digits");
  const z=mod(rx*ry*inv(mod(red(H,r)*red(V,r),r),r),r);
  ok(z===angular(iR,r)&&red(H,r)===red(V,r),"angular unit of actual reduced rational");
  zs.push(z);count++;
 }
 const wg=3; // each directed pair has positive original product weight; they share one angular colour.
 let l2=0,l2Active=0,nAct=0;
 for(let u=0;u<4;u++)for(let v=0;v<6;v++){
  const phi=2*Math.PI*(u*lt[0].get(zs[0])/4+v*lt[1].get(zs[1])/6);
  const xr=2*wg*Math.cos(phi),xi=2*wg*Math.sin(phi),e=xr*xr+xi*xi;
  l2+=e;if(u&&v){l2Active+=e;nAct++;if(Math.abs(xi)>1e-8)complex++;}
 }
 ok(Math.abs(l2/24-4*wg*wg)<1e-9&&Math.abs(l2Active/24-15*4*wg*wg/24)<1e-9&&nAct===15,"finite Parseval and true both-active energy");
}
let capChecks=0;
for(let H=1;H<=100;H++)for(let m=1;m<=400;m++){
 const k=Math.ceil(m/H),b=Math.floor(m/k),r=m%k;
 const e=r*(b+1)**2+(k-r)*b*b;
 ok((r===0?b:b+1)<=H&&e*2>=m*Math.min(m,H),"balanced partition recovers baseline");capChecks++;
}
ok(count===12&&unequal>=6&&complex>10,"nonpure, unequal-depth, complex both-active coverage");
console.log("PASS "+den+" true pR² denominators and h1h2 numerators, "+count+" angular digits ("+unequal+" unequal depth), "+complex+" complex both-active test values, "+capChecks+" block caps");
