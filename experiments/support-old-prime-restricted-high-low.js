"use strict";
function ck(a,b){if(!a)throw Error(b);}
const mod=(x,p)=>(x%p+p)%p,e=(x,p)=>[Math.cos(2*Math.PI*mod(x,p)/p),Math.sin(2*Math.PI*mod(x,p)/p)];
const add=([a,b],[c,d])=>[a+c,b+d],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],
  val=([a,b])=>Math.hypot(a,b), sq=([a,b])=>a*a+b*b;
let coeffs=0,quadCoeff=0,exact=0,maxAdd=0,maxQuad=0;
for(const q of [5,7,11,13,17,19,23,31,37]){
 const squares=new Set(Array.from({length:q-1},(_,i)=>mod((i+1)**2,q)));
 const chi=x=>{const t=mod(x,q);return t? (squares.has(t)?1:-1):0;};
 const E=Array.from({length:q},(_,i)=>e(i,q)),inv=x=>Array.from({length:q-1},(_,i)=>i+1).find(y=>mod(x*y,q)===1);
 const i2=inv(2),i4=inv(4), sum=(a,f)=>{let t=[0,0];for(let j=0;j<a;j++)t=add(t,f(j));return t;};
 const ep=x=>E[mod(x,q)], tau=sum(q,r=>mul([chi(r),0],ep(r)));
 for(const B0 of [1,2,3]) {
  const ga=Array.from({length:q},(_,v)=>sum(q,x=>mul([chi(B0+x*x),0],ep(v*x))));
  for(let v=0;v<q;v++){
   const kl=sum(q,s=>s?ep(B0*s-v*v*inv(4*s)):[0,0]);
   ck(val(add(ga[v],mul([-1,0],kl)))<1e-7,"literal Kl2 square pullback");exact++;
  }
  for(let b=0;b<q;b++)for(let c=0;c<q;c++){
   const df=sum(q,x=>sum(q,y=>mul([chi((x-y)*(B0+x*x)*(B0+y*y)),0],ep(-b*x+c*y))));
   const rhs=sum(q,n=>mul([chi(n),0],mul(ga[mod(n-b,q)],ga[mod(n-c,q)])));
   ck(val(add(mul(tau,df),mul([-1,0],rhs)))<1e-6,"literal 2D character Fourier / Kl2 trace");
   maxQuad=Math.max(maxQuad,val(df)/q);quadCoeff++;
  }
 }
 for(const xi of [1,2,q-1])for(let b=0;b<q;b++)for(let c=0;c<q;c++){
  const df=sum(q,x=>sum(q,y=>ep(xi*(x-y)*x*y-b*x+c*y)));
  let s=sum(q,z=>z?mul([chi(xi*z),0],ep(-xi*z**3*i4-(b+c)*z*i2-(c-b)**2*inv(4*xi*z))):[0,0]);
  s=add(mul(tau,s),[b===c?q:0,0]);
  ck(val(add(df,mul([-1,0],s)))<1e-6,"literal 2D additive / finite Gauss elimination");
  maxAdd=Math.max(maxAdd,val(df)/q);coeffs++;
 }
}
const p=3,q=11,S=[2,3,7,8,12,14],src=S.map(x=>x*x*x);
const fps=(a,h,b)=>src.reduce((s,x)=>add(s,e(x*(a+h/p+b/q),1)),[0,0]);
let tests=0;
for(let k=1;k<=100;k++){
 const a=k/997;
 const C=Array.from({length:p},(_,h)=>Array.from({length:q},(_,b)=>sq(fps(a,h,b))));
 const dfr=(flag,g,b)=>C.reduce((s,r,h)=>{
  const c=r[b],yes=flag(c);
  return yes?add(s,mul([c/(p*Math.sqrt(q)),0],e(-h*g,p))):s;
 },[0,0]);
 const v=cut=>{let s=0;for(let g=0;g<p;g++)for(let b=0;b<q;b++)s+=sq(dfr(cut,g,b));return s;};
 for(const flag of [c=>true,c=>c<=13,c=>c>13]){
   const direct=C.reduce((s,r)=>s+r.reduce((t,c)=>t+(flag(c)?c*c:0),0),0)/(p*q);
   ck(Math.abs(v(flag)-direct)<1e-8,"root-shift positive-power p-DFT normalization");tests++;
 }
}
console.log(JSON.stringify({pass:true,additiveFourier:coeffs,quadraticFourier:quadCoeff,KlPullback:exact,maxAdd,maxQuad,cutoffParseval:tests}));