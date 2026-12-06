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


let affinePoints=0,livePoints=0,mellinModes=0,constantUpper=0;
for(const p of oldPrimes){
 const M=BigInt(p),{mod,inv}=fa(p),s=4097n;
 const x=BigInt(mod(arms[0][0].N)),y=BigInt(mod(arms[1][0].N));
 const q=(t,r,u)=>{
  const z=aK(x+M*BigInt(r),y+M*BigInt(u),s,t);
  assert.equal(z%M,0n);return mod(z/M);
 };
 const extract=t=>{const c=q(t,0,0);return [md(q(t,1,0)-c,p),md(q(t,0,1)-c,p),c];};
 const [a,b,c]=extract(t1),[d,e,f]=extract(t2),det=md(a*e-b*d,p);
 assert.ok(a&&b&&d&&e&&det);
 const R=md((b*f-e*c)*inv(det),p),S=md((c*d-a*f)*inv(det),p);
 assert.equal(q(t1,R,S),0);assert.equal(q(t2,R,S),0);
 const signs=new Set(Array.from({length:p},(_,i)=>md(i*i,p)));
 const chi=u=>!u?0:signs.has(u)?1:-1,principal=u=>u?1:0;
 for(let r=0;r<p;r++)for(let s0=0;s0<p;s0++){
  assert.equal(q(t1,r,s0),md(a*r+b*s0+c,p));assert.equal(q(t2,r,s0),md(d*r+e*s0+f,p));affinePoints++;
  if(q(t1,r,s0)&&q(t2,r,s0))livePoints++;
  if(r===R&&s0!==S){
   assert.equal(md(q(t1,r,s0)*inv(q(t2,r,s0)),p),md(b*inv(e),p));constantUpper++;
  }
 }
 for(const E of arms[0])for(const F of arms[1]){
  const r=mod((E.N-x)/M),s0=mod((F.N-y)/M);
  assert.equal(q(t1,r,s0),mod(aK(E.N,F.N,s,t1)/M));assert.equal(q(t2,r,s0),mod(aK(E.N,F.N,s,t2)/M));
 }
 const primitive=Array.from({length:p},(_,i)=>i).filter(Boolean).find(g=>new Set(Array.from({length:p-1},(_,i)=>i).map(i=>{let a=1;for(let j=0;j<i;j++)a=md(a*g,p);return a;})).size===p-1);
 const logs=new Map;for(let i=0,u=1;i<p-1;i++,u=md(u*primitive,p))logs.set(u,i);
 for(const [c1,c2] of [[chi,chi],[chi,principal],[principal,chi]])for(let j=0;j<p-1;j++){
  let re=0,im=0;
  for(let u=1;u<p;u++){
   const angle=2*Math.PI*j*logs.get(u)/(p-1),w=c1(md(a+b*u,p))*c2(md(d+e*u,p));
   re+=w*Math.cos(angle);im+=w*Math.sin(angle);
   assert.equal(c1(q(t1,md(R+1,p),md(S+u,p)))*c2(q(t2,md(R+1,p),md(S+u,p))),w);
  }
  assert.ok(Math.hypot(re,im)<=4*Math.sqrt(p));mellinModes++;
 }
}

let blockZeros=0,blockMatches=0,fibreChecks=0,productTests=0;
for(const p of [...oldPrimes,37])for(const m of p===37?[2]:[2,3]){
 const pm=p**m,top=p**(m-1),phiN=(p-1)*top,B=BigInt(p),P=BigInt(pm),tt=P*B,s=4097n;
 const {mod,inv}=fa(p),x=BigInt(mod(arms[0][0].N)),y=BigInt(mod(arms[1][0].N)),ts=p===37?pget(oldE,oldF,p).map(z=>qlift(oldE,oldF,p,z)):[t1%tt,t2%tt];
 function q(i,r,u){const z=aK(x+B*BigInt(r),y+B*BigInt(u),s,ts[i]);assert.equal(z%B,0n);return Number(((z/B)%P+P)%P);}
 const unit=(x)=>x%p!==0;let L;
 for(let g=2;g<pm;g++)if(unit(g)){
   const l=Array(pm).fill(-1);let v=1,i=0;while(l[v]===-1){l[v]=i++;v=(v*g)%pm;}
   if(i===phiN){L=l;break;}
 }
 assert.ok(L);const scale=phiN/p,beta=L[1+top]/scale;assert.ok(Number.isInteger(beta)&&beta>0&&beta<p);
 const coeff=i=>{const c=q(i,0,0);return [md(q(i,1,0)-c,p),md(q(i,0,1)-c,p),c%p];};
 const [a,b,c]=coeff(0),[d,e,f]=coeff(1),det=md(a*e-b*d,p);assert.equal(md(a*e+b*d,p),0);assert.ok(det);
 const rbar=md((b*f-e*c)*inv(det),p),ubar=md((d*c-a*f)*inv(det),p),sq=new Set(Array.from({length:p},(_,i)=>md(i*i,p)));
 const sign=(r,mode)=>{const R=md(a*(r-rbar),p);return !R?0:mode===1?(R<p/2?1:-1):sq.has(R)?1:-1;};
 const arg=(r,u,mode)=>{
  const z=q(0,r,u),w=q(1,r,u);if(!unit(z)||!unit(w)||mode===1&&(!sign(r,mode)||md(u-ubar,p)===0))return null;
  return 2*Math.PI*(md(L[z]+mode*L[w],phiN)/phiN+md(2*z+3*w,pm)/pm);
 };
 function gr(r,v,mode){let re=0,im=0;for(let u=0;u<pm;u++){
   const x=arg(r,u,mode),y=arg(v,u,mode);if(x===null||y===null)continue;
   re+=Math.cos(x-y);im+=Math.sin(x-y);
  }return [re,im];}
 for(const mode of p%4===3?[-1,p,1]:[p,1]){
  function freq(r,u){
   const x=q(0,r,u),y=q(1,r,u);if(!unit(x)||!unit(y)||mode===1&&(!sign(r,mode)||md(u-ubar,p)===0))return null;
   return md(2*a+3*d+beta*a*inv(x)+(mode===-1?-beta*d*inv(y):mode===1?beta*d*inv(y):0),p);
  }
  for(let r=0;r<p;r++){
   const f=new Map;for(let u=0;u<p;u++){const v=freq(r,u);if(v!==null)f.set(v,(f.get(v)||0)+1);}
   for(const z of f.values()){assert.ok(z<=(mode===-1||mode===1?2:1));fibreChecks++;}
  }
  for(let j=0;j<14;j++){
   let r=md(113*j+37,pm);if(!sign(r,mode)&&(m===2||mode===1))r=md(r+1,pm);let v=md(19*j*j+43*j+11,pm),step=0;
   while(((mode===-1||mode===1)&&sign(r,mode)!==sign(v,mode))||md(r-v,top)===0){v=md(v+1,pm);assert.ok(++step<pm);}
   const Z=gr(r,v,mode);assert.ok(Math.hypot(...Z)<1e-7);blockZeros++;if(mode===1)productTests++;
  }
  for(let j=0;j<6;j++){
   let r=md(113*j+37,pm);if(mode===1&&!sign(r,mode))r=md(r+1,pm);const v=md(r+top*(j+1),pm),[re,im]=gr(r,v,mode);let r0=0,i0=0;
   for(let u=0;u<p;u++){const z=freq(r,u);if(z===null)continue;const t=-2*Math.PI*md((j+1)*z,p)/p;r0+=top*Math.cos(t);i0+=top*Math.sin(t);}
   assert.ok(Math.hypot(re-r0,im-i0)<1e-7);blockMatches++;if(mode===1)productTests++;
  }
 }
}

const p=19,m=2,pm=p**m,P=BigInt(pm),M=BigInt(p),H=BigInt(p*pm),ss=4097n;
const oldParam=[113,187],labelrows=[[],[]],primitiveLevels=[[],[]],used=new Set(["1","16"]);
for(let side=0;side<2;side++){
 const R=side===0?16:1,K=side===0?1:2,baseParam=oldParam[side],coarse=arm(R,K,baseParam).N%M;
 primitiveLevels[side]=Array(pm).fill(null);
 for(let j=0;j<pm;j++){
  const t=BigInt(baseParam)+M*BigInt(j);
  const conditions=native[side].filter(([,m])=>m!==M*M).concat([[t,H]]);
  const [x,step]=crt(conditions);
  let ll=2n,A;
  do {A=arm(R,K,x+step*ll++);} while(A.raw.slice(1).some(z=>used.has(String(z))));
  A.raw.slice(1).forEach(z=>used.add(String(z)));
  assert.equal(A.s,ss);
  for(const q of allOld)if(q!==p){const b=BigInt(q*q);assert.equal((A.N-arm(R,K,baseParam).N)%b,0n);}
  const digit=Number(((((A.N-coarse)/M)%P)+P)%P);
  assert.equal(primitiveLevels[side][digit],null);primitiveLevels[side][digit]=A.N;
 }
 labelrows[side]=primitiveLevels[side].map(v=>(v%H+H)%H);assert.ok(labelrows[side].every(v=>typeof v==="bigint"));
}
const seen=new Set;let liveUniform=0,pure=0;
const sq19=new Set(Array.from({length:p},(_,s)=>md(s*s,p))),testChi=x=>sq19.has(x%p)?1:-1;
for(const X of labelrows[0])for(const Y of labelrows[1]){
 const a=aK(X,Y,ss,t1%H),b=aK(X,Y,ss,t2%H);assert.equal(a%M,0n);assert.equal(b%M,0n);
 const z=Number(((a/M)%P+P)%P),w=Number(((b/M)%P+P)%P);
 const key=z*pm+w;assert.ok(!seen.has(key));seen.add(key);
 if(z%p&&w%p){liveUniform++;pure+=testChi(z)*testChi(w);}
}
assert.equal(seen.size,pm*pm);assert.equal(liveUniform,(pm-p)**2);assert.equal(pure,0);
console.log(JSON.stringify({Q:oldPrimes,private1,private2,fresh,earlyT,markedT,rawCross,oldIncidence,affinePoints,livePoints,mellinModes,constantUpper,blockZeros,blockMatches,fibreChecks,productTests,uniform:{m,p,rows:pm*2,all:seen.size,live:liveUniform,pure},t1:String(t1),t2:String(t2)}));
