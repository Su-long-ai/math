/* Exact native finite-tail reflection regression. No external dependencies.
 * Run node experiments/b09_middle_reflected_finite_tail_jets.mjs.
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

  let identities=0,tuned=0,anchorJets=0;
  const ev=(u,v,z,w)=>{
    const U=kernel([K(u),K(v)],[K(z),K(w)]);
    const m=red((U.D[0].get(0)||0)+(U.N[0].get(0)||0));
    if(m!==red((u-w)*(z-v)*(z+v-w-u)))throw Error("literal Delta + N reflection");
    ++identities;
  };
  for(let i=0;i<10*p;++i)ev((i*i+1)%p,(3*i+5)%p,(2*i*i+i+7)%p,(i*i*i+4)%p);
  for(let z=1;z<Math.min(p,9);++z)for(let t0=1;t0<Math.min(p,9);++t0)
   for(let A0=1;A0<Math.min(p,9);++A0) {
    if(!red(A0+1))continue;
    const beta=div(z*t0*(A0-1),2*(A0+1)), c2=div(-t0,3), b2=div(t0,6);
    const u=V(add(add(M(-1,-1),M(c2,2)),M(5,4)));
    const v=V(add(add(M(-z),M(b2,2)),M(beta,3)));
    const W=V(M(1,-1));
    const score=S(S(f(K(z)),f(W)),S(f(u),f(v)))[0];
    check([score.get(0)||0,score.get(1)||0],[t0,0],"fixed score difference");
    const U=kernel([u,v],[K(z),W]);
    check([U.D[0].get(0)||0,U.N[0].get(0)||0,U.D[0].get(1)||0,U.N[0].get(1)||0],
       [0,0,-2*beta-z*t0,2*beta-z*t0],"reflected switch simultaneous first coefficients");
    check(phase([u,v],[K(z),W],-3,-3),[A0],"reflected leaf varied free leading phase");
    ++tuned;
    for(const x of [1+z%4])for(const y of [5+(t0+A0)%3]) {
      const j=red(x-y), w=red(z+y), dy=dp(y);
      if(!j||!w||!dp(x)||!dy)continue;
      const c=div(qq(x,y),j), cx=red(1-div(dy,j*j)), vv=red(-z);
      const psi=div(qq(vv,y),vv-y), az=[T(x,1),T(y,2)];
      check(lder(az,[u,v],1,0,2),[
        inv(j),cx+1,(2*vv-c)*cx-2*psi-x
      ],"three reflected leaf X coefficients");
      check(lder(az,[u,v],2,0,1),[
        -inv(j)-inv(w),-2+div(x+2*y+c,j)+div(6*y,w)-div(dy,w*w)
      ],"reflected leaf Y double pole"); 
      ++anchorJets;
    }
   }
  return {p,kappa,identities,tuned,anchorJets};
}
for(const p of [7,11,13,17,19,31,43,61,73,101,109])
 for(const kappa of [0,-3,7]) console.log(test(p,kappa));
