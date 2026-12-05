"use strict";
const ok=(v,m)=>{if(!v)throw Error(m);};
const mod=(a,p)=>(a%p+p)%p;
const inv=(a,p)=>{let z=1;for(let k=p-2;k;k>>=1,a=a*a%p)if(k&1)z=z*a%p;return z;};
const fixtures=[
 [23,[[3,34,50,56],[6,100,189,198]]],
 [29,[[3,7,8,23],[9,15,28,33],[126,205,208,250]]],
 [41,[[3,7,8,23],[6,61,112,118],[9,37,81,84],[14,136,149,180]]],
];
let checks=0;
for(const [p,rs] of fixtures){
 const chi=Array(p).fill(-1);chi[0]=0;for(let x=1;x<p;x++)chi[x*x%p]=1;
 for(const fun of [x=>x,x=>x*x*x]){
  const X=rs.flat().flatMap(x=>[mod(fun(x),p),mod(-fun(x),p)]);
  ok(X.length===new Set(X).size&&!X.includes(0),'actual signed-isolated initial rows');
 }
 const rows=rs.map(([x,y,u,v],i)=>{
   ok(x**3-y**3-u**3+v**3===11339,'literal exact old t');
   const d=mod(x-y-u+v,p),Q=mod(x*x-y*y-u*u+v*v,p);
   ok(d!==0,'raw unit displacement');
   return [d,Q*inv(d,p)%p,1+i];
 });
 const V=[];
 for(const [d,r,w] of rows)for(const [e,s,v] of rows){
  const S=mod(d-e,p),R=mod(r-s,p);if(S) V.push({S,R,w:w*v,S_inv:inv(S,p),M:w*v*chi[mod(d*s+r+2,p)]});
 }
 const exp=Array.from({length:p},(_,x)=>[Math.cos(2*Math.PI*x/p),Math.sin(2*Math.PI*x/p)]);
 const frames=[];
 for(let a=1;a<p;a++){
  const h=Array(p).fill(0);for(let S=1;S<p;S++)for(let T=0;T<p;T++)h[T*inv(S,p)%p]+=chi[a]*chi[mod(a+T,p)];
  h[0]-=p;ok(h.every(x=>x===h[0]),'constant Fourier coefficient exactly p by cyclotomic minimal identity');
  const vertical=[]; for(let S=1;S<p;S++) {let r=0,im=0;for(let T=0;T<p;T++){const v=exp[T*inv(S,p)%p],m=chi[a]*chi[mod(a+T,p)];r+=m*v[0];im+=m*v[1];}vertical.push([r/p,im/p]);}
  ok(Math.abs(vertical.reduce((s,v)=>s+v[0],0)-1)<1e-9&&Math.abs(vertical.reduce((s,v)=>s+v[1],0))<1e-9,'vertical projection total and moved principal');
 }
 for(let l=0;l<p;l++){
  let u=[0,0],score0=0,scoreTotal=0,trace=[0,0];const expected=[0,0];
  for(const {S,R,w,S_inv,M} of V){
   const T=mod(R+l*S,p),v=exp[T*S_inv%p];
   if(!T)score0+=M;
   scoreTotal+=M;
   expected[0]+=M*v[0];expected[1]+=M*v[1];
   for(let a=1;a<p;a++){
    const c=M*chi[a]*chi[mod(a+T,p)];
    u[0]+=c*v[0];u[1]+=c*v[1];checks++;
   }
  }
  ok(Math.abs(u[0]-(p*score0-expected[0]))<1e-7&&Math.abs(u[1]+expected[1])<1e-7,'exact weighted adaptive mean (numerical complex embedding)');
  ok(Math.abs(u[0]-(p-1)*scoreTotal/p-(p*score0-scoreTotal-expected[0]+scoreTotal/p))<1e-7,'true full-plane principal removed and residual terms');
  frames.push([l,score0]);
 }
 console.log(JSON.stringify({p,realRows:rows.length,markedSlopeTests:frames.filter(x=>x[1]).length}));
}
console.log(JSON.stringify({slotEvaluations:checks}));

