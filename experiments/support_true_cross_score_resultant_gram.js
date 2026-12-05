#!/usr/bin/env node
"use strict";
const a=require("assert");
const mod=(x,p)=>(x%p+p)%p, cube=x=>x*x*x;
const chars=p=>{let t=Array(p).fill(-1);t[0]=0;for(let x=1;x<p;x++)t[x*x%p]=1;return m=>t[mod(m,p)];};
const sum=x=>x.reduce((v,b)=>v+b,0);
const c3=x=>[x[0]*x[1]+x[0]*x[2]+x[1]*x[2],x[0]*x[1]*x[2]];
const sig=(x,y,h)=>x.reduce((r,v)=>r*y.reduce((s,w)=>s*h(v-w),1),1);
const cv=(x,y)=>x.map((_,j)=>x.reduce((a,c,i)=>a+c*y[mod(j-i,x.length)],0));
const l=[20,-11,-16].map(cube),ll=[173,-64,-170].map(cube);
a.equal(sum(l),sum(ll));
let p=641,h=chars(p),S=sum(l),u=c3(l.map(z=>mod(z,p))),v=c3(ll.map(z=>mod(z,p)));
let d=mod(v[0]-u[0],p),e=mod(v[1]-u[1],p);
const inv=(x,p)=>{for(let y=1;y<p;y++)if(mod(x*y,p)===1)return y;throw Error("unit");};
const z=mod(e*inv(d,p),p),P=(z,A,S)=>z*z*z-S*z*z+A[0]*z-A[1];
a.equal(sig(l,ll,h),h(-d)*h(P(z,u,S)));
a.equal(mod(P(z,u,S)-P(z,v,S),p),0);
const cross=(A,B,p,arity)=>{
  const h=chars(p),S=mod(sum(A),p);
  let f=Array.from({length:p},(_,x)=>sig(A,[x],h)*sig(B,[x],h));
  let c=cv(f,f);
  if(arity===3)return cv(c,f)[S];
  let g=0;for(let i=0;i<p;i++)for(let j=0;j<p;j++)for(let k=0;k<p;k++)
    g+=f[i]*f[j]*f[k]*f[mod(S-i-j-k,p)];
  a.equal(g,cv(c,c)[S]);return g;
};
const g3=cross(l,ll,641,3);
const L=[2,3,4,19].map(cube),R=[1,5,10,18].map(cube);
a.equal(sum(L),6958);a.equal(sum(R),6958);p=173;
const eight=L.concat(R).map(z=>mod(z,p));
a.equal(new Set(eight).size,8);
let resonance=[];
for(let i=0;i<8;i++)for(let j=i;j<8;j++)for(let k=j;k<8;k++)for(let l=k;l<8;l++){
 if(mod(eight[i]+eight[j]+eight[k]+eight[l]-6958,p)===0)resonance.push([i,j,k,l].join(","));
}
a.equal(resonance.join(";"),"0,1,2,3;4,5,6,7");
const g4=cross(L,R,p,4);
function c4(x,p){let a=[1,0,0,0,0];for(let s of x)for(let i=4;i>=1;i--)a[i]=mod(a[i]+s*a[i-1],p);return a;}
const a4=[2,3,4,55].map(cube),b4=[1,6,41,46].map(cube);
a.equal(sum(a4),166474);a.equal(sum(b4),166474);
const aa=c4(a4,5),bb=c4(b4,5);
a.equal(aa[2],bb[2]);a.equal(aa[3],bb[3]);a(aa[4]!==bb[4]);a.equal(sig(a4,b4,chars(5)),1);
// Full finite direction operator in coefficient-plane Fourier coordinates.
p=13;h=chars(p);S=5;const pts=[];
for(let x=0;x<p;x++)for(let y=0;y<p;y++)pts.push([x,y]);
const ce=Array.from({length:p},(_,j)=>[Math.cos(2*Math.PI*j/p),Math.sin(2*Math.PI*j/p)]);
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],ex=(z)=>ce[mod(z,p)];
const add=([x,y],[a,b])=>[x+a,y+b],scale=([a,b],r)=>[a*r,b*r];
let tau=ce.reduce((o,t,j)=>add(o,scale(t,h(j))),[0,0]);
const F=(x,y,j,k)=>{
 let d=mod(j-x,p),e=mod(k-y,p);
 if(!d)return h(-e);
 let z=mod(e*inv(d,p),p);
 return h(-d)*h(z*z*z-S*z*z+x*z-y);
};
const modes=[[0,0],[0,2],[3,1],[1,5],[3,5],[4,1],[0,5],[-2,6]];
let nd=0,di=0;
for(const [u,v] of modes)for(const [up,vp] of modes){
 let actual=[0,0];
 for(const [x,y] of pts)for(const [j,k] of pts)
   actual=add(actual,scale(ex(u*j+v*k-up*x-vp*y),F(x,y,j,k)/(p*p)));
 let predicted=[0,0],lam=mod(v-vp,p);
 if(lam){
   const z=mod((up-u)*inv(lam,p),p);
   predicted=scale(ex(lam*(z*z*z-S*z*z)),h(u*vp-up*v));nd++;
 }else if(up===u){predicted=scale(tau,h(-v));di++;}
 a(Math.hypot(actual[0]-predicted[0],actual[1]-predicted[1])<1e-7);
}
console.log("Exact native same-S cross Gram: 3-port at p641 gives "+g3+", generic 4-port at p173 gives "+g4+
  "; real p5 forced +quartic; "+nd+" offdiagonal and "+di+" diagonal Fourier entries verified");
