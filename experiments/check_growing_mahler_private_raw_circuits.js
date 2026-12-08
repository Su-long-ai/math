// Multisource growing-Mahler private raw-circuit regression. Node, BigInt, no package dependencies.
'use strict';
const cert=[{"j":-1,"p":401,"S":328,"l":[43,235]},{"j":0,"p":401,"S":1,"T":220,"l":[332,144]},{"j":1,"p":401,"S":1,"T":199,"l":[297,97]},{"j":2,"p":401,"S":3,"T":107,"l":[323,70]}];

const B=189613864529n,U0=1089331722313665n,V0=6067643861536n,c1=16,c2=14641,h0=14340,z0=5745,C=BigInt(h0)**3n+BigInt(c1)**3n;
const HE=13289767266686585939441632327568810421287606263814858816n,KE=2977738434762111432702457515061579426927087272201542137860n,DE=207652616570558904085047527090266702308938123648660801n;
const mod=(a,p)=>(a%p+p)%p, inv=(a,p)=>{let x=mod(a,p),y=p,t=1,u=0;while(y){let q=Math.floor(x/y);[x,y]=[y,x-q*y];[t,u]=[u,t-q*u];}return x===1?mod(t,p):undefined;};
const rr=(n,p)=>Number((BigInt(n)%BigInt(p)+BigInt(p))%BigInt(p));
const cube=(a,p)=>mod(mod(a*a,p)*a,p), W=(t,e,p)=>mod(9*mod(mod(t*t,p)*mod(t*t,p),p)+e*3*t,p), V=(t,e,p)=>mod(9*cube(t,p)+e,p), U=(t,p)=>W(t,0,p);
const Dw=(t,e,p)=>mod(36*cube(t,p)+e*3,p), g=(A,p)=>mod(cube(A[0],p)-cube(A[1],p),p), Cmod=p=>{if(!cacheC.has(p))cacheC.set(p,rr(C,p));return cacheC.get(p);};
const cacheC=new Map();
const HC0=p=>[mod(rr(HE,p)*inv(rr(DE,p),p),p),mod(rr(KE,p)*inv(rr(DE,p),p),p)];
const cacheHC=new Map(),hc=p=>{if(!cacheHC.has(p))cacheHC.set(p,HC0(p));return cacheHC.get(p);};
const E=(S,p)=>{const [H,K]=hc(p);return [H,mod(K*W(S,-1,p),p),mod(K*U(S,p),p),mod(K*V(S,-1,p),p)];};
const SF0=p=>[mod(h0,p),mod(z0,p),mod(rr(U0,p)*inv(rr(B,p),p),p),mod(rr(V0,p)*inv(rr(B,p),p),p)];
const cacheF0=new Map(),F0=p=>{if(!cacheF0.has(p))cacheF0.set(p,SF0(p));return cacheF0.get(p);};
const FF=(T,p)=>{const a=mod(11*T,p),b=mod(2*T,p),H=mod(c1*U(a,p),p),Z=mod(c1*W(a,-1,p),p),D=mod(c1*V(a,-1,p),p);
 if(H!==mod(c2*U(b,p),p))throw Error('literal common head');
 return [[mod(h0,p),Z,H,D],[H,Z,mod(h0,p),D],[H,mod(z0,p),mod(c2*V(b,1,p),p),mod(c2*W(b,1,p),p)]];};
const dE=(S,p)=>{const z=E(S,p)[1];return mod(-3*mod(z*z,p)*mod(hc(p)[1]*Dw(S,-1,p),p),p);};
const dFF=(T,p)=>{const [X,Y,Z]=FF(T,p),a=mod(11*T,p), h=mod(11*c1*Dw(a,0,p),p),z=mod(11*c1*Dw(a,-1,p),p);
 return [mod(-3*mod(X[1]*X[1],p)*z,p),mod(3*mod(Y[0]*Y[0],p)*h-3*mod(Y[1]*Y[1],p)*z,p),mod(3*mod(Z[0]*Z[0],p)*h,p)];};
const labs=(E,F,p,reflect=false,Carg=Cmod(p))=>{
 const [x,y,X,Y]=reflect?[-E[1],-E[0],E[3],E[2]]:[E[0],E[1],E[3],E[2]],
       [u,v,U,V]=reflect?[-F[1],-F[0],F[3],F[2]]:[F[0],F[1],F[3],F[2]];
 const dx=x-u,dy=y-v,dX=X-U,dY=Y-V,j=mod(x-y,p),k=mod(X-Y,p),r=mod(u-v,p),s=mod(U-V,p);
 const d1=mod(dx-dX,p),d2=mod(dy-dY,p);if(!d1||!d2)return;
 const H=mod(mod((cube(mod(x,p),p)-cube(mod(u,p),p)-cube(mod(X,p),p)+cube(mod(U,p),p))*inv(2,p),p)
  *mod(mod(dx+dX,p)*inv(d1,p)+mod(dy+dY,p)*inv(d2,p),p),p);
 const I=mod(mod(mod(Carg*(j-r),p)*(k-s),p)*mod(mod(k*s,p)*mod(j*k-r*s,p),p),p);
 if(H&&I)return [H,I];};
const rawGates=(A,p)=>{const ss=A.map(x=>Math.min(mod(x,p),mod(-x,p))),fs=A.map(x=>{const b=cube(mod(x,p),p);return Math.min(b,mod(-b,p));});
 return !ss.includes(0)&&!fs.includes(0)&&new Set(ss).size===A.length&&new Set(fs).size===A.length;};
function seedGood(S,p){
 const s=E(S,p),f0=F0(p);
 if(!dE(S,p)||g(s,p)!==g(f0,p)||!rawGates([...s,...f0],p))return;
 return labs(s,f0,p,false);}
function pathGood(S,T,j,p){
 const e=E(S,p),f0=F0(p),F=FF(T,p),y=g(e,p);
 if(!dFF(T,p)[j]||g(F[j],p)!==y||g(f0,p)===y||F.some((v,i)=>i!==j&&g(v,p)===y)||!rawGates([...e,F[0][1],F[0][2],F[0][3],F[2][2],F[2][3],...f0],p))return;
 return labs(e,F[j],p,false);}

for(const a of cert){const {j,p,S,T,l}=a, ll=j<0?seedGood(S,p):pathGood(S,T,j,p);if(JSON.stringify(ll)!==JSON.stringify(l))throw Error('open certificate');}
const q=n=>BigInt(n), mB=(a,p)=>(a%p+p)%p, scale=2n*B*DE;
const cb=x=>x**3n, gb=x=>cb(x[0])-cb(x[1]), lev=x=>gb(x)+cb(x[2])-cb(x[3]), CC=C*scale**3n;
if(cb(q(11)**4n)-cb(q(2)**4n)!==cb(q(h0))+cb(q(z0)))throw Error('quartic gluing constant');
if(cb(HE)+cb(KE)!==C*DE**3n||cb(U0)-cb(V0)!==(cb(q(z0))+cb(q(c1)))*B**3n)throw Error('exact rational seed/source');
const UB=x=>9n*x**4n, WB=(x,e)=>UB(x)+q(e)*3n*x, VB=(x,e)=>9n*x**3n+q(e);
const EX=S=>[(scale/DE)*HE,(scale/DE)*KE*WB(S,-1),(scale/DE)*KE*UB(S),(scale/DE)*KE*VB(S,-1)];
const FX0=[scale*q(h0),scale*q(z0),(scale/B)*U0,(scale/B)*V0];
const FX=T=>{const a=11n*T,b=2n*T,H=q(c1)*UB(a),Z=q(c1)*WB(a,-1),D=q(c1)*VB(a,-1);
 return [[q(h0),Z,H,D],[H,Z,q(h0),D],[H,q(z0),q(c2)*VB(b,1),q(c2)*WB(b,1)]].map(F=>F.map(v=>v*scale));};
const PP=20011, NUM=3, SCOUNT=4;
const isP=t=>{for(let i=2;i*i<=t;i++)if(t%i===0)return false;return true;};
const ps=[];for(let p=PP;p<2*PP;p++)if(isP(p))ps.push(p);
const used=new Set(), start=[];
for(let i=0;i<NUM;i++){
 let st;for(const p of ps){if(used.has(p)||!rr(scale,p))continue;for(let x=1;x<p;x++)if(seedGood(x,p)){st={p,x};break;}if(st)break;}
 if(!st)throw Error('seed prime in dyad');start.push(st);used.add(st.p);
}
let Eall,Sall;
for(let it=1;it<100;it++){
 Sall=start.map(({p,x},i)=>q(x)+q(p)*q(781923+3811*i+it*(i+3)**2));
 Eall=Sall.map(EX);
 let bad=false;
 for(let i=0;i<NUM;i++){
  const p=start[i].p, er=E(rr(Sall[i],p),p), ff=F0(p);
  for(let k=0;k<NUM;k++)if(i!==k){
    const zk=E(rr(Sall[k],p),p);
    if(!rawGates([...er,...ff,...zk.slice(1)],p)||g(zk,p)===g(ff,p))bad=true;
  }
 }
 if(!bad)break;Eall=null;
}
if(!Eall)throw Error('actual source CRT');
const arr=[];
for(let i=0;i<NUM;i++){
 const pp=start[i].p, ee=E(rr(Sall[i],pp),pp), f0=F0(pp);
 let Z0;
 for(let x=1;x<pp;x++){
 const fs=FF(x,pp);if(fs.some(F=>g(F,pp)===g(f0,pp)))continue;
 if(!rawGates([...ee,...f0,fs[0][1],fs[0][2],fs[0][3],fs[2][2],fs[2][3]],pp))continue;
 Z0=x;break;
 }
 if(!Z0)throw Error('seed exclusion residue');
 for(let c=0;c<SCOUNT;c++){
  let tuple=[{p:pp,x:Z0}];
  for(let j=0;j<3;j++){
   let found;for(const p of ps){
    if(used.has(p)||!rr(scale,p))continue;
    const S=rr(Sall[i],p), src=E(S,p), f0=F0(p);
    if(g(src,p)===g(f0,p))continue;
    const foreign=Eall.map((_,i)=>E(rr(Sall[i],p),p)).filter((_,k)=>k!==i);
    if(foreign.some(V=>g(V,p)===g(src,p)||g(V,p)===g(f0,p)))continue;
    for(let T=1;T<p;T++){
     const l=pathGood(S,T,j,p);if(!l)continue;
     const tr=FF(T,p)[j], ar=[...src,...tr];
     if(foreign.some(V=>!rawGates([...ar,...V.slice(1)],p)))continue;
     found={p,x:T,l};break;
    }if(found)break;
   }
   if(!found)throw Error('no path prime');used.add(found.p);tuple.push(found);
  }
  arr.push({i,c,tuple});
 }
}
function crt(t){let a=0n,M=1n;for(const {p,x} of t){
 const j=mod(mod(x-rr(a,p),p)*inv(rr(M,p),p),p);a+=M*q(j);M*=q(p);}
 return [a,M];}
const LMS=arr.map(o=>crt(o.tuple));
let TALL;
for(let k=1;k<200;k++){
 const TV=LMS.map(([a,d],t)=>a+d*q(61791+(153261*(t+1)+38111*k*(t+3)**2)%104729));
 const paths=TV.map(FX);
 let clear=true;
 const es=start.map(({p},i)=>({p,i,j:0,k:-1,F:FX0,lag:gb(FX0)-gb(Eall[i])}));
 for(let h=0;h<paths.length;h++)for(let j=0;j<3;j++){const F=paths[h][j],o=arr[h];es.push({p:o.tuple[j+1].p,i:o.i,j:j+1,k:h,F,lag:gb(F)-gb(Eall[o.i])});}
 for(let a=0;a<es.length&&clear;a++){
  const t=es[a], E=Eall[t.i], p=q(t.p), side=new Set([...E,...t.F]),
    rr0=new Set([...side].map(u=>mB(u,p)).flatMap(u=>[u,mB(-u,p)])),
    ff0=new Set([...side].map(u=>mB(cb(u),p)).flatMap(u=>[u,mB(-u,p)]));
  if(lev(E)!==CC||lev(t.F)!==CC||!t.lag||t.lag%(2n*p)||side.size!==8||rr0.size!==16||ff0.size!==16){clear=false;break;}
  for(let b=0;b<es.length;b++)if(a!==b){
   const f=es[b];if(f.lag%p===0n||(f.k!==t.k&&mB(gb(f.F)-gb(E),p)===0n&&!(f.j===0&&t.j===0))){clear=false;break;}
   for(const x of f.F)if(!side.has(x)&&(rr0.has(mB(x,p))||ff0.has(mB(cb(x),p)))){clear=false;break;}
  }
 }
 if(clear&&new Set(TV).size===TV.length){TALL={TV,paths,es};break;}
}
if(!TALL)throw Error('full actual global privacy');
const {TV,paths,es}=TALL;let balance=0, probes=0, independent=0;
const alpha=new Set();
for(const x of FX0)alpha.add(x);for(const E of Eall)for(const x of E)alpha.add(x);for(const path of paths)for(const F of path)for(const x of F)alpha.add(x);
for(const e of es){
 const p=e.p, er=E(rr(Sall[e.i],p),p), fr=e.k<0?F0(p):FF(rr(TV[e.k],p),p)[e.j-1], label=labs(er,fr,p), sc=rr(scale,p), cp=cube(sc,p);
 const raw=Eall[e.i].map(x=>rr(x,p)),rawF=e.F.map(x=>rr(x,p));const actual=labs(raw,rawF,p,false,rr(CC,p));
 if(!actual||actual[0]!==mod(label[0]*cp,p)||actual[1]!==mod(label[1]*cube(cp,p),p))throw Error('scaled actual phases');
 probes++;
}
for(let t=0;t<paths.length;t++){
 const i=arr[t].i, L=[FX0,...paths[t]].map(F=>gb(F)-gb(Eall[i])), Z=L.reduce((s,x,i)=>s+(i%2?-x:x),0n);
 if(Z!==0n||new Set(L.map(x=>x<0n?-x:x)).size!==4)throw Error('exact private integer circuit');
 let ds=arr[t].tuple.slice(1).map(x=>x.p);
 for(const p of ds)if(!used.has(p))throw Error('missing actual assigned name'); independent+=ds.length;
 balance++;
}
const report={sources:NUM,privateCircuitsPerSource:SCOUNT,rawRoots:alpha.size,maxDigits:Math.max(...[...alpha].map(x=>String(x).length)),dyad:[PP,2*PP],realIntegerCircuits:balance,literalUnitMixedEdges:probes,globallyPrivateLagPairChecks:es.length*(es.length-1),exclusiveNonseedPhaseCoordinates:independent};
if(typeof console!=='undefined')console.log(JSON.stringify(report));report;
