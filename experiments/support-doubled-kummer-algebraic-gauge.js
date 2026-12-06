#!/usr/bin/env node
"use strict";
const mod=(x,p)=>(x%p+p)%p, ok=(x,m)=>{if(!x)throw Error(m)};
function pow(x,e,p){let y=1;while(e){if(e&1)y=mod(y*x,p);x=mod(x*x,p);e>>=1;}return y;}
function chi(x,p){x=mod(x,p);return x?(pow(x,(p-1)/2,p)===1?1:-1):0;}
const c=x=>x*x*x-x;
const F=(x,y,t,p)=>mod((x-y)**2*t*t-2*(x+y)*(x*y-1)*t+(x*y+1)**2,p);
const D=(x,p)=>mod(mod((x*x+1)**2,p)*pow(mod(4*c(x),p),p-2,p),p);
const unit=x=>x*x*(x*x-1)**2;
const vals=p=>[...Array(p).keys()];
function add(A,B,p,d) {
  if(!A)return B;if(!B)return A;
  const [x,y]=A,[z,w]=B;if(x===z&&mod(y+w,p)===0)return null;
  const l=x===z?mod((3*x*x-1)*pow(mod(2*d*y,p),p-2,p),p):mod((w-y)*pow(mod(z-x,p),p-2,p),p);
  const a=mod(d*l*l-x-z,p),b=mod(-y+l*(x-a),p);
  return [a,b];
}
let edges=0,generic=0,loop=0,tripling=0,neg=0,twist=0;
for(const p of [7,11,13,17,19,23,29,31,37,43,53,59,71,83,101]) {
  const nz=vals(p).filter(x=>chi(c(x),p));
  for(const t of nz) {
    const e=D(t,p); if(t===e||!chi(c(e),p))continue;
    const C=mod((t*t+1)**2-4*t*t*(t*t-1),p);
    const d=vals(p).find(x=>x&&chi(x,p)===chi(c(t),p));
    const pt=x=>[x,vals(p).find(y=>mod(d*y*y-c(x),p)===0)];
    const trip=x=>{const z=pt(x),w=add(z,z,p,d),a=add(w,z,p,d);return a&&a[0];};
    for(const X of nz)for(const Y of nz) if(!F(X,Y,t,p)) {
      edges++;
      const hx=F(X,X,t,p), hy=F(Y,Y,t,p);
      if(X===Y){ok(hx===0&&!chi(hx*unit(X),p),"loop leaves unary mask");loop++;continue;}
      ok(chi(c(X),p)===chi(c(t),p)&&chi(c(Y),p)===chi(c(t),p),"ordinary chart twist");
      const k3=F(X,Y,e,p);
      ok(chi(C,p)*chi(hx,p)*chi(hy,p)*chi(k3,p)===(k3?1:0),"fully gauged Kummer phase");
      if(!k3){ok(trip(X)===Y||trip(Y)===X,"only tripling zero");tripling++;}
      else {ok(hx&&hy,"genuine branch loses no unary unit");generic++;
        if(chi(C,p)===-1)neg++;
        if(chi(d,p)===-1)twist++;}
    }
  }
}
ok(tripling>100&&neg>100&&twist>100,"insufficient branch types");
console.log(JSON.stringify({distinctOrdinaryEdges:edges-loop,unitEdges:generic,loopAliases:loop,triplingZeros:tripling,negativeGlobalPhase:neg,nonsplitUnitEdges:twist}));
function arm(r,k,t) {
  const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=9n*t**4n-3n*k**3n*t;
  const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;
  return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};
}
let actual=0,early=0;
for(let a=113n;a<123n;a++)for(let b=187n;b<197n;b++) {
 const A=arm(16n,1n,a),B=arm(1n,2n,b);
 ok(A.s===4097n&&A.s===B.s&&new Set([...A.raw,...B.raw]).size===8,"actual true 8 roots");
 for(const p of [11,13,17,19,23,29,31,37,43,47,53,59,61,73,79,83,89,97,101]){
   const P=BigInt(p), M=x=>Number((x%P+P)%P); if(!M(A.s))continue;
   const w=pow(M(A.s),p-2,p), X=mod(M(A.N)*w,p),Y=mod(M(B.N)*w,p);
   if(X===Y||!chi(c(X),p)||!chi(c(Y),p))continue;
   for(const t of vals(p).filter(t=>chi(c(t),p)&&F(X,Y,t,p)===0)){
     const e=D(t,p);
     if(t===e||!chi(c(e),p)||!F(X,Y,e,p))continue;
     const C=mod((t*t+1)**2-4*t*t*(t*t-1),p);
     const s=A.s,x=A.N,y=B.N,T=BigInt(t);
     const num=(T*T+1n)**2n,den=4n*T*(T*T-1n);
     const literal=s*s*(x-y)**2n*num*num-2n*s*(x+y)*(x*y-s*s)*num*den+(x*y+s*s)**2n*den*den;
     const ux=x*x*(x*x-s*s)**2n*((x*x+s*s)**2n-4n*s*x*(x*x-s*s)*T);
     const uy=y*y*(y*y-s*s)**2n*((y*y+s*s)**2n-4n*s*y*(y*y-s*s)*T);
     ok(chi(C,p)*chi(M(ux),p)*chi(M(uy),p)*chi(M(literal),p)===1,"homogeneous true gauge");
     actual++;
   }
 }
}
ok(actual>500,"too few actual integer examples");
console.log(JSON.stringify({truePrivateGaugedBranches:actual}));
let integer=0;
for(let x=-16n;x<=16n;x++)for(let y=-17n;y<=17n;y++)for(let t=-9n;t<=9n;t++){
  const q=(x-y)**2n,c=(x*y+1n)**2n,b=(t*t+1n)**2n,d=4n*t*(t*t-1n),C=b-d*t;
  const P=q*t*t-2n*(x+y)*(x*y-1n)*t+c;
  const B=q*b*b-2n*(x+y)*(x*y-1n)*b*d+c*d*d;
  const H=z=>(z*z+1n)**2n-4n*t*z*(z*z-1n);
  const Z=b*q+4n*(1n-t*t)*c;
  ok(H(x)*H(y)===q*Z+P*(P-2n*q*(1n+t*t)),"integer H-product identity");
  ok(B===C*Z+4n*(t*t-1n)*b*P,"integer doubled identity");
  ok(C*H(x)*H(y)*B===q*B*B+P*B*(C*P-q*(2n*C*(1n+t*t)+4n*(t*t-1n)*b)),"integer square remainder");
  integer++;
}
console.log(JSON.stringify({exactIntegerIdentities:integer}));
