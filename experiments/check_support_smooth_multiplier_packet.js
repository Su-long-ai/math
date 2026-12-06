"use strict";
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const mod=(x,p)=>(x%p+p)%p;
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
const prime=p=>{if(p<2n)return false;for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return true};
function arm(r,k,t){
 const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=9n*t**4n-3n*k**3n*t;
 const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;
 return {r,raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K,w:t%5n+1n};
}
const E=[],F=[];
for(let t=113n;t<152n;t++)E.push(arm(16n,1n,t));
for(let t=187n;t<221n;t++)F.push(arm(1n,2n,t));
for(const X of E)for(const Y of F){
 assert(X.s===4097n&&Y.s===X.s&&X.N!==Y.N,"real nonzero exact same score, distinct abscissae");
 assert(new Set([...X.raw,...Y.raw]).size===8&&[...X.raw,...Y.raw].every(x=>x>0n),"physical positive private octet");
}
const A=[...E,...F],P=[];
const R=8;
for(let p=23n;p<=349n;p++)if(prime(p)&&4097n%p&&Array.from({length:R},(_,j)=>j+1).every(j=>(2n**BigInt(j)-1n)%p))P.push(p);
assert(P.length>=30,"ordinary bank");
let crt=0;
for(let k=0;k+2<P.length;k+=3){
 const p=P[k],q=P[k+1],r=P[k+2],Q=p*q*r;
 const X=A.filter(e=>gcd(e.N,Q)===1n);
 const scaled=new Map();
 for(let i=0;i<=R;i++)for(const e of X){
  const u=mod(2n**BigInt(i)*e.N,Q);
  scaled.set(u,(scaled.get(u)??0n)+e.w);
 }
 let S=0n,W=0n,C=0n;
 for(const v of scaled.values())S+=v*v;
 for(const e of X)W+=e.w;
 for(const e of X)for(const f of X){
  for(let i=0;i<=R;i++)for(let j=0;j<=R;j++)
   if(mod(2n**BigInt(i)*e.N-2n**BigInt(j)*f.N,Q)===0n)C+=e.w*f.w;
 }
 assert(C===S,"actual physical weighted composite Fejer identity");
 assert(S*(p-1n)*(q-1n)*(r-1n)>=BigInt((R+1)**2)*W*W,"unit Cauchy");
 crt++;
}
const val=(n,p)=>{let k=0;assert(n!==0n,"valuation of nonzero");while(n%p===0n){n/=p;k++}return k};
let contacts=0,triples=0,sameEdges=0,excluded=0,classChecks=0;
const l=101;
for(const e of E)for(const f of F){
 // This varying actual five-root polynomial is set independently of slope.
 const c0=17n+e.r,c1=f.N,c2=f.s+e.r;
 const B=(z)=>c0+c1*z+c2*z*z;
 const C=c0*e.N**2n+c1*e.N*f.N+c2*f.N**2n;
 let rich=0;
 const encountered=new Set();
 for(let j=1;j<=R;j++){
  const a=2n**BigInt(j),d=f.N-a*e.N,other=f.N-e.N;
  assert(d!==0n&&other!==0n,"literal true two branches");
  let active=0;
  for(const p of P)if(e.N%p&&f.N%p&&d%p===0n){
   contacts++;
   assert(!encountered.has(p),"same raw octet distinct multiplier contacts use disjoint primes");
   encountered.add(p);
   assert(other%p!==0n,"other physical affine factor is a unit");
   const vd=val(d,p);
   assert(vd>0&&vd<l&&val(d*other,p)%l===vd,"true physical Kummer word sees selected prime");
   classChecks++;
   assert((B(a)%p===0n)===(C%p===0n),"five-root homogeneous evaluation on actual contact");
   if(B(a)%p===0n)excluded++;else active++;
  }
  if(active>=3){triples++;rich++}
 }
 if(rich>=2)sameEdges++;
}
assert(contacts>1000&&triples>8&&sameEdges>0&&excluded>0,"nontrivial exact original packet and exclusions");
let rationalChecks=0;
const H=7n,p=53n;
assert(p>H*H,"short slope injective field");
const by=new Map();
for(let i=1n;i<=H;i++)for(let j=1n;j<=H;j++){
 const m=gcd(i,j),r=i/m,s=j/m;
 let v=0n;while(mod(j*v-i,p)!==0n)v++;
 if(by.has(v))assert(by.get(v)===r+"/"+s,"only one reduced rational slope modulo actual prime");
 by.set(v,r+"/"+s);rationalChecks++;
}
let longChecks=0;
for(const L of [71n,93n,124n]){
 const p=23n,by=new Map();
 for(let i=1n;i<=L;i++)for(let j=1n;j<=L;j++)if(i%p&&j%p){
  let v=0n;while(mod(j*v-i,p)!==0n)v++;
  by.set(v,(by.get(v)??0n)+1n);
 }
 for(const c of by.values()){assert(c*p<=L*(L+p),"long transform-pair congestion");longChecks++}
}
console.log("long transform-pair congestion tests",longChecks);
console.log("composite-CRT Fejer tests",crt,"physical octets",E.length*F.length,
 "literal contacts",contacts,"three-prime packet slopes",triples,"octets with multiple such slopes",sameEdges,
 "forecast contact exclusions",excluded,"Kummer-active contacts",classChecks,"short rational shift tests",rationalChecks);
