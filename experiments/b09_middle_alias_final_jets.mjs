/* Alias first-two jet and projective residual-pole checks, exact in F_p.
 * Standalone: node experiments/b09_middle_alias_final_jets.mjs
 * The counting argument and the all-characteristic geometry are in the note.
 */
"use strict";
function test(p,kappa) {
  const red=x=>(x%p+p)%p, inv=x=>{x=red(x);if(!x)throw new Error("inverse of zero");let a=1,k=p-2;while(k){if(k&1)a=red(a*x);x=red(x*x);k>>=1;}return a;};
  const div=(x,y)=>red(x*inv(y));
  const M=(c,e=0)=>new Map(red(c)?[[e,red(c)]]:[]);
  function add(a,b){const c=new Map(a);for(const [i,x] of b){const r=red(x+(c.get(i)||0));if(r)c.set(i,r);else c.delete(i);}return c;}
  const neg=a=>new Map([...a].map(([i,c])=>[i,p-c]));
  const sub=(a,b)=>add(a,neg(b));
  function mul(a,b){let c=M(0);for(const [i,x] of a)for(const [j,y] of b)c=add(c,M(x*y,i+j));return c;}
  const min=a=>Math.min(...a.keys());
  function rat(a,b,lo,hi){
    const r=new Map(), m=min(b), ia=inv(b.get(m));
    for(let i=min(a)-m;i<=hi;++i){
      let c=a.get(i+m)||0;
      for(const [j,d] of b)if(j>m)c=red(c-d*(r.get(i+m-j)||0));
      r.set(i,red(c*ia));
    }
    return Array.from({length:hi-lo+1},(_,i)=>r.get(i+lo)||0);
  }
  const K=x=>[M(x),M(0),M(0)];
  const T=(x,i)=>{const d=K(x);d[i]=M(1);return d;};
  const V=(a,b=M(0),c=M(0))=>[a,b,c];
  const A=(a,b)=>a.map((x,i)=>add(x,b[i]));
  const S=(a,b)=>a.map((x,i)=>sub(x,b[i]));
  const X=(a,b)=>[mul(a[0],b[0]),...([1,2].map(i=>add(mul(a[0],b[i]),mul(a[i],b[0]))))];
  const Q=(x,y)=>A(A(X(x,x),X(x,y)),A(X(y,y),K(kappa)));
  const f=x=>A(X(X(x,x),x),X(K(kappa),x));
  function kernel([x,y],[z,w]) {
    const D=S(X(S(x,y),Q(z,w)),X(S(z,w),Q(x,y)));
    const R=S(f(z),f(x)), N=S(X(S(z,x),Q(w,y)),X(S(w,y),Q(z,x)));
    return {D,R,N};
  }
  function lder(A,B,i,lo,hi){
    const {D,R,N}=kernel(A,B);
    const [a,b,c]=[D,R,N].map(x=>rat(x[i],x[0],lo,hi));
    return a.map((x,k)=>red(x+b[k]-c[k]));
  }
  function phase(A,B,lo,hi){
    const {D,R,N}=kernel(A,B);return rat(mul(D[0],R[0]),N[0],lo,hi);
  }
  function phaseRatio(A,B,C,lo,hi){
    const U=kernel(B,C),V=kernel(A,B);
    return rat(mul(mul(U.D[0],U.R[0]),V.N[0]),mul(mul(V.D[0],V.R[0]),U.N[0]),lo,hi);
  }
  const dp=x=>red(3*x*x+kappa), qq=(u,x)=>red(u*u+u*x+x*x+kappa);
  const check=(ans,exp,name)=>{if(ans.length!==exp.length||!ans.every((x,i)=>x===red(exp[i])))throw new Error([name,p,kappa,ans,exp].join(" "));};

  let trials=0, rational=0, conic=0, secondZeros=0;
  const cubes=Array.from({length:p},(_,i)=>i).filter(i=>red(i*i*i-1)===0);
  const score=x=>red(x*x*x+kappa*x);
  for(let x=1;x<Math.min(6,p);++x) for(let y=6;y<Math.min(11,p);++y)
    for(let z=0;z<p;z+=Math.max(1,Math.floor(p/13))) for(let u=0;u<p;++u) {
      if(score(u)!==score(z)||!red(x-y)||!dp(x)||!dp(y)||!red(u-x)||!qq(u,x))continue;
      if(u===z || kappa===0) ++rational;
      else { if(qq(u,z))throw new Error("alias outside conic"); ++conic; }
      const j=red(x-y),c=div(qq(x,y),j);
      const cx=div(2*x+y-c,j),cy=div(x+2*y+c,j);
      for(const rho of cubes) {
        const U=div(qq(u,x),u-x);
        const rho1=div(kappa*(1-rho),3*rho*rho);
        const anchor=[T(x,1),T(y,2)];
        // There is explicitly no t^1 head correction or t^0 tail correction.
        // Arbitrary higher corrections do not enter these derivative jets.
        const alias=[V(add(M(u),M(x+2*y+z,2))),V(add(add(M(rho,-1),M(rho1,1)),M(z-x,2)))];
        check(lder(anchor,alias,1,0,1),[
          inv(j)+div(u+2*x,qq(u,x)),
          div(cx+2+div(6*x,u-x)+div(dp(x),(u-x)*(u-x)),rho)
        ],"alias tangent x double polar jet");
        check(lder(anchor,alias,2,0,2),[
          -inv(j),div(cy-1,rho),-div((2*u+c)*cy+y+2*U,rho*rho)
        ],"alias score y simple polar jet");
        ++trials;
      }
    }
  const heq=(v,w)=>red(v[0]*w[1]-v[1]*w[0])===0;
  const h=(x,z)=>[red(z[0]+2*x*z[1]), red(z[0]*z[0]+x*z[0]*z[1]+(x*x+kappa)*z[1]*z[1])];
  const ph=(x,z)=>[red((z[0]+2*x*z[1])*z[1]),h(x,z)[1]];
  for(let x=0;x<p;++x)for(let y=0;y<p;++y) {
    if(score(x)===score(y)||!dp(x)||!dp(y)||!qq(x,y))continue;
    const r=[red(kappa-x*x-2*x*y), red(y+2*x)],s=[red(kappa-y*y-2*x*y),red(x+2*y)];
    if(!r.some(Boolean)||!s.some(Boolean))throw new Error("invalid second projective zero");
    if(!heq(ph(x,r),ph(x,[y,1]))||!heq(ph(y,s),ph(y,[x,1])))throw new Error("second zero formula");
    if(heq(r,s))throw new Error("distinct exact head scores have same second zero");
    if(red(r[0]*s[1]-r[1]*s[0])!==red(score(y)-score(x)))throw new Error("second zero resultant");
    ++secondZeros;
  }
  return {p,kappa,trials,rational,conic,secondZeros};
}
for(const p of [7,11,13,17,19,31,43,61,101,103,109])
 for(const kappa of [0,-3,7]) console.log(test(p,kappa));

// Independent finite check of the integer valuation ledger; written proof
// uses arbitrary nonnegative orders, including poles at infinity.
let shapes=0;
for(let a=0;a<=12;++a)for(let ap=a+1;ap<=13;++ap)
 for(const o of [0,1])for(const op of [0,1]) {
   const lim=a>o?(ap-op===a-o):(ap<=op);
   const first=(o-2-2*a)>=Math.min(-ap,op-2*ap);
   if(!lim||!first)continue;
   if(a!==0||ap!==1||o!==1||op!==1)throw new Error("extra local exceptional shape");
   ++shapes;
 }
if(shapes!==1)throw new Error("lost legitimate local shape");
console.log({localValuationShapes:shapes});
