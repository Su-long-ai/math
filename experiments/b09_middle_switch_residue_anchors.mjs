/* Sparse exact Laurent replay for paired-switch residues and the equal-score beta second jet.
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

  let count=0,bet=0;
  const primes=[];
  for(let z=1;z<p;++z)for (let X0=1;X0<=6;++X0)for(let Y0=7;Y0<=11;++Y0){
    if(!red(X0-Y0)||!dp(X0)||!dp(Y0)||!red(z-X0)||!qq(z,X0)||!red(z+Y0))continue;
    const j=red(X0-Y0), An=[T(X0,1),T(Y0,2)];
    for(let rho=1;rho<p;++rho)if(red(rho*rho*rho-1)===0){
      const U=V(add(M(X0),M(div(dp(X0),rho),1))),
            Vv=V(add(M(rho,-1),M(div(kappa*(1-rho),3*rho*rho),1)));
      const a=[U,Vv],b=[K(z),V(M(1,-1))];
      const {D,R,N}=kernel(An,a);
      const DN=add(mul(M(dp(Y0)),N[1]),mul(M(dp(X0)),N[2]));
      const dr=rat(DN,mul(D[0],R[0]),-1,-1);
      check(dr,[div(-dp(Y0)*rho,j*dp(X0)*dp(X0))],"switch-curve derivative residue");
      if(rho===1){
        const vf=(s)=>s*s*s+kappa*s;
        check(phase(a,b,0,0),[div(2*(vf(X0)-vf(z)),3)],"switch FH same-tail leading");
      } else {
        check(phase(a,b,-2,-2),[rho*(z-X0)],"switch FH primitive-tail leading");
      }
      ++count;
    }
    for(let k=1;k<p;++k)if(red(3*k*k+5)===0){
      const C=div(qq(X0,Y0),j), Cx=div(2*X0+Y0-C,j), Cy=div(X0+2*Y0+C,j);
      const dy=red(dp(Y0)), dx=red(dp(X0));
      const tc=red(dy*Cx+dx*Cy), tj=red(dy-dx), ts=red(dy+dx);
      function beta(zz) {
        const gap=add(M(1,-1),M(-zz)), sum=add(M(k,-1),M(div(k*zz,5)));
        const v0=V(mul(sub(sum,gap),M(inv(2)))),u0=V(mul(add(sum,gap),M(inv(2))));
        const J1=lder(An,[u0,v0],1,2,2)[0],J2=lder(An,[u0,v0],2,2,2)[0];
        return red(dy*J1+dx*J2);
      }
      const jet=red(-2*tc-div(19*tj,8)-div(21*k*ts,40));
      check([red(beta(z)-beta(0))],[z*jet],"equal-score beta second head jet");
      ++bet;
    }
    // bounded sample per prime with separate heads and nonzero anchor factors
    if(count>300)break;
  }
  return {p,kappa,count,bet};
}
for(const p of [7,13,19,31,43,61,67,73,101,103,109])for(const k of [0,-3,7])
  console.log(test(p,k));
