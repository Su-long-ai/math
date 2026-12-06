#!/usr/bin/env node
"use strict";
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const ok=(b,m)=>{if(!b)throw Error(m);};
const J=4, jj=BigInt(J);
const bank=Array.from({length:J},(_,i)=>BigInt(i+1));
function primes(n){const p=[];for(let d=2n;d*d<=n;d++)if(n%d===0n){p.push(d);while(n%d===0n)n/=d;}if(n>1n)p.push(n);return p;}
function vp(a,p){ok(a!==0n,"actual nonzero value");let e=0;while(a%p===0n){a/=p;e++;}return e;}
const logs=x=>Math.log(Number(abs(x)));
function row(a,K){
 const b=a.map(BigInt),[x,v,y,u]=b,l=x+v-y-u,h=x-y,k=u-v;
 const Q=x*x+x*y+y*y+K,R=u*u+u*v+v*v+K;
 const s=h*Q-k*R,N=k*Q-h*R;
 return {a,l,s,N,Q,R};
}
let entries=0, bodies=0, deep=0, ordinary=0, qbad=0, direct=0;
function tryPair(E,F){
 if(!E.s||E.s!==F.s||!E.l||!F.l||new Set([...E.a,...F.a]).size!==8)return false;
 const s=E.s, table=[];
 if(bank.some(m=>bank.some(mp=>bank.some(j=>{
  const Y=E.N+m*E.l+j*s,Z=F.N+mp*F.l;
  return s-E.N-m*E.l===0n||s-Z===0n||Y===Z||Y+Z===0n||Y*Z===s*s||!Z||abs(Z)===abs(s);
 }))))return false;
 let logOff=0, maxF=0;
 const sj=primes(abs(s)).filter(p=>p>jj&&E.l%p&&F.l%p);
 for(const mp of bank){
  const Z=F.N+mp*F.l,FZ=4n*Z*(Z*Z-s*s);
  maxF=Math.max(maxF,logs(FZ));
  const deepM=new Map();
  for(const m of bank){
   const outsideJ=new Map();
   for(const j of bank){
    const Y=E.N+m*E.l+j*s,D=Y-Z,P=Y*Z-s*s,S=Y+Z,A=2n*S*P,B=s*D*D,g=gcd(A,B);
    const red=A/g;
    ok(gcd(red,B/g)===1n&&A===red*g,"literal reduced numerator");
    ok(S*S-4n*P===D*D+4n*s*s&&A%(2n*S)===0n,"positive Gaussian norm restoration");
    ok((s-E.N-m*E.l)%E.l===0n&&(s-Z)%F.l===0n,"both actual same-s companion divisors");
    const pg=primes(g);
    let o=0;
    for(const p of pg){
     if(p<=jj||!(s%p)&&(!(E.l%p)||!(F.l%p)))continue;
     const av=vp(A,p),dv=vp(D,p),sv=vp(s,p),gv=vp(g,p);
     const d=Math.min(av,2*dv);
     if(d>1)deep++;
     if(!sv&&d){ordinary++;outsideJ.set(p,(outsideJ.get(p)||0)+1);}
     if(sv&&d){
      qbad++;ok(!(Y%p)&&!(Z%p),"actual deep prime needs two nonunit numerators");
      (deepM.get(p)||deepM.set(p,new Set()).get(p)).add(m);
     }
     ok(gv<=sv+(d||0)&&d<=2*vp(FZ,p),"actual full depth cancellation");
     o+=gv*Math.log(Number(p));
    }
    logOff+=o;entries++;table.push([m,mp,j,Y,Z]);
   }
   ok([...outsideJ.values()].every(n=>n===1),"outside level prime hits unique translation index");
  }
  ok([...deepM.values()].every(L=>L.size===1),"simultaneous nonunit prime fixes one upper calibration");
 }
 for(const p of sj){
   const Y0=bank.filter(m=>(E.N+m*E.l)%p===0n).length,Z0=bank.filter(m=>(F.N+m*F.l)%p===0n).length;
   ok(Y0<=1&&Z0<=1,"base cancellation unit roster");
   for(const mp of bank)ok(bank.filter(m=>(E.N+F.N+m*E.l+mp*F.l)%p===0n).length<=1,"base sum vanishes for one upper index");
   direct++;
 }
 ok(logOff/(J**3)<= (4*maxF+3*logs(s))/J+1e-8,"deterministic average of true log cancellation");
 bodies++;
 return true;
}

let common=0,folds=0,poles=0,unchanged=0;
function tryCommon(E,F){
 const s=E.s,d=E.N-F.N;if(!d)return;
 const contacts=primes(abs(d)).filter(p=>p>jj&&s%p&&E.N%p&&(E.N-s)%p&&(E.N+s)%p);
 const levelM=new Map();
 let sumG=0;
 for(const m of bank){
  const otherJ=new Map();
  for(const j of bank){
   const shift=m*E.l+j*s, Y=E.N+shift,Z=F.N+shift,S=Y+Z;
   const a=2n*S*(Y*Z-s*s),b=s*d*d;
   if(!a||a===b||a===-b)continue;
   ok(Y-Z===d,"literal old CM contact denominator retained");
   const g=gcd(a,b), A=a/g,B=abs(b/g);
   const I=A*B*(A-B)*(A+B),den=A**4n-A*A*B*B+B**4n;
   ok(I!==0n&&den>0n&&gcd(I,den)===1n,"true coprime four-boundary fold");
   ok(I%A===0n,"the fold leaves actual calibrated numerator on a divisor menu");
   for(const p of contacts){
    if(Y%p&&(Y-s)%p&&(Y+s)%p){
     ok(vp(I,p)===vp(B,p)&&vp(B,p)===2*vp(d,p),"actual preserved old pole depth in folded numerator");
     poles++;
    }
   }
   const pg=primes(g);
   for(const p of pg){
     if(p<=jj||(!(s%p)&&!(E.l%p)))continue;
     if(s%p){
      ok(d%p===0n&&(!(Y%p)||!((Y-s)%p)||!((Y+s)%p)),"off-level true cancellation is one of three branches");
      (otherJ.get(p)||otherJ.set(p,new Set()).get(p)).add(j);
     }else{
      (levelM.get(p)||levelM.set(p,new Set()).get(p)).add(m);
      ok(!(Y%p)||!(Z%p)||!((Y+Z)%p),"true level cancellation is one port or sum");
     }
     sumG+=vp(g,p)*Math.log(Number(p));
   }
   folds++;
  }
  ok([...otherJ.values()].every(V=>V.size<=3),"only three j at nonlevel prime");
 }
 ok([...levelM.values()].every(V=>V.size<=3),"only three m at level prime");
 ok(sumG/(J*J)<=3*(logs(s)+2*logs(d))/J+1e-8,"common-shift deterministic support budget");
 common++;
}

for(const K of [0n,1n,2n,-4n,8n]){
 const groups=new Map();
 for(let x=1;x<=20;x++)for(let y=x+1;y<=21;y++)for(let u=1;u<=12;u++)for(let v=u+1;v<=13;v++){
  if(new Set([x,y,u,v]).size<4)continue;
  const E=row([x,y,u,v],K);if(!E.s||!E.l)continue;
  (groups.get(E.s)||groups.set(E.s,[]).get(E.s)).push(E);
 }
 let cap=0;
 OUT:for(const Q of groups.values())for(let i=0;i<Q.length;i++)for(let k=i+1;k<Q.length;k++){
  if(tryPair(Q[i],Q[k])){tryCommon(Q[i],Q[k]);if(++cap>=24)break OUT;}
 }
}
ok(bodies>=40&&ordinary>50&&deep>20&&direct>10,"nontrivial actual integer coverage");
console.log("PASS "+bodies+" original all-private exact-score octets, "+entries+" calibrated integer numerators, "+deep+" extra deep cancellation tests, "+ordinary+" off-level single-index incidences, "+qbad+" level double-nonunit tests, "+direct+" level unit checks");


ok(common>60&&folds>1700&&poles>100,"actual common-fold coverage");
console.log("PASS "+common+" common-shift octets, "+folds+" coprime fold checks, "+poles+" retained actual old prime poles with exact depths");
