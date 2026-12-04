/* Sparse exact Laurent replay for candidate-rooted middle-curve jet formulas.
 * Run with Node; no dependencies. Does not claim every algebraic component
 * has a particular boundary type or that any unverified jet is nonzero.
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
  let fhd=0, larg=0,hdiag=0, ftl=0;
  for(let x=1;x<=6;++x)for(let y=7;y<=12;++y)for(let u=15;u<=22;++u) {
    if(!red(x-y)||!red(u-x)||!qq(u,x))continue;
    const j=red(x-y), c=div(qq(x,y),j);
    const cx=div(2*x+y-c,j), cy=div(x+2*y+c,j);
    const U=div(qq(u,x),u-x);
    const ref=[T(x,1),T(y,2)], varc=[K(u),V(M(1,-1))];
    check(lder(ref,varc,1,0,1),
      [inv(j)+div(u+2*x,qq(u,x)),cx+2+div(6*x,u-x)+div(dp(x),(u-x)*(u-x))],"finite head x jet");
    check(lder(ref,varc,2,0,2),
      [-inv(j),cy-1,-((2*u+c)*cy+y+2*U)],"finite head y jet");
    const Z=23;
    if(red(u-Z)&&red(u*u*u+kappa*u-Z*Z*Z-kappa*Z)){
      const other=[K(Z),V(M(1,-1))];
      const a=div(2*(u*u*u+kappa*u-Z*Z*Z-kappa*Z),3);
      check(phase(varc,other,0,1),[a,div(a*(u+Z),2)],"matched finite heads");
    }
    ++fhd;
    for(let s=0;s<p;++s)if(s&&red(3*s*s+5)===0){
      const ell=div(s+1,2),nu=div(s-1,2);
      const L=[V(add(M(ell,-1),M(31))),V(add(M(nu,-1),M(29)))];
      check(lder(ref,L,1,0,1),[inv(j),cx-div(5+3*s,4)],"both large x");
      check(lder(ref,L,2,0,1),[-inv(j),cy+div(5-3*s,4)],"both large y");
      ++larg;
    }
    const Zm=27, U0=2;
    const g=div(-1,3*U0*U0), g1=div(g+2*j,2*U0);
    if(red(g+2*j)){
      const L=[V(M(U0,-3)),V(sub(sub(M(U0,-3),M(g)),M(g1,1)))], B=[K(Zm),V(M(1,-2))];
      const h0=div(-g-2*j,2*j);
      check(phaseRatio(ref,L,B,0,1),[h0,0],"high diagonal phase ratio cancellation");
      check(lder(ref,L,1,0,1),[inv(j)-div(2,g+2*j),inv(U0*(g+2*j))],"high diagonal x jet");
      check(lder(ref,L,2,0,1),[-inv(j)+div(2,g+2*j),-inv(U0*(g+2*j))],"high diagonal y jet");
      ++hdiag;
    }
    for(let l=0;l<p;++l)if(red(l*l*l+1)===0&&red(u+Zm)){
      const L=[V(M(l,-1)),K(u)], B=[K(Zm),V(M(1,-1))];
      const factor=l===p-1?1:inv(l)-1;
      check(phase(L,B,-3,-2),[-1,-factor*(Zm-u)],"finite tail direct phase");
      ++ftl;
    }
  }
  return {p,kappa,fhd,larg,hdiag,ftl};
}
for(const p of [7,13,19,31,43,61,67,73,101,103,109])for(const kappa of [0,-3,7]) {
  // The formulas are formal and need separated anchor/leaf constants. Small
  // fields may make a chosen finite-head matching score zero; the checks skip it.
  console.log(test(p,kappa));
}

for(const p of [7,11,13,17,19,31,43,61,101]) {
  const red=x=>(x%p+p)%p, iv=t=>{for(let g=1;g<p;++g)if(red(t*g)===1)return g;throw new Error("zero denominator")};
  let cuts=0,zeros=0,groots=0;
  const eq=(a,b,m)=>{if(red(a-b))throw new Error(m);};
  for(let y=0;y<p;++y)for(let w=0;w<p;++w)if(red(w*w*w-y*y*y+1)===0) {
    const j=red(1-y), J=red(-w),d=red(1-y*y*y), k=red(w-y);
    if(!j||!J||!k||!red(k*k-1))continue;
    const mu=red(k-iv(k)),diff=red(d*(iv(J*J)-iv(j*j)));
    const L=red(w*k*(1-y-w)*iv((1-y)*(1-y)*(1-k)));
    eq(L*mu,diff,"critical-value homogeneous limit");
    if(L===0) {
      // Tangent to w^3-y^3=-1.
      const dy=red(w*w),dw=red(y*y),dd=red(dw-dy);
      const der=dw*k*(1-y-w)+w*dd*(1-y-w)-w*k*(dy+dw);
      if(!red(der))throw new Error("non-simple matched critical-value zero");
      ++zeros;
    }
    ++cuts;
  }
  for(const k of [0,-3,7])for(let Z=1;Z<=Math.min(7,p-1);++Z) {
    const f=t=>red(t*t*t+k*t), q=v=>red(v*v+Z*v+Z*Z+k);
    if(!q(Z))continue;
    const roots=[];
    for(let X=1;X<=Math.min(7,p-1);++X)if(f(X)!==f(Z))for(let b=1;b<=Math.min(7,p-1);++b)
      roots.push({X,b,rs:Array.from({length:p},(_,i)=>i).filter(v=>red(f(v)+b*q(v)-f(X))===0)});
    for(const {X,b,rs} of roots)for(let i=0;i<rs.length;++i)for(let j=i+1;j<rs.length;++j) {
      const a=rs[i],v=rs[j];
      if(!q(a)||!q(v))throw new Error("impossible head cofactor zero");
      if(red((a+2*Z)*iv(q(a))-(v+2*Z)*iv(q(v)))===0 && !rs.includes(Z))throw new Error("shared cutoff root");
      ++groots;
    }
    for(const L of roots)for(const R of roots)if(f(L.X)!==f(R.X))
      if(L.rs.filter(v=>R.rs.includes(v)).length>1)throw new Error("two common cubic boundary roots");
  }
  console.log({p,criticalLimitChecks:cuts,simpleRegularZeros:zeros,boundaryRootPairs:groots});
}
