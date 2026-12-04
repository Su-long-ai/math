#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const P=x=>x**3n, d=([x,y])=>P(x)-P(y), gap=([x,y])=>x-y;
const abs=x=>x<0n?-x:x;
function gcd(a,b){return b?gcd(b,a%b):abs(a);}
function Q(x,y){return x*x+x*y+y*y;}
const [num,den,sub,add,mul,div]=[
 a=>a[0], a=>a[1],
 (a,b)=>rat(a[0]*b[1]-a[1]*b[0],a[1]*b[1]),
 (a,b)=>rat(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),
 (a,b)=>rat(a[0]*b[0],a[1]*b[1]),
 (a,b)=>rat(a[0]*b[1],a[1]*b[0]),
];
function rat(x,y=1n){assert(y);if(y<0n){x=-x;y=-y;}const D=gcd(x,y);return[x/D,y/D];}
const mod=(x,p)=>((x%p)+p)%p;
function inverse(x,p){let y=1n,k=p-2n,u=mod(x,p);assert(u);for(;k;k>>=1n,u=mod(u*u,p))if(k&1n)y=mod(y*u,p);return y;}
const rd=(a,p)=>mod(a[0]*inverse(a[1],p),p);
function phi([x,y],[z,w]){
 const N=(P(z)-P(x))*((x-y)*Q(z,w)-(z-w)*Q(x,y));
 const B=(z-x)*Q(w,y)-(w-y)*Q(z,x);
 return rat(N,B);
}
const zeta=(a,b)=>rat(gap(b)*(d(a)-d(b)),gap(a)-gap(b));
const full=(a,b,c,d)=>sub(add(zeta(a,c),zeta(d,b)),add(zeta(a,b),zeta(d,c)));
const pairW=(a,b,c,d)=>div(mul(phi(a,c),phi(b,d)),phi(c,d));
function conic(U,r){return[(U+r)/2n,(U-r)/2n];}
function verify(p,E,F,p0,expectAlias) {
 const [a,b]=E.map(x=>x.map(BigInt)),[c,e]=F.map(x=>x.map(BigInt)),A=[a,b,c,e].flat();
 for(const q of [p,p0])for(const z of [x=>x,P]) {
   for(const pair of q===p?[c,e]:[a,b])for(const x of pair) {
    assert(mod(z(x),q));
    assert(A.every(y=>x===y||(mod(z(x)-z(y),q)&&mod(z(x)+z(y),q))));
   }
 }
 const T=d(a)-d(b),m0=gap(a)-gap(b),m1=gap(c)-gap(e),r=mod(gap(c),p);
 assert(T===d(c)-d(e)&&T&&mod(T,p)&&mod(T,p0)&&mod(m0,p0)===0n&&mod(m1,p)===0n);
 assert(mod(gap(e),p)===r&&r);
 assert.equal(rd(phi(c,e),p),mod(P(c[0])-P(e[0]),p));
 const H=full(a,b,c,e), W=pairW(a,b,c,e);
 if(!expectAlias){
   assert(mod(gap(a)-gap(c),p)&&mod(gap(b)-gap(e),p)&&mod(m0,p));
   assert(!mod(den(H),p)&&mod(den(H),p*p));
   assert.equal(rd(mul(rat(p),H),p),mod(-r*T*inverse(m1/p,p),p));
 }else assert(mod(gap(a)-gap(c),p)===0n&&gap(a)!==gap(c));
 const C=mod(4n*T*inverse(3n*r,p),p);
 let scalar=0,profile=0,tested=0;
 for(let y=1n;y<p;y++){
  const Y=mod(C*inverse(y,p),p),U=mod((Y+y)*inverse(2n,p),p),V=mod((Y-y)*inverse(2n,p),p);
  const c0=[mod((U+r)*inverse(2n,p),p),mod((U-r)*inverse(2n,p),p)],
        d0=[mod((V+r)*inverse(2n,p),p),mod((V-r)*inverse(2n,p),p)];
  assert(mod(d(c0)-d(d0),p)===mod(T,p));
  let test;try{test=pairW(a.map(x=>mod(x,p)),b.map(x=>mod(x,p)),c0,d0);}catch(_){continue;}
  if(!mod(den(test),p)||!mod(num(test),p)) continue;
  assert.equal(rd(phi(c0,d0),p),mod(P(c0[0])-P(d0[0]),p));
  const h=mod(d(c0),p);
  tested++;
  scalar+= +(rd(test,p)===rd(W,p));
  if(mod(1n+h*h,p))profile+= +(rd(test,p)===mod((1n+h)*inverse(1n+h*h,p),p));
 }
 assert(tested>0&&scalar>0&&scalar<=20&&profile<=20);
 return {p,p0,T,H,W,scalar,profile,tested,r0:gap(a),a,b,c,e};
}
const main=verify(653n,[[39,73],[156,447]],[[327,24],[19,369]],257n,false);
const alias=verify(47n,[[114,68],[135,130]],[[1,2],[54,102]],41n,true);
const trim=v=>{while(v.length>1&&v[v.length-1]===0n)v.pop();return v};
const polAdd=(A,B)=>trim(Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)+(B[i]||0n)));
const polScale=(A,c)=>trim(A.map(x=>x*c));
const polSub=(A,B)=>polAdd(A,polScale(B,-1n));
const polMul=(A,B)=>{let v=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)v[i+j]+=A[i]*B[j];return trim(v);};
const strmul=(...arr)=>arr.reduce((v,w)=>polMul(v,w),[1n]);
const polCube=A=>strmul(A,A,A);
const polQ=(A,B)=>polAdd(polAdd(polMul(A,A),polMul(A,B)),polMul(B,B));
const polDiff=([A,B])=>polSub(polCube(A),polCube(B));
function polPhase([x,y],[z,w]){
 return [polMul(polSub(polCube(z),polCube(x)),polSub(polMul(polSub(x,y),polQ(z,w)),polMul(polSub(z,w),polQ(x,y)))),
         polSub(polMul(polSub(z,x),polQ(w,y)),polMul(polSub(w,y),polQ(z,x)))];
}
function det(M){
 let prev=1n,sgn=1n;M=M.map(r=>r.slice());
 for(let i=0;i<M.length-1;i++){
  let j=i;while(j<M.length&&!M[j][i])j++;
  if(j===M.length)return 0n;
  if(j!==i){[M[i],M[j]]=[M[j],M[i]];sgn=-sgn;}
  const u=M[i][i];
  for(let j=i+1;j<M.length;j++)for(let k=i+1;k<M.length;k++){
   const n=M[j][k]*u-M[j][i]*M[i][k];assert(n%prev===0n);M[j][k]=n/prev;
  }
  prev=u;
 }
 return sgn*M[M.length-1][M.length-1];
}
function resultant(A,B) {
 const a=A.length-1,b=B.length-1,n=a+b,A0=A.slice().reverse(),B0=B.slice().reverse();
 if(!n)return 1n;
 const mat=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<b?(A0[j-i]||0n):(B0[j-(i-b)]||0n)));
 return det(mat);
}
{
 const {p,T,W,r0,a,b,c,e}=alias, D0=[0n,12n*r0],
       C=[[4n*T,6n*r0*r0,3n*r0],[4n*T,-6n*r0*r0,3n*r0]],
       E=[[4n*T,6n*r0*r0,-3n*r0],[4n*T,-6n*r0*r0,-3n*r0]],
       A=a.map(x=>polScale(D0,x)),B=b.map(x=>polScale(D0,x)),
       [Nac,Bac]=polPhase(A,C),[Nbd,Bbd]=polPhase(B,E),V=polSub(polCube(C[0]),polCube(E[0]));
 let poly=polSub(polScale(polMul(Nac,Nbd),den(W)),polScale(strmul(polCube(D0),V,Bac,Bbd),num(W)));
 while(poly.length>1&&poly[0]===0n)poly.shift();
 assert(poly[0]!==0n);
 const U=mod(c[0]+c[1],p),Y=mod(e[0]+e[1],p),lam=mod(U-Y,p);
 assert(lam&&poly.reduceRight((a,x)=>mod(a*lam+x,p),0n)===0n);
 const raw=[...c,...e], proj=[...C,...E].map((T,i)=>resultant(poly,polSub(polScale(D0,raw[i]),T)));
 assert(proj.every(x=>x!==0n&&mod(x,p)===0n));
 alias.projectionDigits=proj.map(x=>abs(x).toString().length);
 alias.polynomialDegree=poly.length-1;
}
for(const e of [main,alias]){
 delete e.a;delete e.b;delete e.c;delete e.e;
 console.log(JSON.stringify(e,(_,v)=>typeof v==='bigint'?String(v):v));
}
