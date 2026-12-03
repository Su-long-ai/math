"use strict";
const mod=(x,p)=>(x%p+p)%p;
const R=(x,u,a,b,p)=>mod((x-a)*(x-b)*(u-a)*(u-b),p);
function test(p,A){
 let checks=0,corner=0;
 for(const x of A)for(const X of A)for(const u of A)for(const U of A)
 for(const a of A)for(const B of A)for(const b of A)for(const C of A){
   let z=0;
   for(let mask=0;mask<16;mask++){
    const row=[mask&1?x:X,mask&2?u:U,mask&4?a:B,mask&8?b:C];
    const sign=(-1)**(4-row.reduce((s,v,i)=>s+((mask>>i)&1),0));
    z+=sign*R(...row,p);
   }
   const prod=(x-X)*(u-U)*(a-B)*(b-C);
   if(mod(z,p)!==mod(2*prod,p))throw Error("full four-variable mixed difference");
   if(!mod(z,p))corner++;
   checks++;
 }
 let av=0, largest=0;
 const mu=new Map;
 for(const x of A)for(const y of A){
  const d=mod(x-y,p);mu.set(d,(mu.get(d)||0)+1);
 }
 const nu=new Map;
 for(const [u,a] of mu)for(const [v,b] of mu){
   const w=mod(u*v,p);nu.set(w,(nu.get(w)||0)+a*b);
 }
 const D=Array.from(nu.values()).reduce((a,b)=>a+b*b,0);
 function F(zeta){
  let x=0,y=0;
  for(const [u,a] of nu)for(const [v,b] of nu){
   const t=2*Math.PI*mod(2*zeta*u*v,p)/p;
   x+=a*b*Math.cos(t);y+=a*b*Math.sin(t);
  }
  if(Math.abs(y)>1e-6||x<-1e-6)throw Error("literal box expression must be nonnegative real");
  return x;
 }
 for(let z=0;z<p;z++){
  const X=F(z);av+=X/p;
  if(z){
   if(X>Math.sqrt(p)*D+1e-5)throw Error("exact weighted product-energy application");
   largest=Math.max(largest,X/checks);
  }
 }
 if(Math.abs(av-corner)>1e-5||corner!==A.length**8-(A.length**2-A.length)**4)throw Error("shared frequency average equals the literal repeated-slot count");
 return {p,n:A.length,checks,corner,largestNonprincipalBox16:largest,squaredDifferenceProductEnergy:D};
}
console.log(JSON.stringify([test(13,[0,1,4,9]),test(23,[2,3,9,11,21]),test(37,[1,2,4,8,16,32])]));