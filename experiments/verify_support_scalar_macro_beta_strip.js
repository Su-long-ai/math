"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)}, TAU=2*Math.PI;
const A=[1,3,4,11,12,13,16,22],f=x=>x*x*x-3*x+5,counts=new Map;
for(const a of A)for(const b of A)for(const c of A)for(const d of A){
 const s=f(a)+f(b)+f(c)+f(d),h=a+b+c+d;
 const loc=counts.get(s)||new Map;loc.set(h,(loc.get(h)||0)+1);counts.set(s,loc);
}
const R=new Map;for(const loc of counts.values())for(const [u,m]of loc)for(const[v,n]of loc)
 R.set(u-v,(R.get(u-v)||0)+m*n);
const scales=[];
for(const tau of [.25,.125,.07,.031,.013,.007]){
 const J=Math.floor(1/tau),near=[...R].filter(([d])=>Math.abs(d)<=J).reduce((z,[d,n])=>z+n,0);
 for(let K=1;K<=8;K++){
   const broad=[...R].filter(([d])=>Math.abs(d)<=K*J).reduce((z,[d,n])=>z+n,0);
   assert(broad<=(2*K+3)*near,"physical block-offset bound");
 }
 const exact=[...R].reduce((m,[d,n])=>m+n*(d===0?2*tau:2*Math.sin(TAU*d*tau)/(TAU*d)),0);
 const tri=[...R].reduce((m,[d,n])=>m+n*tau*(d===0?1:(Math.sin(Math.PI*d*tau)/(Math.PI*d*tau))**2),0);
 const gauss=[...R].reduce((m,[d,n])=>m+n*tau*Math.exp(-Math.PI*(tau*d)**2),0);
 assert(exact>=tri-1e-6&&exact<=Math.exp(Math.PI)*gauss+1e-6,"true strip kernels");
 scales.push([tau,+((exact/(tau*near)).toFixed(6))]);
}
const prime=x=>{for(let i=2;i*i<=x;i++)if(x%i===0)return false;return x>1};
const m=111,L=5,n=L*m,M=n*n,raw=[];
const ds=[];for(let d=97;ds.length<L;d++)if(prime(d))ds.push(d);
for(let i=0;i<L;i++)for(let j=1;j<=m;j++){
 const x=ds[i]*j;if(ds.every((p,k)=>k===i||x%p))raw.push({x,i});
}
for(let x=Math.ceil(M/2),k=0;k<n;x++)if(ds.every(p=>x%p)){raw.push({x,i:-1});k++}
const X=ds.at(-1)*m;
assert(X<M/2&&raw.length<2*n+1&&new Set(raw.map(v=>v.x)).size===raw.length,"mixed real support");
const cube=raw.map(v=>BigInt(v.x)**3n);
let seed=123456;
const ran=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
const native=[];
for(let i=0;i<L;i++){
 const p=ds[i],q=BigInt(p)**3n,rems=cube.map(v=>v%q),hist=new Map;
 assert(q>BigInt(M)&&q<BigInt(M)**2n&&.001/X<1/raw.length,"mixed strip sizing");
 for(let j=0;j<raw.length;j++)if(raw[j].i!==i){
  assert(raw[j].x%p!==0,"other components are native units");
  hist.set(rems[j],(hist.get(rems[j])||0)+1);
 }
 const l2=[...hist.values()].reduce((z,h)=>z+h*h,0);
 assert(l2<=3*raw.length,"exact whole-complement second moment");
 const own=raw.filter(t=>t.i===i).length;
 let good=0;
 for(let k=0;k<70;k++){
  const a=BigInt(1+Math.floor(ran()*(Number(q)-1)));
  if(a%BigInt(p)===0n)continue;
  const t=(ran()-.5)/(500*X**3), b=(ran()-.5)/(500*X);
  let re=0,im=0,ownRe=0;
  for(let j=0;j<raw.length;j++){
   const x=raw[j].x,angle=TAU*(Number(a*rems[j]%q)/Number(q)+t*x**3+b*x);
   const c=Math.cos(angle);re+=c;im+=Math.sin(angle);if(raw[j].i===i)ownRe+=c;
  }
  assert(ownRe>.98*own,"coherent real low block");
  const v=Math.hypot(re,im);if(v>=own/2&&v<=2*own)good++;
 }
 assert(good>=45,"live width true mixed-height middle peak");
 native.push({p,own,l2,good});
}
let plates=0;
for(const P of [[1,0,0,0],[-3,1,7,9],[5,-11,6,4]])for(const d of [2,3,5,11]) for(const r of [0,1,7]){
 const [A,B,C,D]=P, f=x=>A*x*x*x+B*x*x+C*x+D;
 const derivative=x=>3*A*x*x+2*B*x+C;
 const c3=A*d**3,c2=(3*A*r+B)*d*d;
 for(let q=1;q<=Math.abs(c3);q++)if(c3%q===0&&c2%q===0) {
  for(let j=-8;j<=8;j++){
   assert((f(r+d*j)-f(r)-derivative(r)*d*j)%q===0,"both nonlinear terms exact");
   plates++;
  }
 }
}
console.log(JSON.stringify({scales,native,plates}));
