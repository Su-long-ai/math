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
const fixtures=[
 [0n,[[59n,[1n,14n,52n,42n],16n],[71n,[1n,7n,43n,5n],15n],[83n,[1n,10n,39n,25n],9n]]],
 [2n,[[47n,[1n,14n,3n,13n],44n],[59n,[1n,6n,13n,9n],48n],[67n,[1n,19n,25n,37n],38n]]],
];
let count=0,digits=0,maxHeight=0,maxR=0;
for(const [k,ss] of fixtures)for(const depth of [1,3,8,13,19]){
 const targetRows=[[depth,depth,depth+1],[depth+1,depth+1,depth+2],[depth,depth+1,depth]];
 const parts=ss.map(([p,x,delta],i)=>{const u=p**BigInt(targetRows[i][0]);
  const t=i<2?u+p**BigInt(targetRows[i][2]):p**BigInt(targetRows[i][1]);
  digits+=depth+2;return lift(x,k,p,depth+3,[u,t],delta);
 });
 let Q=1n,Z=[0n,0n,0n,0n];for(const {x,q} of parts){Z=Z.map((z,i)=>crt(z,x[i],Q,q));Q*=q;}
 const current=data(Z,k), min=current.raw.reduce((a,b)=>a<b?a:b);
 if(min<=0n)Z[3]+=Q*(abs(min)/Q+1n);
 const D=data(Z,k);ok(D.raw.every(x=>x>0n&&x<10n*Q**3n)&&new Set(D.raw).size===8,"actual eight positive distinct roots with height cap");
 const mat=ss.map(([p])=>{live(Z,k,p);return D.R.map(y=>v(y,p));});
 ok(JSON.stringify(mat)===JSON.stringify(targetRows)&&det3(mat)===1,"actual primitive valuation lattice, all at prescribed shared depth");
 maxHeight=Math.max(maxHeight,...D.raw.map(z=>z.toString().length));
 maxR=Math.max(maxR,...D.R.map(z=>abs(z).toString().length));
 count++;console.log("PASS cubic",k.toString(),"shared depth",depth,"actual valuation rows",JSON.stringify(mat));
}
ok(count===10&&digits>300,"all actual cases");
console.log("PASS final actual CRT records",count,"two-axis Hensel steps",digits,"root decimal height digits",maxHeight,"raw-reciprocal numerator digits",maxR);
