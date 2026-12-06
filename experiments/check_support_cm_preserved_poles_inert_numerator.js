#!/usr/bin/env node
"use strict";
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const mod=(x,p)=>(x%p+p)%p;
const ok=(b,m)=>{if(!b)throw Error(m);};
const db=new Map();
function primes(t){
 let n=abs(t);if(db.has(n))return db.get(n);
 const pts=[];for(let p=2n;p*p<=n;p++)if(n%p===0n){pts.push(p);while(n%p===0n)n/=p;}
 if(n>1n)pts.push(n);db.set(abs(t),pts);return pts;
}
function vp(t,p){ok(t!==0n,"nonzero valuation");let e=0;while(t%p===0n){t/=p;e++;}return e;}
function pow(a,e,p){let x=mod(a,p),o=1n;while(e){if(e&1n)o=mod(o*x,p);x=mod(x*x,p);e>>=1n;}return o;}
function row(a,K){
 const [x,v,y,u]=a.map(BigInt),l=x+v-y-u,h=x-y,k=u-v;
 const Q=x*x+x*y+y*y+K,R=u*u+u*v+v*v+K;
 return {a,l,s:h*Q-k*R,N:k*Q-h*R,Q,R};
}
const qList=[7n,11n,19n,23n,31n,43n,47n,59n,67n,71n,79n,83n,103n,107n,127n];
let records=0, shared=0, deeper=0, checked=0, folded=0, recovered=0, bothG=0;
function tryRow(E,F,hE,hF,r){
 const s=E.s,d=E.N-F.N;
 const hs=[...new Set([hE,hF])];
 let W=1n;
 for(const h of hs){
  const e=Math.max(vp(E.N,h),vp(F.N,h));W*=h**BigInt(e);
  if(e>1)deeper++;
 }
 let kept=0;
 for(const q of qList){
  if(!((2n*s*d*(d*d-4n*s*s)*W)%q)||q===r)continue;
  for(let m=1n;m<=4n;m++){
   if(s-E.N-m*E.l*W===0n)continue;
   const j0=mod((-E.N-F.N-2n*W*m*E.l)*pow(2n*W*s,q-2n,q),q);
   for(let i=0n;i<12n;i++){
    const j=j0+i*q;
    const M=W*(m*E.l+j*s),Y=E.N+M,Z=F.N+M,S=Y+Z;
    if(!Y||!Z||(!S))continue;
    if(hs.some(h=>vp(Y,h)!==vp(E.N,h)||vp(Z,h)!==vp(F.N,h)||
      (vp(E.N,h)===vp(F.N,h)&&vp(S,h)!==vp(Y,h))))continue;
    if(!(Y%r)||!((Y-s)%r)||!((Y+s)%r))continue;
    const B0=s*d*d,A0=2n*S*(Y*Z-s*s);
    if(!A0||A0===B0||A0===-B0)continue;
    const g=gcd(A0,B0),A=A0/g,B=abs(B0/g);
    const I=A*B*(A*A-B*B), foldB=A**4n-A*A*B*B+B**4n;
    ok(gcd(I,foldB)===1n,"exact coprime fold");
    ok(q%4n===3n&&A%q===0n&&q!==r&&A*g===A0,"new genuine inert numerator prime");
    const yy=Y*Z*(Y*Y-s*s)*(Z*Z-s*s);
    ok(pow(yy,(q-1n)/2n,q)===q-1n,"inert same moving CM product field");
    ok(pow(yy,(r-1n)/2n,r)===1n&&vp(B,r)===2*vp(d,r)&&vp(I,r)===vp(B,r),"retained old split and exact pole");
    let gW=1n,restored=1n;
    for(const h of hs){
      ok(vp(g,h)===Math.min(vp(Y,h),vp(Z,h))&&vp(g,h)<=vp(B,h),"actual moved full-depth g_h retained in reduced pole factor");
      gW*=h**BigInt(vp(g,h));
      restored*=h**BigInt(Math.max(vp(Y,h),vp(Z,h)));
    }
    if(gW>1n)bothG++;
    ok(I%gW===0n,"old moving full depths are true divisors of I");
    ok(restored===W&&Y%hE===0n&&Z%hF===0n,"actual h-names and max depths recovered from numerator readout");
    ok((s-(Y-j*s*restored))%E.l===0n&&S*S-4n*(Y*Z-s*s)===d*d+4n*s*s,"true original left and norm restorations");
    kept++;checked++;folded++;recovered++;
   }
  }
 }
 if(kept){records++;if(hE===hF)shared++;}return kept>0;
}
const knownE=row([1,5,2,7],2n),knownF=row([10,23,14,22],2n);
ok(knownE.s===knownF.s&&tryRow(knownE,knownF,43n,941n,613n),"one fixed all-private original native invoice");
for(const K of [0n,2n,-4n,8n]){
 const G=new Map();
 for(let x=1;x<=25;x++)for(let y=x+1;y<=26;y++)for(let u=1;u<=14;u++)for(let v=u+1;v<=15;v++){
  if(new Set([x,y,u,v]).size<4)continue;
  const R=row([x,y,u,v],K);
  if(!R.s||!R.l||!R.N)continue;
  const H=primes(abs(R.N)).filter(p=>p>7n&&R.s%p);
  if(H.length===0)continue;
  R.H=H; (G.get(R.s)||G.set(R.s,[]).get(R.s)).push(R);
 }
 let done=0;
 FIND:for(const group of G.values())for(let i=0;i<group.length;i++)for(let j=i+1;j<group.length;j++){
  const E=group[i],F=group[j];
  if(new Set([...E.a,...F.a]).size!==8)continue;
  const d=E.N-F.N,s=E.s;if(!d||d===2n*s||d===-2n*s)continue;
  for(const hE of E.H)for(const hF of F.H){
   const r=primes(d).find(p=>p>7n&&p!==hE&&p!==hF&&s%p&&(E.N*(E.N-s)*(E.N+s))%p);
   if(r&&tryRow(E,F,hE,hF,r)&&++done>=35&&shared>1)break FIND;
  }
 }
}
ok(records>=30&&shared>0&&bothG>100&&deeper>0&&folded>3000,"actual distinct/shared/deeper h and more than one calibration covered");
console.log("PASS "+records+" true marked score rows, "+shared+" shared h fixtures, "+deeper+" higher h-depth inputs, "+checked+" validated split/inert calibrations, "+bothG+" moving h cancellation divisors, "+recovered+" moving U0 restorations");
