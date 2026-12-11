'use strict';
const assert=require('node:assert/strict');
const mod=(a,p)=>((a%p)+p)%p, inv=(a,p)=>{for(let b=1;b<p;b++)if(mod(a*b,p)===1)return b;throw Error('zero inverse');};
const mB=(a,p)=>((a%p)+p)%p, bPow=(a,n)=>a**BigInt(n);
const cubic=x=>x**3, sum=a=>a.reduce((x,y)=>x+y,0);
const pre=[31,37,43,61,67,73,79,97,103,109,127,139];
const roots=new Map(pre.map(p=>[p,Array.from({length:p},(_,j)=>j).reduce((A,u)=>{A[mod(u**3,p)].push(u);return A;},Array.from({length:p},()=>[]))]));
function directions(X,p){
 const y=X.map(v=>mod(v,p)); if(!y.every(Boolean))return [];
 const iv=inv(y[3]*y[3],p),ans=[];
 for(let ii=0;ii<=p;ii++){
   const a=ii===p?0:1,b=ii===p?1:ii, d=mod(-iv*(y[1]*y[1]*a+y[2]*y[2]*b),p);
   if(mod(y[1]*a*a+y[2]*b*b+y[3]*d*d,p)!==0)continue;
   const fc=mod(a**3+b**3+d**3,p);if(!fc)continue;
   for(const s of roots.get(p)[mod(-inv(fc,p),p)])ans.push([a,b,d].map(l=>mod(s*l,p)));
 }
 return ans;
}
function find(){
 const P=[], map=new Map(),n=45;
 for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++){
   const P0={p:[i,j],w:i**3+j**3};P.push(P0);
   if(!map.has(P0.w))map.set(P0.w,[]);map.get(P0.w).push(P0.p);
 }
 for(const R of P)for(const S of P){
   const A=R.p.concat(S.p),X=R.p.concat(S.p.map(x=>-x)),c=R.w-S.w;
   if(!c||new Set(A).size!==4)continue;
   for(const p of pre){
     if(mod(c,p)||!mod(c,p*p))continue;
     if(X.some(x=>!mod(x,p)))continue;
     if(X.some((x,i)=>X.slice(i+1).some(y=>!mod(x**3+y**3,p))))continue;
     const U=directions(X,p);if(U.length!==6)continue;
     for(const R1 of P)for(const S1 of map.get(R1.w-c)??[]){
       const raw=A.concat(R1.p,S1);
       if(new Set(raw).size!==8||new Set(raw.map(a=>mod(a,p))).size!==8||new Set(raw.map(a=>mod(cubic(a),p))).size!==8)continue;
       const Y=R1.p.concat(S1.map(x=>-x));assert.equal(sum(Y.map(cubic)),c);
       return {X,Y,p,c,U,raw};
     }
   }
 }
 throw Error('no true native mixed cubic-inertia octet');
}
const F=find(), {X,p,c,U}=F, C=BigInt(c), P=BigInt(p), h=6, m=P**BigInt(h), finalDepth=3*h-2;
const I=a=>[mB(BigInt(a),m),0n,0n], Pi=[0n,1n,0n], add=(x,y)=>x.map((a,i)=>mB(a+y[i],m));
function mul(A,B){
 const D=[0n,0n,0n,0n,0n];for(let i=0;i<3;i++)for(let j=0;j<3;j++)D[i+j]+=A[i]*B[j];
 return [D[0]+C*D[3],D[1]+C*D[4],D[2]].map(a=>mB(a,m));
}
const s2=a=>mul(a,a),s3=a=>mul(s2(a),a), rs=A=>A.reduce(add,I(0)), dot=(A,B)=>rs(A.map((a,i)=>mul(a,B[i])));
const Ppi=[I(1)];for(let i=1;i<=finalDepth;i++)Ppi.push(mul(Ppi[i-1],Pi));
const XX=X.slice(1).map(I), AA=XX.map(s2), unit=mod(c/p,p), unitInverse=inv(unit,p);
function vp(a){if(!a)return h;let d=0;while(a%P===0n){a/=P;d++;}return d;}
function val(A){return Math.min(...A.map((a,i)=>3*vp(a)+i));}
function atDigit(A,r){
 assert(val(A)>=r);
 const t=Math.floor(r/3),j=r%3;
 return mod(Number((A[j]/P**BigInt(t))%P)*Number(bPow(BigInt(unitInverse),t)%P),p);
}
function fun(u){
 return [add(dot(AA,u),Ppi[2]),add(dot(XX,u.map(s2)),mul(I(-1),Pi)),add(rs(u.map(s3)),I(1))];
}
function applyJac(z,b){
 const A=[X.slice(1).map(x=>mod(x*x,p)),z.map((v,i)=>mod(2*v*X[i+1],p)),z.map(v=>mod(3*v*v,p))].map((a,i)=>a.concat(b[i]));
 for(let j=0;j<3;j++){
   const l=A.findIndex((a,i)=>i>=j&&a[j]);assert(l>=j);[A[j],A[l]]=[A[l],A[j]];
   const c=inv(A[j][j],p);A[j]=A[j].map(a=>mod(a*c,p));
   for(let k=0;k<3;k++)if(k!==j){const q=A[k][j];A[k]=A[k].map((a,i)=>mod(a-q*A[j][i],p));}
 }
 return A.map(a=>a[3]);
}
let largestV=Infinity;
const sol=U.map(z=>{
 let a=z.map(I);assert(fun(a).every(r=>val(r)>=1));
 for(let r=1;r<finalDepth;r++){
   const b=applyJac(z,fun(a).map(q=>mod(-atDigit(q,r),p)));
   a=a.map((x,i)=>add(x,mul(I(b[i]),Ppi[r])));
   assert(fun(a).every(q=>val(q)>=r+1));
 }
 const v=X.map((x,i)=>i===0?I(x):add(I(x),mul(Pi,a[i-1])));
 const X0=X.map(I);
 const checks=[rs(v.map(s3)),dot(X0,v.map(s2)),dot(X0.map(s2),v)];
 largestV=Math.min(largestV,...checks.map(val));assert(checks.every(x=>val(x)>=finalDepth));
 return a;
});
function cubeUnit(){
 let z=Array.from({length:p},(_,a)=>BigInt(a)).find(a=>a!==1n&&mB(a*a+a+1n,P)===0n);assert(z);
 for(let i=1;i<h;i++){
   const pp=P**BigInt(i), zz=z;
   for(let j=0;j<p;j++){
     z=zz+BigInt(j)*pp;if(mB(z*z+z+1n,pp*P)===0n)break;
   }
 }
 assert.equal(mB(z*z+z+1n,m),0n);return z;
}
const zeta=cubeUnit(), ZP=Number(zeta%P);
function autos(a){return [a[0],mB(a[1]*zeta,m),mB(a[2]*zeta*zeta,m)];}
const perm=U.map((z,i)=>{
 const k=U.findIndex(w=>w.every((a,j)=>a===mod(z[j]*ZP,p)));assert(k>=0&&k!==i);
 const transformed=sol[i].map(a=>mul(I(zeta),autos(a)));
 for(let j=0;j<3;j++)assert(val(add(transformed[j],mul(sol[k][j],I(-1))))>=finalDepth);
 return k;
});
const cycles=[],seen=new Set();
for(let i=0;i<6;i++){if(seen.has(i))continue;let j=i;const s=[];while(!seen.has(j)){seen.add(j);s.push(j);j=perm[j];}cycles.push(s);}
assert.deepEqual(cycles.map(s=>s.length),[3,3]);
console.log(JSON.stringify({...F,localEulerCubicPolynomial:'pi^3='+c,tameRootModP:ZP,depthUniformizer:finalDepth,verifiedPolarPrecision:largestV,cycles,finiteOnly:true}));
