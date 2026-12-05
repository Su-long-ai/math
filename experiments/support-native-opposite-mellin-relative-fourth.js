'use strict';
const assert=require('node:assert/strict');
let raw=0,privatePairs=0,nonzeroT=0;
for(const p of [11,17,23]) {
 const mod=x=>(x%p+p)%p;
 const pow=(x,k)=>{let z=1;for(x=mod(x);k;k>>=1,x=mod(x*x))if(k&1)z=mod(z*x);return z;};
 const inv=x=>pow(x,p-2);
 const c=x=>x**3,g=(x,y)=>c(x)-c(y);
 const Q=(x,y)=>mod(x*x+x*y+y*y);
 const N=(x,y)=>mod(Q(x,y)*inv(x-y));
 const chi=x=>mod(x)===0?0:pow(x,(p-1)/2)===1?1:-1;
 function theta(x,y,a,b){
   if(new Set([x,y,a,b]).size!==4)return 0;
   const G=mod(g(x,y)),j=x-y,q=a-b;
   const e=N(a,x),w=N(b,y),u=N(a,b),z=N(x,y);
   if(!G||!e||w===e||u===z||mod(j-q)===0)return 0;
   return mod(j*q*inv(G)*(a-x)*inv(b-y)*e*(u-z)*inv(w-e));
 }
 const stock=new Map(); const hp=(x,y,a,b)=>mod((a-x)*inv((x-y)-(a-b)));
 const weight=(x,y)=>1+(x*x+2*y)%9;
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(x!==y)
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a!==b){
  const h=theta(x,y,a,b), rev=theta(y,x,b,a);
  if(!h||!rev)continue;
  const gg=g(x,y),dd=g(a,b),d=dd-gg, key=d+','+mod(gg), w=weight(x,y)*weight(a,b);
  if(!stock.has(key))stock.set(key,[]);
  stock.get(key).push({x,y,a,b,h,rev,gg,dd,w});
 }
 let total=0,square=0; const lhs=Array(p).fill(0),rhs=Array(p).fill(0), allL=Array(p*p).fill(0),allR=Array(p*p).fill(0);
 for(const edges of stock.values()){
  const s=edges.reduce((s,e)=>s+e.w*chi(e.h),0);
  square+=chi(-1)*s*s;
  const hmass=Array(p).fill(0),d0=edges[0].dd-edges[0].gg;
  for(const e of edges)hmass[hp(e.x,e.y,e.a,e.b)]+=e.w*chi(e.h);
  for(let h=0;h<p;h++)for(let k=0;k<p;k++)rhs[mod(-d0*(h-k))]+=chi(-1)*hmass[h]*hmass[k];
  const cells=new Map();
  for(const e of edges){const hz=hp(e.x,e.y,e.a,e.b)*p+e.h;cells.set(hz,(cells.get(hz)||0)+e.w);}
  for(const [a,w] of cells)for(const [b,v] of cells){
   const H=mod(-d0*(Math.floor(a/p)-Math.floor(b/p))), theta=mod((a%p)*inv(b%p));
   allR[H*p+theta]+=w*v;
  }
  for(const e of edges)for(const f of edges){
   const [u,v,W,B]=[f.y,f.x,f.b,f.a];
   const Uf=g(u,W),Vf=g(v,B);
   const t=e.gg-f.gg;
   assert.equal(t,e.dd-f.dd); assert.equal(mod(t),0);
   const lit=mod(e.gg*inv(e.dd)*Vf*inv(Uf)*e.h*f.rev);
   const gauged=chi(lit)*chi(e.gg)*chi(e.dd);
   assert.equal(gauged,chi(-1)*chi(e.h)*chi(f.h));
   const H=mod((e.gg-e.dd)*(1+hp(e.x,e.y,e.a,e.b)+hp(u,v,W,B)));
   assert.equal(H,mod((e.gg-e.dd)*(hp(e.x,e.y,e.a,e.b)-hp(f.x,f.y,f.a,f.b))));
   lhs[H]+=e.w*f.w*gauged;
   const opposite=mod(-Uf*inv(Vf)*e.h*inv(f.rev));
   assert.equal(opposite,mod(e.h*inv(f.h)));
   allL[H*p+opposite]+=e.w*f.w;
   total+=e.w*f.w*gauged;++raw;
   if(t!==0)++nonzeroT;
   if(new Set([e.x,e.y,e.a,e.b,u,v,W,B]).size===8)++privatePairs;
  }
 }
 assert.equal(total,square);for(let h=0;h<p;h++)assert.equal(lhs[h],rhs[h]);for(let z=0;z<p*p;z++)assert.equal(allL[z],allR[z]);
}
assert(raw>10000&&nonzeroT>0&&privatePairs>0);
console.log('opposite-port all-character histogram and original quadratic complete mix verified on',raw,'literal mixed products and all additive exponents;',nonzeroT,'nonzero t;',privatePairs,'eight-root private');
