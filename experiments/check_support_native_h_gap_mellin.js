'use strict';
const assert=require('node:assert/strict');
const red=(a,p)=>((a%p)+p)%p;
function pow(a,b,p){let r=1;for(;b;b>>=1,a=red(a*a,p))if(b&1)r=red(r*a,p);return r;}
const inv=(a,p)=>{assert(red(a,p));return pow(red(a,p),p-2,p);};
const e=(a,n)=>[Math.cos(2*Math.PI*red(a,n)/n),Math.sin(2*Math.PI*red(a,n)/n)];
const prod=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const near=(a,b)=>assert(Math.hypot(a[0]-b[0],a[1]-b[1])<2e-11);
const cube=x=>x*x*x;
const E=[21,25,27,28],F=[9,16,12,10];
assert.equal(new Set(E.concat(F)).size,8);
const [j,k,G,h]=[E[0]-E[1],E[2]-E[3],cube(E[0])-cube(E[1]),cube(E[2])-cube(E[3])];
const [r,s,g,hp]=[F[0]-F[1],F[2]-F[3],cube(F[0])-cube(F[1]),cube(F[2])-cube(F[3])];
const t=G-h,C=G-g;
assert.equal(t,g-hp);assert.equal(C,h-hp);assert.equal(t,-4095);assert.equal(C,-2997);
const H=C*(j*k-r*s)/((j-r)*(k-s));
assert.equal(H,5994);assert.equal(H*k*s,-11988);
assert.equal(H*k*s*(k-s)**2*(j-r),C*k*s*(j*k-r*s)*(k-s));
function logTable(p){
 for(let a=2;a<p;a++){
  const L=new Map();let x=1;
  for(let i=0;i<p-1;i++,x=red(x*a,p)){if(L.has(x))break;L.set(x,i);}
  if(L.size===p-1)return L;
 }
 throw Error("primitive root");
}
function checkKernel(p,X,Y,C,k,xi,hMode,L,Hreal=null){
 const ch=(v,c=hMode)=>{v=red(v,p);return v?e(c*L.get(v),p-1):[0,0];};
 const S=inv(1-X,p),T=inv(1-Y,p), H=red(C*(1-X*Y)*S*T,p), s=red(k*Y,p);
 assert.equal(H,red(C*(S+T-1),p));
 if(Hreal!==null)assert.equal(H,red(Hreal,p));
 let lhs=prod(e(xi*H,p),ch(H*k*s));
 let rhs=prod(
    prod(e(-xi*C,p),ch(C)),
    prod(prod(e(xi*C*S,p),ch(S)),prod(e(xi*C*T,p),ch(k*k*Y*T))));
 rhs=prod(rhs,ch(1-X*Y));
 near(lhs,rhs);
}
let jacobi=0, exactFields=0, nonQuadratic=0, primeMarked=0;
for(const p of [5,7,11,13,17,19,23,29,31,37,43]){
 const L=logTable(p);
 for(let c=1;c<p-1;c++){
  for(let rho=0;rho<p-1;rho++){
   let J=[0,0];
   for(let z=2;z<p;z++)J=plus(J,e(rho*L.get(z)+c*L.get(red(1-z,p)),p-1));
   const scale=(rho===0||red(rho+c,p-1)===0)?1:Math.sqrt(p);
   assert(Math.abs(Math.hypot(...J)-scale)<2e-11);jacobi++;
  }
  for(let X=2;X<p;X++)for(let Y=2;Y<p;Y++){
   checkKernel(p,X,Y,(2*X+Y)%(p-1)+1,(X+2*Y)%(p-1)+1,3*X+5*Y,c,L);
   exactFields++; if(2*c!==p-1)nonQuadratic++;
  }
 }
 if(red(j*r*k*s*(j-r)*(k-s),p)){
  const A=red(r*inv(j,p),p),B=red(s*inv(k,p),p);
  for(let xi=0;xi<p;xi++)for(let c=1;c<p-1;c++)checkKernel(p,A,B,C,k,xi,c,L,H);
  if(t%p===0)primeMarked++;
 }
}
assert(jacobi&&exactFields&&nonQuadratic&&primeMarked);
console.log({jacobi,exactFields,nonQuadratic,primeMarked,properOldFixture:{t,C,H,Hks:H*k*s}});
