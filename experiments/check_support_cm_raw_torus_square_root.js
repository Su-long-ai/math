#!/usr/bin/env node
"use strict";
const ok=(b,m)=>{if(!b)throw Error(m);};
let folds=0,norms=0,adds=0,old=0,ties=0;
for(const p of [7,11,13,17,19,23,29,31,41,47,53,59,101,127]){
 const md=x=>((x%p)+p)%p, chi=x=>{const z=md(x);if(!z)return 0;return Array.from({length:p},(_,i)=>i*i%p).includes(z)?1:-1;};
 const inv=x=>{for(let i=1;i<p;i++)if(md(i*x)===1)return i;throw Error("zero denominator");};
 for(const c of [0,1,-1]){
  const D=c===0?-1:2, base=c===0?0:-c, split=chi(D)===1, sq=split?Array.from({length:p},(_,i)=>i).find(z=>z*z%p===md(D)):null;
  const e=(a,b=0)=>[md(a),md(b)],one=e(1),a=split?e(base+sq):e(base,1),b=split?e(base-sq):e(base,-1),mul=(x,y)=>e(x[0]*y[0]+D*x[1]*y[1],x[0]*y[1]+x[1]*y[0]);
  const sub=(x,y)=>e(x[0]-y[0],x[1]-y[1]);
  const recip=x=>{const k=inv(md(x[0]*x[0]-D*x[1]*x[1]));return e(x[0]*k,-x[1]*k);};
  const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
  const inf=p, raw=Array.from({length:p+1},(_,i)=>i).filter(x=>x===p||(!eq(e(x),a)&&!eq(e(x),b)));
  const ρ=x=>x===p?one:mul(sub(e(x),a),recip(sub(e(x),b)));
  const fam=(x,y)=>{
   const X=x===p?[1,0]:[x,1],Y=y===p?[1,0]:[y,1];
   const S=X[0]*Y[1]+X[1]*Y[0],P=X[0]*Y[0],den=X[1]*Y[1];
   return c===0?chi(S*(P-den)):chi((S+2*c*den)*(2*P-c*S));
  };
  const tab=new Map(raw.map(x=>[ρ(x)+"",fam(inf,x)])),gsize=raw.length;
  ok(tab.size===gsize&&gsize===(split?p-1:p+1),"actual algebraic torus cardinality");
  for(const x of raw)for(const y of raw){ok(tab.get(mul(ρ(x),ρ(y))+"")===fam(x,y),"native quadratic trace via torus product");folds++;}
  let gen;
  for(const x of raw){const r=ρ(x);let z=one,period=0;do{z=mul(z,r);period++;}while(!eq(z,one));if(period===gsize){gen=r;break;}}
  ok(gen,"actual cyclic torus generator");
  let z=one;const K=[];
  for(let k=0;k<gsize;k++){K.push(tab.get(z+""));z=mul(z,gen);}
  for(let i=0;i<gsize;i++){
   let A=0,B=0;for(let j=0;j<gsize;j++){const phase=2*Math.PI*i*j/gsize;A+=K[j]*Math.cos(phase);B+=K[j]*Math.sin(phase);}
   ok(Math.hypot(A,B)<=2*Math.sqrt(p)+1e-7,"complete square-root torus bound");norms++;
  }
  for(let s of [0,1,p-1])for(let x=0;x<p;x++)for(let y=0;y<p;y++){
   const A=2*(x+y)*(x*y-s*s)-c*s*(x-y)**2,w=x+y;
   const B=2*inv(3)*w**3+c*s*w*w-2*s*s*w-(2*inv(3)*x**3+2*c*s*x*x)-(2*inv(3)*y**3+2*c*s*y*y);
   ok(md(B-A)===0,"literal original additive cubic gauges");adds++;
   if(s===0){ok(chi(A)===chi(2)*chi(x)*chi(y)*chi(x+y),"old native p-divides-s Paley form");old++;}
  }
 }
}
// True exact score groups, not just arbitrary integer abscissa samples.
const gcd=(x,y)=>y?gcd(y,x%y):(x<0n?-x:x);
for(const k of [0n,2n,-4n]){
 const B=new Map(),f=x=>x**3n+k*x;
 for(let x=1n;x<=13n;x++)for(let y=1n;y<=13n;y++)for(let u=1n;u<=9n;u++)for(let v=1n;v<=9n;v++){
  const V=[x,y,u,v];if(new Set(V).size<4)continue;
  const h=x-y,l=u-v,Q=x*x+x*y+y*y+k,R=u*u+u*v+v*v+k;
  const s=h*Q-l*R,N=l*Q-h*R;
  if(!s||(! (s%5n)&&N%5n===0n))continue;
  (B.get(s)||B.set(s,[]).get(s)).push({N,V});
 }
 for(const [s,L] of B)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
  if(new Set([...L[i].V,...L[j].V]).size!==8)continue;
  const X=L[i].N,Y=L[j].N,D=X-Y;
  if(!D)continue;
  for(const p0 of [5,7,11,13,17,19,23]){
    const p=BigInt(p0);
    if(s%p||!(X%p)||!(Y%p)||!((X+Y)%p))continue;
    const num=2n*(X+Y)*(X*Y-s*s), d2=D*D, G=gcd(num,d2);
    let z=d2/G;while(z%p===0n)z/=p;
    const P=(a,e)=>{let b=(a%p+p)%p,c=1n;while(e){if(e&1n)c=c*b%p;b=b*b%p;e>>=1n;}return c;};
    ok(P((num/G)*P(z,p-2n),(p-1n)/2n)===P(2n*X*Y*(X+Y),(p-1n)/2n),"true physical old-scale angular phase");
    if(!(D%p))ties++;
  }
 }
}
ok(ties>10&&folds>30000&&norms>1000,"test both torus types and actual old ties");
console.log("PASS "+folds+" actual-form torus entries, "+norms+" complete multipliers, "+adds+" exact gauges, "+old+" old-native Paley entries, "+ties+" genuine score ties with nonzero p-adic depth");
