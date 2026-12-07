#!/usr/bin/env node
// Exact alternate H' code: arithmetic factors, actual orientation invariance, Hensel count.
"use strict";
const abs=x=>x<0n?-x:x, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}, ck=(t,s)=>{if(!t)throw Error(s)};
const nz=x=>x!==0n;
const f=(x,k)=>x*x*x+k*x;
const base=m=>[m,9n*m,10n*m+36n,12n*m+25n];
const pure=m=>[484n*m+4389228n,243n*m-6356119n,1600n*m,1587n*m-557271n];
const flip=([u,v,U,V])=>[v,u,V,U], swap=([u,v,U,V])=>[U,V,u,v], reflect=([u,v,U,V])=>[-v,-u,-V,-U];
const alt=(E,F,k)=>{
 const [x,y,X,Y]=E,[u,v,U,V]=F,j=x-u,k0=y-v,r=X-U,s=Y-V,D1=j-r,D2=k0-s,Cp=f(x,k)-f(X,k)-f(u,k)+f(U,k);
 const lag=R=>f(R[0],k)-f(R[1],k)-f(R[2],k)+f(R[3],k);
 ck(lag(E)===lag(F),"same exact old crossing");
 if(![Cp,D1,D2,j*k0-r*s].every(nz))return null;
 let P=Cp*(j*k0-r*s),Q=D1*D2;const G=gcd(P,Q);P/=G;Q/=G;if(Q<0n){Q=-Q;P=-P}
 ck(P*D1*D2===Q*Cp*(j*D2+k0*D1-D1*D2),"raw clearing");
 ck(P*D1*D2%Cp===0n,"exact output divides numerator");
 const Z0=u-(x-X),A0=f(Z0,k)-f(u,k)+f(x,k)-f(X,k);
 ck(D1===U-Z0&&A0===3n*(x-X)*(x-u)*(X+u),"finite early constant");
 const g=gcd(Cp,D1);ck(A0%g===0n,"divide early constant");
 const derivative=3n*U*U+k;
 let Pg=abs(P);
 const K=abs(A0*derivative);
 if(K)while(gcd(Pg,K)>1n)Pg/=gcd(Pg,K);else Pg=1n;
 const Pb=abs(P)/Pg,g0=gcd(Cp,Pg),gb=gcd(Cp,Pb),l=g0*g;
 ck(gcd(g0,g)===1n&&gcd(g0,derivative)===1n,"screened conductor");
 ck((g0*gb*g*D2)%Cp===0n&&D1%g===0n,"true gcd factor and progression");
 ck((f(U,k)-f(u,k)+f(x,k)-f(X,k))%g0===0n,"same exact cubic coset");
 return [P,Q,Pg,Pb];
};
let actual=0, good=0, pureCount=0;
for(const [fun,k,start] of [[base,-2730n,240n],[pure,0n,100004n]])
for(let i=0n;i<30n;i++)for(let j=0n;j<30n;j++){
 const E=fun(start+i),F0=fun(start+4000n+j);
 const F= j%2n===0n?F0:flip(swap(F0));
 const data=alt(E,F,k);if(!data)continue;
 for(const t of [flip,swap,R=>flip(swap(R))]){
  const other=alt(t(E),t(F),k);ck(other&&data[0]===other[0]&&data[1]===other[1],"four score-word preserving orientations");
 }
 actual++;
 if(data[2]>1n)good++;
 if(!k)pureCount++;
}
let hensel=0;
for(const p of [3,5,7,11])for(let e=1;e<5;e++){
 const mod=p**e;
 for(const k of [0,1,7])for(let b=0;b<13;b++){
  const buckets=Array(e+1).fill(0);
  for(let U=0;U<mod;U++)if((U**3+k*U+b)%mod===0){
    let z=3*U*U+k,t=0;while(t<e&&z%p===0){z/=p;t++;}
    buckets[t]++;
  }
  let N=0;for(let d=0;d<=e;d++){N+=buckets[d];ck(N<=3*p**(2*d),"quantitative Hensel order");hensel++;}
 }
}
ck(actual>1000&&good>20&&pureCount>20,"nonvacuous exact receiver");
console.log({actual,good,pureCount,hensel});
