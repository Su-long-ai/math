#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),md=(a,p)=>((a%p)+p)%p;
const prime=(n)=>n>1&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).every(z=>n%z);
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function rf(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n)[a,b]=[-a,-b];let g=gcd(a,b);assert.ok(b);return [a/g,b/g];}
const radd=([a,b],[c,d])=>rf(a*d+b*c,b*d),rsub=([a,b],[c,d])=>rf(a*d-b*c,b*d),rdiv=([a,b],[c,d])=>rf(a*d,b*c),rmul=([a,b],[c,d])=>rf(a*c,b*d);
const same=(A,B)=>A[0]===B[0]&&A[1]===B[1];
const fa=(p)=>{const I=Array(p).fill(0);I[1]=1;for(let i=2;i<p;i++)I[i]=md(-Math.floor(p/i)*I[p%i],p);
 return {inv:(x)=>{assert.ok(md(x,p));return I[md(x,p)];},mod:(x)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))};};
function ffModel(p,d){
 const {inv}=fa(p),add=(P,Q)=>{if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;
  if(x===z&&md(y+w,p)===0)return null;
  const m=x===z?md((3*x*x-1)*inv(2*d*y),p):md((w-y)*inv(z-x),p);
  const t=md(d*m*m-x-z,p);return [t,md(m*(x-t)-y,p)];};
 return {add,points:[null,...Array.from({length:p},(_,x)=>Array.from({length:p},(_,y)=>[x,y])).flat().filter(([x,y])=>md(d*y*y-x*x*x+x,p)===0)]};
}
function qAdd(P,Q,d){
 if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;
 if(same(x,z)&&radd(y,w)[0]===0n)return null;
 const m=same(x,z)?rdiv(rsub(rmul(rf(3),rmul(x,x)),rf(1)),rmul(rf(2),rmul(d,y))):rdiv(rsub(w,y),rsub(z,x));
 const t=rsub(rsub(rmul(d,rmul(m,m)),x),z);return [t,rsub(rmul(m,rsub(x,t)),y)];
}
function mul(P,j,add){let R=null;while(j){if(j&1)R=add(R,P);P=add(P,P);j>>=1;}return R;}
function qMul(X,j){const d=rsub(rmul(X,rmul(X,X)),X);return mul([X,rf(1)],j,(A,B)=>qAdd(A,B,d))?.[0]??null;}

function arm(r,k,t){r=BigInt(r);k=BigInt(k);t=BigInt(t);const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=v-3n*k**3n*t;
 const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};}
function aK(x,y,s,t){return s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n;}

function phi(s,x,a,b){const B=(x*x+s*s)**2n,D=4n*s*x*(x*x-s*s);return (a-b)**2n*B*B-2n*(a+b)*(a*b-1n)*B*D+(a*b+1n)**2n*D*D;}
function qlift(e,f,p,t,want=true){const pb=BigInt(p);for(let j=0;j<p;j++){
 const k=want?BigInt(t+j*p):BigInt(j),z=aK(e.N,f.N,e.s,k);
 if(want&&z%pb===0n&&z%(pb*pb)!==0n||!want&&z%pb!==0n)return k;
}throw Error("no lift");}
function pget(e,f,p){const pb=BigInt(p); if(e.s%pb===0n)return [];
 return Array.from({length:p},(_,t)=>t).filter(t=>aK(e.N,f.N,e.s,BigInt(t))%pb===0n);}
function crt(cons){
 let x=0n,m=1n;for(const [z,q] of cons){let a=((m%q)+q)%q,b=q,c=1n,d=0n;
  while(b){const u=a/b;[a,b]=[b,a-u*b];[c,d]=[d,c-u*d];}assert.equal(a,1n);
  let v=(((z-x)*c)%q+q)%q;x+=m*v;m*=q;
 }return [x,m];
}
const oldE=arm(16,1,113),oldF=arm(1,2,187),oldPrimes=[19,31], available=[];
for (let p=7;p<110;p++) if (prime(p)&&!oldPrimes.includes(p)) {
 const zz=pget(oldE,oldF,p);if(zz.length===2&&!zz.some(x=>x===0||md(x*x-1,p)===0))available.push(p);
}
const private1=available.slice(0,2),private2=available.slice(2,4),allOld=[...oldPrimes,...private1,...private2];
assert.equal(allOld.length,6);
const constraints=[[],[]],native=[[],[]],records=[];
for(const p of allOld){
 const roots=pget(oldE,oldF,p);assert.equal(roots.length,2);
 const m=BigInt(p*p),left=qlift(oldE,oldF,p,roots[0],!private2.includes(p)),right=qlift(oldE,oldF,p,roots[1],!private1.includes(p));
 constraints[0].push([left,m]);constraints[1].push([right,m]);
 native[0].push([113n,m]);native[1].push([187n,m]);
}
const [t1,t2]=constraints.map(arr=>{const [a,b]=crt(arr);return a+2n*b;});
let fresh=[];
for(let p of [43,59,67,71,79,83,103,107,127,131,139,151,163]) {
 if(allOld.includes(p)||(p+1)%7===0)continue;
 const {inv,mod}=fa(p),sq=new Set(Array.from({length:p},(_,j)=>md(j*j,p))),nonsq=Array.from({length:p},(_,j)=>j).find(j=>!sq.has(j));
 const models=[ffModel(p,1),ffModel(p,nonsq)];
 const lookup=models.map(z=>new Map(z.points.filter(P=>P).map(P=>[P[0],P])));
 const armAt=(x,i)=>i===0?arm(16,1,x):arm(1,2,x);
 const opts=[[],[]];
 for(let i=0;i<2;i++)for(let r=0;r<p;r++){
  const E=armAt(r,i),X=md(mod(E.N)*inv(mod(E.s)),p);if(X===0||md(X*X-1,p)===0)continue;
  for(let sign=0;sign<2;sign++){
   const P=lookup[sign].get(X);if(!P)continue;
   const D=mul(P,2,models[sign].add);if(!D)continue;
   let j=1;while(mul(D,j,models[sign].add))j++;
   if(j>=5&&j>4)opts[i].push({r,X,sign,order:j,twotop:D[0]});
  }
 }
 if(!opts[0].some(E=>opts[1].some(F=>E.sign!==F.sign)))continue;
 const E=opts[0].find(E=>opts[1].some(F=>F.sign!==E.sign)),F=opts[1].find(F=>F.sign!==E.sign);
 assert.ok(E.sign!==F.sign);
 for(let j=0,m=1;j<8;j++,m=(m*7)%(p+1)){
  const a=mul(lookup[E.sign].get(E.X),2*m,models[E.sign].add), b=mul(lookup[F.sign].get(F.X),2,models[F.sign].add);
  assert.ok(a&&b&&a[0]!==b[0]);
 }
 // Multiplication cannot make high nonbranch abscissae agree on the two twists.
 native[0].push([BigInt(E.r),BigInt(p)]);native[1].push([BigInt(F.r),BigInt(p)]);
 fresh.push({p,E,F});
 if(fresh.length>=4)break;
}
assert.equal(fresh.length,4);
const arms=native.map((cons,i)=>{const [x,P]=crt(cons);return Array.from({length:6},(_,j)=>i===0?arm(16,1,x+BigInt(j+2)*P):arm(1,2,x+BigInt(j+6)*P));});
const v1=(a,p)=>a%p===0n&&a%(p*p)!==0n;
let oldIncidence=0,rawCross=0;
for(const E of arms[0])for(const F of arms[1]){
 assert.equal(E.s,4097n);assert.equal(F.s,E.s);assert.equal(new Set([...E.raw,...F.raw]).size,8);rawCross++;
 const z=aK(E.N,F.N,E.s,t1),w=aK(E.N,F.N,E.s,t2);
 assert.ok(z&&w&&phi(E.s,E.N,t1,t2)&&phi(F.s,F.N,t1,t2));
 for(const p of oldPrimes){const b=BigInt(p);assert.ok(v1(z,b)&&v1(w,b));assert.ok(phi(E.s,E.N,t1,t2)%b===0n&&phi(F.s,F.N,t1,t2)%b===0n);oldIncidence++;}
 for(const p of private1){assert.ok(v1(z,BigInt(p))&&w%BigInt(p)!==0n);}
 for(const p of private2){assert.ok(v1(w,BigInt(p))&&z%BigInt(p)!==0n);}
 for(const f of fresh){const p=f.p,{mod,inv}=fa(p);assert.equal(md(mod(E.N)*inv(mod(E.s)),p),f.E.X);assert.equal(md(mod(F.N)*inv(mod(E.s)),p),f.F.X);}
}
const earlyT=(arms[0].length+arms[1].length)**2,markedT=2*rawCross;

const corners=[[arms[0][0],arms[1][0]],[arms[0][0],arms[1][1]],[arms[0][1],arms[1][0]],[arms[0][1],arms[1][1]]];
const privatePrimes=[...private1,...private2],gateCount=new Map;
const st=z=>z===0n?0:1;
const co=(E,F)=>{const x=E.N,y=F.N,s=E.s;return [s*s*(x-y)**2n,-2n*s*(x+y)*(x*y-s*s),(x*y+s*s)**2n];};
const res=([a,b,c],[d,e,f])=>(a*f-c*d)**2n-(a*e-b*d)*(b*f-c*e);
let resultantChecks=0,nonzeroMoments=0,isolatedTuples=0,allTuples=0;
for(const p of privatePrimes){
 const B=BigInt(p),M=B*B,mo=private1.includes(p)?0:1;
 const vals=Array.from({length:p*p},(_,i)=>corners.map(([E,F])=>aK(E.N,F.N,E.s,BigInt(i))));
 const a=[];for(let mask=0;mask<16;mask++){
  let first=0,other=0;
  for(const vs of vals){
   if(vs.every((v,j)=>!(mask&(1<<j))||v1(v,B)))first++;
   if(vs.every((v,j)=>!(mask&(1<<j))||v%B!==0n))other++;
  }
  a[mask]=rf(BigInt(first*other),M*M);
  for(let i=0;i<4;i++)for(let j=0;j<i;j++)if(mask===((1<<i)|(1<<j))&&first>0){
   const R=res(co(...corners[i]),co(...corners[j]));assert.equal(R%B,0n);resultantChecks++;
  }
 }
 gateCount.set(p,a);
}
const packets=private1.flatMap(p=>private2.map(q=>[p,q]));
function exp(mask, choices){
 let u=rf(1);for(const p of privatePrimes){
  let acted=0;
  for(let i=0;i<4;i++)if((mask&(1<<i))&&choices[i].includes(p))acted|=1<<i;
  u=rmul(u,gateCount.get(p)[acted]);
 }
 return u;
}
for(const A of packets)for(const B of packets)for(const C of packets)for(const D of packets){
 const cs=[A,B,C,D],mu=cs.map((_,i)=>exp(1<<i,cs));
 const isolated=cs.some((a,i)=>cs.every((b,j)=>i===j||!a.some(p=>b.includes(p))));
 let u=rf(0);
 for(let mask=0;mask<16;mask++){
  let t=exp(mask,cs),parity=0;
  for(let i=0;i<4;i++)if(!(mask&(1<<i))){t=rmul(t,mu[i]);parity^=1;}
  u=parity?rsub(u,t):radd(u,t);
 }
 if(isolated){assert.equal(u[0],0n);isolatedTuples++;}
 if(u[0])nonzeroMoments++;
 allTuples++;
}
assert.ok(isolatedTuples>0&&nonzeroMoments>0);
console.log(JSON.stringify({Q:oldPrimes,private1,private2,rawCross,oldIncidence,resultantChecks,nonzeroMoments,isolatedTuples,allTuples,t1:String(t1),t2:String(t2)}));
