'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>(x%p+p)%p;
const F=(x,k)=>x*x*x+k*x;
const s=[1,-1,-1], t=[1,1,-1], N=49; // p>=7 >= sqrt(N)
const roots=Array.from({length:N},(_,i)=>1+i);
const loop=(L,fn)=>{for(const x of L)for(const y of L)for(const z of L)fn([x,y,z]);};
const stamp=x=>x.join(',');
const eval3=(x,sign,k)=>sign.reduce((a,b,i)=>a+b*F(x[i],k),0);
const vec=(x,p)=>x.map(v=>mod(v,p));
const mul=(B,x,b,p)=>B.map((row,i)=>mod(b[i]+row.reduce((v,a,j)=>v+a*x[j],0),p));
const diagonal=d=>d.map((v,i)=>d.map((w,j)=>i===j?v:0));
function getBooks(p,k,a,b){
 const X=new Map(),Y=new Map(), byX=new Map(), byY=new Map();
 function rec(x,sign,anchor,side,book,cells){
   const q=anchor+eval3(x,sign,k), z=stamp(vec(x,p));
   if(!cells.has(z))cells.set(z,[0,0]); const T=cells.get(z); T[0]++;
   if(q!==0)T[1]++;
   if(q===0||mod(q,p)!==0||new Set(x).size!==3||x.includes(a)||x.includes(b))return;
   const key=side*q;
   if(!book.has(key))book.set(key,[]);book.get(key).push(x);
 }
 loop(roots,x=>{rec(x,s,F(a,k),1,X,byX);rec(x,t,-F(b,k),-1,Y,byY);});
 let tested=0;
 for(const book of [byX,byY])for(const [all,nz] of book.values()){
   if(!nz)continue;
   assert(all<=216*nz); tested++;
 }
 return {X,Y,tested};
}
function physical(p,k,a,b,code,book){
  for(const [lag,L] of book.X){
   const R=book.Y.get(lag); if(!R)continue;
   for(const Y of R)for(const X of L){
    if(new Set([a,b,...X,...Y]).size!==8)continue;
    if([...X,...Y].some(x=>mod(3*x*x+k,p)===0))continue;
    if(code&&stamp(code(Y))!==stamp(vec(X,p)))continue;
    assert.equal(F(a,k)+eval3(X,s,k),lag);
    assert.equal(-F(b,k)+eval3(Y,t,k),-lag);
    assert(lag!==0&&mod(lag,p)===0);
    return {X,Y,lag};
   }
  }
  assert.fail('missing all-private native physical octet '+[p,k,a,b]);
}
function checkEq(p,k,a,b,B,offset,lambda,isProper){
 const R=Array.from({length:p},(_,i)=>i), comp=[];
 let prop=true;
 loop(R,Y=>{
  const X=mul(B,Y,offset,p), a0=mod(F(a,k)+eval3(X,s,k),p), b0=mod(-F(b,k)+eval3(Y,t,k),p);
  prop=prop&&a0===mod(lambda*b0,p);
  if(a0===0&&b0===0)comp.push([X,Y]);
 });
 assert.equal(prop,isProper);
 assert(comp.length>0);
 return comp.length;
}
// The split pure case is not a rational-signed gauge: out of three
// different cubic roots of unity at least two nonrational lifts are used.
const P=7,A=1,B=2, ratio=4, rootsUnity=[2,4,1], off=[0,0,0];
const pureMu=s.map((si,i)=>mod(-si*t[i]*ratio*rootsUnity[i],P));
assert(pureMu[0]!==mod(-s[0]*t[0]*ratio,P));
const pureB=diagonal(pureMu),pureCode=y=>mul(pureB,y,off,P);
const pureBook=getBooks(P,0,A,B),pure=physical(P,0,A,B,pureCode,pureBook);
const pureSurface=checkEq(P,0,A,B,pureB,off,mod(-(ratio**3),P),true);
const C=2,D=12, nonpureB=diagonal(s.map((x,i)=>x*t[i])), nonpureCode=y=>mul(nonpureB,y,off,P);
const nonpureBook=getBooks(P,1,C,D),nonpure=physical(P,1,C,D,nonpureCode,nonpureBook);
const nonpureSurface=checkEq(P,1,C,D,nonpureB,off,1,true);
assert(F(C,1)+F(D,1)!==0&&mod(F(C,1)+F(D,1),P)===0);
const shear=[[1,1,0],[0,1,0],[0,0,1]];
const z=mul(shear,nonpure.Y,off,P), trOff=nonpure.X.map((x,i)=>mod(x-z[i],P));
assert.equal(stamp(mul(shear,nonpure.Y,trOff,P)),stamp(vec(nonpure.X,P)));
const transverse=checkEq(P,1,C,D,shear,trOff,1,false);
for(let lam=1;lam<P;++lam){
 let witness=false;
 loop(Array.from({length:P},(_,i)=>i),Y=>{
   const X=mul(shear,Y,trOff,P);
   if(mod(F(C,1)+eval3(X,s,1)-lam*(-F(D,1)+eval3(Y,t,1)),P))witness=true;
 });
 assert(witness);
}
const zeroB=diagonal(s.map((x,i)=>mod(-2*x*t[i],P)));
const zeroBook=getBooks(P,0,7,14),zero=physical(P,0,7,14,y=>mul(zeroB,y,off,P),zeroBook);
const zeroSurface=checkEq(P,0,7,14,zeroB,off,mod(-(2**3),P),true);
// A distinct proportional scalar is permissible when both pivot residues are zero.
const zeroB2=diagonal(s.map((x,i)=>mod(x*t[i],P)));
assert.equal(checkEq(P,0,7,14,zeroB2,off,1,true),zeroSurface);
console.log(JSON.stringify({pure,nonpure,zero,pureSurface,nonpureSurface,zeroSurface,transverse,liveAnchorResidueCounts:pureBook.tested+nonpureBook.tested+zeroBook.tested}));
