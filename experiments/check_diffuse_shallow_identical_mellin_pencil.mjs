// Genuine old Q/new p Cartesian product, source conditional expectations, and one raw hash.
"use strict";
const Q=17,p=43,f=x=>x*x*x-111n*x;
const mod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const inv=(x,p)=>{for(let i=1;i<p;i++)if((x*i)%p===1)return i;return 0;};
const pow=(x,n,p)=>{let s=1;while(n){if(n&1)s=s*x%p;x=x*x%p;n>>=1;}return s;};
function row(t){
 const T=BigInt(t),R=[140n*T*T+118n*T+17n,140n*T*T+108n*T+17n,
                      70n*T*T+59n*T+10n,70n*T*T+19n*T-10n];
 const [x,y,X,Y]=R,G=f(x)-f(y),C=G-f(X)+f(Y),j=x-y,r=X-Y;
 return {t,R,G,C,j,r,old:R.map(z=>mod(z,Q)).join("."), w:1+t%5/8};
}
const RR=Array.from({length:950},(_,i)=>row(i+1)),bins=new Map();
for(const a of RR){
 let k=[a.C,mod(a.G,p*Q)].join(":");
 if(!bins.has(k))bins.set(k,[]);bins.get(k).push(a);
}
function laws(E,F){
 const [x,y,X,Y]=E.R,[u,v,U,V]=F.R;
 const g=x-u,h=y-v,c=X-U,d=Y-V,D=(g-c)*(h-d);
 const I=E.C*(E.j-E.r)*F.j*F.r*(F.j-F.r)*(E.j*F.j-E.r*F.r);
 const N=(f(x)-f(X)-f(u)+f(U))*(g*h-c*d);
 return {D,I,N};
}
const slope=(a,b)=>{let x=mod(a,p),y=mod(b,p);return y?x*inv(y,p)%p:(x?"infty":"invalid");};
function labels(E,source){
 const [x,y,X,Y]=E.R;
 return [E.G.toString(),source?slope(E.j,E.r):slope(E.r,E.j),
         mod(x-X,p),mod(y-Y,p)];
}
function unary(E){
 const K=E.j*E.r*(E.j-E.r);
 return E.C===220n&&mod(K,p)!==0&&mod(E.C,p)!==0;
}

let selected=null,anchor=null;
for(const B of bins.values()){
 const good=B.filter(a=>mod(a.j*a.r*(a.j-a.r),p));
 for(let i=0;i<good.length&&!selected;i++)for(let j=i+1;j<good.length&&!selected;j++){
  const E=[good[i],good[j]], red=new Set(E.flatMap(r=>r.R.map(String)));
  if(red.size!==8)continue;
  const F=good.filter(F=>!F.R.some(x=>red.has(String(x)))&&E.every(E=>
     E.G!==F.G&&mod((E.j*F.j-E.r*F.r)*(F.j-F.r)*F.j*F.r,p)));
  if(F.length>=4){selected=E.flatMap(E=>F.slice(0,4).map(F=>({E,F})));anchor=[E,F.slice(0,4)];}
 }
 if(selected)break;
}
if(!selected)throw Error("no true matched rectangle");
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
function rat(a,b){if(b<0n){a=-a;b=-b}const g=gcd(a,b);return (a/g)+"/"+(b/g);}
const coeff=selected.map(({E,F})=>{
 const d=E.j-E.r,e=F.j-F.r,z=E.C*d*F.j*F.r*e;
 return {A:z*(E.j*F.j-E.r*F.r), C:z*d*e,D:z*E.j*F.j,label:
   [rat(E.j,d),rat(F.j,e)].sort().join(";")};
});
const H=coeff.flatMap(z=>[z.A,z.C,z.D]).map(z=>z<0n?-z:z).reduce((a,b)=>a>b?a:b,1n);
let B=BigInt(Q*p);while(B<100n*H**3n)B*=BigInt(p);
let probes=0,aliases=0,nonGauge=0;
for(const h of [2,3]){
 const pow=B**BigInt(h+1);
 const k=coeff.map(x=>x.A+B*x.C+pow*x.D);
 for(let i=0;i<coeff.length;i++){
  if(mod(k[i]-coeff[i].A,p*Q))throw Error("changed the old shallow I");
  if((k[i]-coeff[i].A)%B!==0n)throw Error("old integer not recovered by signed digit");
 }
 if(k[0]*k[5]*coeff[1].A*coeff[4].A!==k[1]*k[4]*coeff[0].A*coeff[5].A)nonGauge++;
 const m=new Map();
 function scan(t,left,product,labels){
   if(left===0){
    probes++;const D=labels.slice().sort().join("|");
    if(m.has(product)){if(m.get(product)!==D)throw Error("exact high Mellin label alias");aliases++;}
    m.set(product,D);return;
   }
   for(let j=t;j<k.length;j++)scan(j,left-1,product*k[j],[...labels,coeff[j].label]);
 }
 scan(0,h,1n,[]);
}
if(!nonGauge||probes<50||new Set(anchor[0].concat(anchor[1]).map(r=>mod(r.G,p*Q))).size!==1)
 throw Error("missing nonseparable true fixture");
console.log(JSON.stringify({p,Q,actualPassedRows:anchor[0].concat(anchor[1]).map(z=>z.t),
 actualEdges:selected.length,checkedProducts:probes,repeatedExactEncodedProducts:aliases,
 depthsWithExactNonGaugeRectangle:nonGauge,lowCongruence:"true I mod Qp"}));
