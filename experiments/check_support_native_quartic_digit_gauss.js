"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const pmod=(x,p)=>(x%p+p)%p;
const pw=(x,j,p)=>{let v=1;for(x=pmod(x,p);j;j>>=1,x=x*x%p)if(j&1)v=v*x%p;return v};
const ep=(x,p)=>[Math.cos(2*Math.PI*pmod(x,p)/p),Math.sin(2*Math.PI*pmod(x,p)/p)];
const real=([a,b],t=0)=>Math.abs(a-t)<1e-10&&Math.abs(b)<1e-10;
let state=0,avg=0;
for(const p of [13,17,29,37,41,53,61]){
 const chi=x=>{let v=pw(x,(p-1)/2,p);return v===p-1?-1:v}, graph=new Map();
 for(let u=1;u<p;u++){
  let a=0,b=0;
  for(let z=1;z<p;z++){const [r,i]=ep(z*u,p);a+=chi(z)*r;b+=chi(z)*i}
  graph.set(u,[a,b]);assert(real([a,b],Math.sqrt(p)*chi(u)),"primitive one-dimensional duality");
 }
 for(let d=1;d<p;d++)for(let L=1;L<p;L++){
  const z=mul(graph.get(d),graph.get(L)).map(x=>x*chi(d*L)/(p-1)**2);
  assert(real(z,p/(p-1)**2),"pointwise uncentered double Gauss");avg++;
 }
 for(let z=1;z<p;z++)for(let L=1;L<p;L++){
  let a=0,b=0;
  for(let d=1;d<p;d++){
   const x=pmod(L*pw(d,p-2,p),p),[r,i]=ep(z*x,p);a+=chi(x)*r;b+=chi(x)*i;
  }
  assert(real([a,b],Math.sqrt(p)*chi(z)),"single ratio principal digit block");state++;
 }
}
const E=[61795321n,59273063n,30267096n,1114829n],F=[96567969745n,96565641263n,4023616896n,1308605n];
const q=5693n,Q=(x,y)=>x*x+x*y+y*y,reduce=(x,p)=>(x%p+p)%p;
const inf=(x,p)=>{let a=reduce(x,p),b=p,u=1n,v=0n;while(b){let k=a/b;[a,b]=[b,a-k*b];[u,v]=[v,u-k*v]};assert(a===1n,"unit");return reduce(u,p)};
const [x,y]=E,[X,Y]=F,rE=y-x,rF=Y-X,D=rE*Q(X,Y)-rF*Q(x,y),L=(rF-rE)*(x-Y)*(X-y);
let v=0,u=D,pv=1n;while(u%q===0n){u/=q;v++;pv*=q}
assert(v>0);
const kE=reduce(Q(x,y)*inf(rE,pv*q),pv*q),kF=reduce(Q(X,Y)*inf(rF,pv*q),pv*q);
const d=reduce(kF/pv-kE/pv,q);assert(d!==0n&&reduce(rE*rF*d-u,q)===0n,"physical exact leading digit");
const lit=reduce(L*inf(d,q)*kE,q);assert(lit!==0n);
console.log("PASS",avg,"pointwise primitive double-Gauss weights;",state,"principal-digit obstruction tests; real fixture depth,digit,L",v,String(d),String(reduce(L,q)));
