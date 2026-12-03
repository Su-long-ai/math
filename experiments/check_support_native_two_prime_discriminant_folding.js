"use strict";
const rp=23,rm=31,R=rp*rm;
const mod=(x,r)=>(x%r+r)%r,p=x=>x*x*x-x;
function assert(v,s){if(!v)throw Error(s)}
function chi(x,r){x=mod(x,r);if(!x)return 0;for(let i=1;i<r;i++)if(i*i%r===x)return 1;return -1}
const result=(x,y,a,b,r)=>chi(mod(-3,r)*mod(x-a,r)*mod(x-b,r)*mod(y-a,r)*mod(y-b,r),r);
const groups=new Map;
let n=0,occupied=0;
for(let s=130;s<130+3*R;s++){
 const [x,u,y,v]=[s+100,10*s-1,10*s+1,s-100];
 assert(new Set([x,u,y,v]).size===4,"exact slot privacy");
 const J=p(x)+p(u),t=J-p(y)-p(v);
 assert(t===1999800,"same exact carry");
 const C=mod(J,rp),D=mod(J-t,rm),A=mod(x+u,rp),B=mod(y+v,rm);
 if(!C||!D||!A||!B||!mod(x-u,rp)||!mod(y-v,rm))continue;
 const key=JSON.stringify([C,D]);
 if(!groups.has(key))groups.set(key,[]);
 groups.get(key).push({x,u,y,v,A,B,J,w:1+s%7});
 n++;
}
function trace(bank,kernel){
 let out=0;
 for(const i of bank)for(const j of bank){
   let inn=0;for(const z of bank)inn+=z.w*kernel(i,z)*kernel(j,z);
   out+=i.w*j.w*inn*inn;
 }return out;
}
function W(S,s,C,r){return mod(S*S*s*s*(S*S+s*s-S*s-3)-C*S*s*(S+s)+C*C,r)}
const a=(U,V,C,r)=>U===V?0:chi(-3*W(U,V,C,r),r);
let actual=0,folded=0,pairs=0;
for(const [key,group] of groups){
 const [C,D]=JSON.parse(key);
 const types=new Map;
 for(const g of group){
  const k=JSON.stringify([g.A,g.B]);
  if(!types.has(k))types.set(k,{A:g.A,B:g.B,w:0});
  types.get(k).w+=g.w;
 }
 occupied+=types.size;
 for(const i of group)for(const j of group){
  const xp=result(i.x,i.u,j.x,j.u,rp),xm=result(i.y,i.v,j.y,j.v,rm);
  assert((i.J-j.J)%R===0,"two genuine primes divide literal cross score");
  assert(xp===a(i.A,j.A,C,rp)&&xm===a(i.B,j.B,D,rm),"physical discriminants vs canonical types");
  pairs++;
 }
 actual+=trace(group,(i,j)=>result(i.x,i.u,j.x,j.u,rp)*result(i.y,i.v,j.y,j.v,rm));
 folded+=trace([...types.values()],(i,j)=>a(i.A,j.A,C,rp)*a(i.B,j.B,D,rm));
}
assert(actual===folded&&actual>0&&occupied<n,"same separable fourth moment after exact folding");
console.log(JSON.stringify({rp,rm,realVertices:n,literalPairs:pairs,scoreBlocks:groups.size,foldedTypes:occupied,physicalS4:actual,foldedS4:folded}));