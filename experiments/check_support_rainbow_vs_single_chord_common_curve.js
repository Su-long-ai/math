"use strict";
// Exact integer fixtures, with bounded loops; no dependencies.
const nonpure=(()=>{

const M=(x,p)=>(x%p+p)%p;
const B=10,p=101,kap=-1;
const F=x=>x**3+kap*x;
const E=(x,y)=>x*x+x*y+y*y+kap;
const row=s=>[s+B*B,B*s-1,B*s+1,s-B*B];
const T=A=>F(A[0])+F(A[1])-F(A[2])-F(A[3]);
const J=A=>F(A[0])+F(A[1]);
const t=T(row(150));
const sq=(x,p)=>Number(BigInt(x)**2n%BigInt(p));
const primes=n=>{let a=Math.abs(n),L=[];for(let d=2;d*d<=a;d++)if(a%d===0){L.push(d);while(a%d===0)a/=d;}if(a>1)L.push(a);return L;};
const clean=(L,p)=>new Set(L.map(x=>sq(x,p))).size===L.length
 && new Set(L.map(x=>sq(F(x),p))).size===L.length;
function live(A,B,p){
 const f=x=>M(F(x),p), e=(x,y)=>M(E(x,y),p);
 function port(x,y,a,v){
 const j=M(x-y,p),q=M(a-v,p),h=M(j-q,p),r=M(a-x,p),s=M(v-y,p),G=M(f(x)-f(y),p),D=M(f(a)-f(v),p),U=M(f(a)-f(x),p),V=M(f(v)-f(y),p);
 return [j,q,h,r,s,G,D,M(G-D,p),U,V,M(j*j*e(a,v)-G*q,p),M(r*e(v,y)-s*e(a,x),p)].every(Boolean);
 }
 const [x,u,y,v]=A,[a,w,b,z]=B;
 return port(x,y,a,b)&&port(u,v,w,z)&&port(x,a,y,b)&&port(u,w,v,z);
}
function qmark(a,b){
 let h=J(a)-J(b); if(h%p===0||!live(a,b,p))return [];
 return primes(h).filter(q=>q>53&&q<5000&&q!==p&&t%q!==0&&clean(a.concat(b),q)&&live(a,b,q));
}
const A=[];
for(let s=101;s<=1100;s++){let x=row(s);if(clean(x,p))A.push({s,x});}
const ext=new Map;
function qs(a,b){let k=a.s+":"+b.s;if(!ext.has(k))ext.set(k,qmark(a.x,b.x));return ext.get(k);}
const diffs=A=>A.map(x=>F(x)).flatMap((a,i,A)=>A.filter((_,j)=>i!==j).map(b=>a-b));
function noUniversal(T){
 let A=T.map(diffs),C=new Set(A[0].flatMap(x=>A[1].map(y=>x+y)));
 return !A[2].some(a=>A[3].some(b=>C.has(-a-b)));
}
let total=0, result;
outer:for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
 if(!clean([...A[i].x,...A[j].x],p))continue;
 const I=qs(A[i],A[j]); if(!I.length)continue;
 for(let k=j+1;k<A.length;k++){
  if(!clean([...A[i].x,...A[j].x,...A[k].x],p))continue;
  const K=qs(A[k],A[j]); if(!K.length)continue;
  for(let z=k+1;z<A.length;z++){
   const L=[A[i],A[j],A[k],A[z]],W=L.map(a=>a.x),w=W.flat();
   if(new Set(w).size!==16||!clean(w,p))continue;
   const J=qs(A[k],A[z]), H=qs(A[i],A[z]); if(!J.length||!H.length)continue;
   let marks=null;const wQ=[I,K,J,H];
   for(let p of I)for(let q of K)for(let r of J)for(let s of H)if(new Set([p,q,r,s]).size===4&&Math.max(p,q,r,s)<=8*Math.min(p,q,r,s))marks=[p,q,r,s];
   if(!marks)continue;
   total++;
   if(!noUniversal(W))continue;
   const jv=W.map(x=>F(x[0])+F(x[1])),h=[jv[0]-jv[1],jv[2]-jv[1],jv[2]-jv[3],jv[0]-jv[3]];
   const g=[F(W[0][0])-F(W[1][0]),F(W[2][0])-F(W[1][0]),F(W[2][0])-F(W[3][0]),F(W[0][0])-F(W[3][0])];
   result={p,t,S:L.map(a=>a.s),W,J:jv,q:marks,h,g,slotSigns:g[0]-g[1]+g[2]-g[3],possibleTests:12**4,calc:[I,K,J,H],total};break outer;
  }
 }
}

if(!result)throw Error('no true rainbow data');
const [q1,q2,q3,q4]=result.q,[s0,s1,s2,s3]=result.S;
let alt=null;
function CRT(mod,rr) {
 let v=0n,step=1n;
 for(let i=0;i<mod.length;i++){const p=BigInt(mod[i]),r=BigInt(rr[i]);while(v%p!==r)v+=step;step*=p;}
 return v||step;
}
function bgamma(S,T){const f=x=>x*x*x-x;return f(S+100n)-f(T+100n);}
const oldGamma=[bgamma(BigInt(s0),BigInt(s1)),bgamma(BigInt(s2),BigInt(s1)),bgamma(BigInt(s2),BigInt(s3)),bgamma(BigInt(s0),BigInt(s3))];
for(let a=1;a<q1&&!alt;a++)for(let b=1;b<q1&&!alt;b++){
 const A=row(a),B=row(b);
 if(M(J(A)-J(B),q1)||!clean(A.concat(B),q1)||!live(A,B,q1)||M(F(A[0])-F(B[0])-result.g[0],q1)===0)continue;
 const u=CRT([p,q4,q1],[M(s0,p),M(s0,q4),a]);const v=CRT([p,q2,q1],[M(s1,p),M(s1,q2),b]);
 const lambda=[u,v,BigInt(s2),BigInt(s3)];
 const BQ=lambda.map(s=>[s+100n,10n*s-1n,10n*s+1n,s-100n]);
 if(new Set(BQ.flat()).size!==16||BQ.flat().some(x=>x<=0n))continue;
 const P=x=>x*x*x-x, TZ=A=>P(A[0])+P(A[1])-P(A[2])-P(A[3]),JZ=A=>P(A[0])+P(A[1]);
 const tt=BQ.map(TZ), jj=BQ.map(JZ), hh=[jj[0]-jj[1],jj[2]-jj[1],jj[2]-jj[3],jj[0]-jj[3]];
 if(!tt.every(t=>t===BigInt(result.t))||!hh.every((h,i)=>h!==0n&&h%BigInt(result.q[i])===0n&&h%BigInt(p)!==0n))continue;
 const gg=[bgamma(u,v),bgamma(lambda[2],v),bgamma(lambda[2],lambda[3]),bgamma(u,lambda[3])];
 const sig=[1,-1,1,-1], norm=(a,p)=>Number((a%BigInt(p)+BigInt(p))%BigInt(p));
 const choose=gs=>CRT(result.q,gs.map((g,i)=>norm(BigInt(sig[i])*g,result.q[i])));
 // a fixed target wrong datum cannot be repaired by relabeling a CRT least representative.
 const oldb=choose(oldGamma),newb=choose(gg);
 if(oldb===newb)continue;
 if(!clean(BQ.flat().map(x=>norm(x,p)),p))throw Error('did not preserve old native masks');
 const els=[[0,1],[2,1],[2,3],[0,3]];
 if(!els.every(([i,j],k)=>{
    const q=result.q[k],X=BQ[i].map(x=>norm(x,q)),Y=BQ[j].map(x=>norm(x,q));
    return clean(X.concat(Y),q)&&live(X,Y,q);
 }))throw Error('alt lost an old q mask');
 alt={S:lambda.map(String),roots:BQ.map(A=>A.map(String)),q:result.q,h:hh.map(String),p,t:tt[0].toString(),oldCRT:String(oldb),newCRT:String(newb),g:gg.map(String),signs:sig};
}
if(!alt)throw Error('no equal p,q-vector alternative CRT bias');
const All=result.W.flat();
if(result.h.some(h=>All.some(x=>All.some(y=>F(x)-F(y)===h))))throw Error('genuine binary h accidentally equals available individual chord score');

const sums=new Map, group=[];let K=0;
for(let i=0;i<16;i++)for(let j=i+1;j<16;j++)for(let k=j+1;k<16;k++)for(let z=k+1;z<16;z++){
 const v=[i,j,k,z],ms=v.reduce((a,i)=>a|(1<<i),0), h=v.reduce((a,i)=>a+F(All[i]),0);
 for(let b of (sums.get(h)||[]))if(!(b.ms&ms)){
   let coeff=Array(16).fill(0);for(let i of v)coeff[i]=1;for(let i of b.v)coeff[i]=-1;
   let stem=[0,1,2,3].map(j=>coeff.slice(4*j,4*j+4));
   const classical=stem.every(([a,b,c,d])=>b===a&&c===-a&&d===-a)&&stem.reduce((s,a)=>s+a[0],0)===0;
   if(!classical)group.push({v,other:b.v});
   K++;
 }
 if(!sums.has(h))sums.set(h,[]);sums.get(h).push({v,ms});
}

function keepCRT(S,i,pivot,u){
 const [Q1,Q2,Q3,Q4]=result.q;
 const other=[Q1,Q2,Q2,Q3][i];
 return CRT([result.p,other,pivot],[M(S[i],result.p),M(S[i],other),u]);
}
const rr=result.q[3];
const sa=keepCRT(result.S,0,rr,134),sb=keepCRT(result.S,3,rr,374);
const ss=[sa,BigInt(s1),BigInt(s2),sb],RRows=ss.map(s=>[s+100n,10n*s-1n,10n*s+1n,s-100n]);
const f=x=>x*x*x-x, jj=RRows.map(A=>f(A[0])+f(A[1]));
const es=[[0,1],[2,1],[2,3],[0,3]];
const HH=es.map(([i,j])=>jj[i]-jj[j]);
const GG=es.map(([i,j])=>bgamma(ss[i],ss[j]));
const sf=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
if(!clean(RRows.flat().map(x=>sf(x,p)),p)||new Set(RRows.flat()).size!==16
 || !es.every(([i,j],l)=> {
   const q=result.q[l],A=RRows[i].map(x=>sf(x,q)),B=RRows[j].map(x=>sf(x,q));
   return HH[l]%BigInt(q)===0n&&HH[l]%BigInt(p)!==0n&&clean(A.concat(B),q)&&live(A,B,q);
 }))throw Error('failed singular induced CRT fixture');
const aa=sf(GG[3],rr);
if(aa!==167||M(27*aa*aa-16,rr)!==0)throw Error('failed induced singular E_b');
const bb=CRT(result.q,GG.map((x,i)=>sf(BigInt([1,-1,1,-1][i])*x,result.q[i])));
return {result,alt,eightSupport:{K,nonclassical:group.length,some:group.slice(0,5)},singular:{S:ss.map(String),at:rr,gammaResidue:aa,bCRT:String(bb),h:HH.map(String)}};

})();
const pure=(()=>{
const M=(x,p)=>(x%p+p)%p;
const p=4397,kap=0;
const F=x=>x**3+kap*x;
const E=(x,y)=>x*x+x*y+y*y+kap;

const T=A=>F(A[0])+F(A[1])-F(A[2])-F(A[3]);
const J=A=>F(A[0])+F(A[1]);
const t=64723840;
const sq=(x,p)=>Number(BigInt(x)**2n%BigInt(p));
const primes=n=>{let a=Math.abs(n),L=[];for(let d=2;d*d<=a;d++)if(a%d===0){L.push(d);while(a%d===0)a/=d;}if(a>1)L.push(a);return L;};
const clean=(L,p)=>new Set(L.map(x=>sq(x,p))).size===L.length
 && new Set(L.map(x=>sq(F(x),p))).size===L.length;
function live(A,B,p){
 const f=x=>M(F(x),p), e=(x,y)=>M(E(x,y),p);
 function port(x,y,a,v){
 const j=M(x-y,p),q=M(a-v,p),h=M(j-q,p),r=M(a-x,p),s=M(v-y,p),G=M(f(x)-f(y),p),D=M(f(a)-f(v),p),U=M(f(a)-f(x),p),V=M(f(v)-f(y),p);
 return [j,q,h,r,s,G,D,M(G-D,p),U,V,M(j*j*e(a,v)-G*q,p),M(r*e(v,y)-s*e(a,x),p)].every(Boolean);
 }
 const [x,u,y,v]=A,[a,w,b,z]=B;
 return port(x,y,a,b)&&port(u,v,w,z)&&port(x,a,y,b)&&port(u,w,v,z);
}
function qmark(a,b){
 let h=J(a)-J(b); if(h%p===0||!live(a,b,p))return [];
 return primes(h).filter(q=>q>600&&q<25000&&q!==p&&t%q!==0&&clean(a.concat(b),q)&&live(a,b,q));
}

const scores=new Map,M0=700;
for(let x=1;x<=M0;x++)for(let y=x+1;y<=M0;y++){let J=F(x)+F(y);
 if(!scores.has(J))scores.set(J,[]);scores.get(J).push([x,y]);}
const pool=[];
for(let [J,A] of scores){let B=scores.get(J-t);if(!B)continue;
 for(let a of A)for(let b of B)if(new Set(a.concat(b)).size===4&&clean(a.concat(b),p)){ const X=a.concat(b);pool.push(X);}}
const cache=new Map,d=X=>X[0]+X[1]-X[2]-X[3];
function qf(i,j){const k=i+":"+j;if(!cache.has(k))cache.set(k,qmark(pool[i],pool[j]));return cache.get(k);}
let hit;
outer:for(let i=0;i<Math.min(pool.length,100);i++)for(let j=i+1;j<Math.min(pool.length,200);j++){
 if(d(pool[i])===d(pool[j])||!clean(pool[i].concat(pool[j]),p))continue;const a=qf(i,j);if(!a.length)continue;
 for(let k=j+1;k<Math.min(pool.length,300);k++) {
  if(!clean(pool[i].concat(pool[j],pool[k]),p)||d(pool[k])===d(pool[j]))continue;const b=qf(k,j);if(!b.length)continue;
  for(let l=k+1;l<pool.length;l++){
   const A=[i,j,k,l].map(i=>pool[i]);if(new Set(A.flat()).size!==16||!clean(A.flat(),p)||d(A[2])===d(A[3])||d(A[0])===d(A[3]))continue;
   const c=qf(k,l),d0=qf(i,l);if(!c.length||!d0.length)continue;
   let Q;for(let q0 of a)for(let q1 of b)for(let q2 of c)for(let q3 of d0)if(new Set([q0,q1,q2,q3]).size===4&&Math.max(q0,q1,q2,q3)<=8*Math.min(q0,q1,q2,q3))Q=[q0,q1,q2,q3];
   if(!Q)continue;const V=A.map(J), h=[V[0]-V[1],V[2]-V[1],V[2]-V[3],V[0]-V[3]],L=A.map(d);
   hit={A,Q,h,p,t,degree:pool.length,L,gaps:[L[0]-L[1],L[2]-L[1],L[2]-L[3],L[0]-L[3]]};break outer;
  }
 }
}
return hit;

})();
if (!pure || pure.gaps.some(d=>!d)) throw Error("No pure nonshort true rainbow fixture");
if (nonpure.eightSupport.K!==6||nonpure.eightSupport.nonclassical!==0) throw Error("unexpected exact private eight-root support");
if (nonpure.result.slotSigns!==0) throw Error("slot telescoping sanity check");
console.log(JSON.stringify({nonpure,pure}));
