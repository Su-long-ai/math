#!/usr/bin/env node
"use strict";
const ok=(a,s)=>{if(!a)throw Error(s)};
const mod=(x,p)=>(x%p+p)%p,abs=x=>x<0n?-x:x;
const pi=[0,2,1,3];
function data(x,k){
 const [A,B,t,T]=x,[a,b,c,e]=[(1n+t*t)*A,(1n+t*t)*B,(1n-t*t)*A-2n*t*B,2n*t*A+(1n-t*t)*B];
 ok(a*a+b*b===c*c+e*e,"integer rotating norm");
 const U=[T+a,T-a,T+b,T-b],V=[T+c,T-c,T+e,T-e];
 const h=U.map((u,j)=>{const v=V[pi[j]];return (j===1||j===2)?v-u:u-v});
 const H=U.map((u,j)=>{const v=V[pi[j]];return u*u+u*v+v*v+k});
 const g=h.map((q,i)=>q*H[i]);
 const d=(i,j)=>h[j]*H[i]-h[i]*H[j];
 const r=(i,j,u,v)=>d(i,j)*d(u,v)-(g[i]-g[j])*(g[u]-g[v]);
 const R=[r(0,1,2,3),r(0,2,1,3),r(0,3,1,2)];
 const s=g[0]-g[1],t0=g[0]-g[2],P=g[0]+g[3];
 ok(s===g[2]-g[3]&&t0===g[1]-g[3]&&P===g[1]+g[2],"actual scalar and both recuts");
 ok(R[2]===R[1]-R[0],"true physical Plucker");
 const pairs=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2]].map(([i,j])=>[d(i,j),g[i]-g[j]]);
 return {raw:U.concat(V),g,R,levels:[s,t0,P],pairs,T};
}
function live(x,k,p){
 const u=data(x,k),f=z=>z*z*z+k*z,signed=z=>z.concat(z.map(w=>-w)).map(w=>mod(w,p));
 ok(new Set(signed(u.raw)).size===16&&new Set(signed(u.raw.map(f))).size===16,"actual raw/cubic signed privacy");
 ok(u.g.every(w=>w%p)&&new Set(u.g.map(w=>mod(w,p))).size===4&&u.levels.every(w=>w%p),"unit original scores");
 ok(u.pairs.every(([a,b])=>a%p&&b%p&&(a*a-b*b)%p),"no ± pivots");
 ok([0,2,4].every(j=>(u.pairs[j][0]+u.pairs[j+1][0])%p),"the other affine branch is live");
 return u;
}
function jac(x,k,p){const f=data(x,k).R;return [2,3].map(j=>{const y=x.slice();y[j]+=p;return data(y,k).R.slice(0,2).map((u,o)=>{
 ok((u-f[o])%p===0n,"derivative without rounding");return mod((u-f[o])/p,p);});});}
function inv(x,p){let a=mod(x,p),b=p,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v];}ok(a===1n,"unit inverse");return mod(u,p);}
function lift(x,k,p,m,target,check){
 x=x.slice();const [[a,c],[b,d]]=jac(x,k,p),det=mod(a*d-b*c,p),id=inv(det,p);
 ok(det===check&&live(x,k,p).R.every(r=>r%p===0n),"actual tabulated full-rank seed");
 let q=p;for(let j=1;j<m;j++){
  const u=data(x,k).R;
  ok((target[0]-u[0])%q===0n&&(target[1]-u[1])%q===0n,"valid previous Hensel digit");
  const v=mod((target[0]-u[0])/q,p),w=mod((target[1]-u[1])/q,p);
  x[2]+=q*mod(id*(d*v-b*w),p);x[3]+=q*mod(id*(a*w-c*v),p);q*=p;
 }
 const R=live(x,k,p).R;
 ok(mod(R[0]-target[0],q)===0n&&mod(R[1]-target[1],q)===0n,"actual two independent target congruences");
 return {x,q};
}
function crt(x,y,p,q){return x+p*mod((y-x)*inv(mod(p,q),q),q)}
function v(x,p){ok(x!==0n,"positive integral valuation of nonzero integer");let j=0;while(x%p===0n){x/=p;j++;}return j}
const det3=([a,b,c])=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);

const sig=j=>j<4?1n:-1n;
function tv(x,w){
 let v=w.map(z=>z*x[7]**2n);v.push(w.reduce((a,z,j)=>a+sig(j)*x[j]**2n*z,0n));return v;
}
const form=(x,v,e)=>v.reduce((a,z,j)=>a+sig(j)*(e===2?x[j]:1n)*z**BigInt(e),0n);
const q=(x,w)=>form(x,tv(x,w),2),c=(x,w)=>form(x,tv(x,w),3);

const ss=[[59n,[1n,14n,52n,42n],16n,[2n,2n,1n,1n,0n,0n,0n],11n,16n],
 [71n,[1n,7n,43n,5n],15n,[2n,2n,1n,0n,0n,0n,0n],69n,57n],
 [83n,[1n,10n,39n,25n],9n,[2n,3n,2n,0n,0n,0n,0n],74n,36n]];
function qLift(x,w0,p,J,m){
 let w=w0.slice(),q0=p;ok(q(x,w)%p===0n&&c(x,w)%p!==0n,"tangent native seed");
 const y=w.slice();y[0]+=p;
 const der=mod((q(x,y)-q(x,w))/p,p);ok(der===J,"verified transverse tangent direction");
 const id=inv(der,p);
 for(let j=1;j<m;j++){
  ok(q(x,w)%q0===0n,"previous tangent digit");
  w[0]+=q0*mod(-id*q(x,w)/q0,p);q0*=p;
 }
 ok(q(x,w)%q0===0n&&c(x,w)%p!==0n,"same registered tangent fibre");
 return {w,q0};
}
function allSums(x){let m=[0n],seen=new Set([0n]);for(const a of x){const n=m.map(y=>y+a);for(const y of n)if(seen.has(y))return false;else seen.add(y);m=m.concat(n);}return true}
function rawReciprocal(x){
 const f=z=>z*z*z;ok(x.reduce((a,z,j)=>a+sig(j)*f(z),0n)===0n,"actual scalar equation after tangent");
 const U=x.slice(0,4),V=x.slice(4),h=U.map((u,j)=>{let v=V[pi[j]];return (j===1||j===2)?v-u:u-v});
 const H=U.map((u,j)=>{let v=V[pi[j]];return u*u+u*v+v*v;});
 const G=h.map((u,j)=>u*H[j]), d=(i,j)=>h[j]*H[i]-h[i]*H[j],r=(i,j,k,l)=>d(i,j)*d(k,l)-(G[i]-G[j])*(G[k]-G[l]);
 const R=[r(0,1,2,3),r(0,2,1,3),r(0,3,1,2)];
 ok(R[0]-R[1]+R[2]===0n,"all original recuts in the deformed stock");return R;
}
let rng=37931;const next=()=>{rng=Math.imul(1664525,rng)+1013904223|0;return rng>>>0;};
let totalTrials=0;
for(const e of [1,4,9,19]){
 const val=[[e,e,e+1],[e+1,e+1,e+2],[e,e+1,e]],m=e+3;
 let X=[0n,0n,0n,0n],M=1n;
 for(let i=0;i<3;i++){const [p,x,J]=ss[i],a=p**BigInt(val[i][0]),b=i<2?a+p**BigInt(val[i][2]):p**BigInt(val[i][1]);
  const out=lift(x,0n,p,m,[a,b],J);X=X.map((z,j)=>crt(z,out.x[j],M,out.q));M*=out.q;
 }
 const old=data(X,0n);const mx=old.raw.reduce((a,z)=>abs(z-X[3])>a?abs(z-X[3]):a,0n);
 X[3]+=M*(3n*mx/M+1n);const x0=data(X,0n).raw;
 let w0=Array(7).fill(0n),current=1n;
 for(const [p,_,__,w,J,C] of ss){
  ok(mod(c(x0,w),p)===C,"exact tabulated cubic tangent unit");
  const lift=qLift(x0,w,p,J,m);w0=w0.map((z,i)=>crt(z,lift.w[i],current,lift.q0));current*=lift.q0;
 }
 ok(current===M&&q(x0,w0)%M===0n,"combined actual tangent");
 let got=false,trials=0;
 for(;trials<50000&&!got;trials++){
  const w=w0.map(z=>z+M*BigInt((next()%2049)-1024));
  const V=tv(x0,w),Q=q(x0,w),C=c(x0,w);
  ok(V.reduce((acc,z,j)=>acc+sig(j)*x0[j]**2n*z,0n)===0n,"exact raw tangent hyperplane");
  if(!Q||!C)continue;
  const Y=x0.map((z,j)=>(C>0n?1n:-1n)*(z*C-3n*Q*V[j]));
  if(Y.some(x=>x<=0n)||!allSums(Y))continue;
  const multiplier=inv(abs(C),M),raw=Y.map(a=>a*multiplier);
  ok(raw.every((a,j)=>a%M===x0[j]%M),"same all prime-power raw digits");
  ok(allSums(raw),"all 256 true ordinary subset sums distinct");
  const R=rawReciprocal(raw),mat=ss.map(([p])=>R.map(a=>v(a,p)));
  ok(JSON.stringify(mat)===JSON.stringify(val)&&det3(mat)===1,"actual joint primitive lattice survives tangent deformation");
  console.log("PASS shared depth",e,"trial",trials,"CRT modulus decimal digits",M.toString().length,"raw max digits",Math.max(...raw.map(x=>x.toString().length)));
  got=true;
 }
 totalTrials+=trials;ok(got,"positive exact integer escaped every ordinary alias");
}
console.log("PASS four actual full-alias-free scalar records, each with 256 subset sums; trials",totalTrials);
