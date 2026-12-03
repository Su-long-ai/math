// Physical root-scale HS ledger sanity check on exact A08 records and four frequencies.
// Run: node experiments/check_support_root_scale_native_hs_dominance.js
function run(){
  const p=10007,pb=BigInt(p),m=x=>(x%p+p)%p,toR=x=>Number(x%pb),P=x=>m(x*x*x),Q=(x,y)=>m(x*x+x*y+y*y),
    pow=(x,n)=>{let v=1;for(;n;n>>=1,x=m(x*x))if(n&1)v=m(v*x);return v;},I=x=>pow(x,p-2);
  const B=[5661696n,10893168n,54336n,2808n],V=[289n,78n,2809n,2808n];
  const A=Array.from({length:8},(_,i)=>B.map((b,j)=>pb*b+BigInt(i+1)*V[j]));
  const all=A.flat(),N=new Map(),t=([x,y,z,w])=>x**3n-y**3n-z**3n+w**3n;
  if(new Set(all.map(toR)).size!==32||A.some(s=>t(s)!==t(A[0]))||!t(A[0])||t(A[0])%pb)throw Error("exact fixture");
  for(const x of all)for(const y of all)if(x!==y){const g=m(P(toR(x))-P(toR(y)));N.set(g,1+(N.get(g)||0));}
  const R=A.map((s,i)=>({i,s:s.map(toR),w:1/N.get(m(P(toR(s[0]))-P(toR(s[1]))))}));
  const C=R.slice(0,2),L=R.slice(2,5),F=R.slice(5,8);
  const log=[];for(let g=2;g<p;g++){let z=1,k=0,ls=[];do{ls[z]=k++;z=m(z*g);}while(z!==1);if(k===p-1){Object.assign(log,ls);break;}}
  const Z=()=>[0,0], plus=(a,b)=>[a[0]+b[0],a[1]+b[1]], times=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
  const amp=(x,y,a,b,xi,chi,sgn)=>{
    const j=m(x-y),r=m(a-b),g=m(P(x)-P(y)),d=m(P(a)-P(b)), h=m(j-r),
      B=m((a-x)*Q(b,y)-(b-y)*Q(a,x)), N=m(Q(a,b)-g*r*I(m(j*j))),
      A=m(P(a)-P(x));
    if(!j||!r||!h||!g||!d||g===d||!B||!N||!A)return null;
    const Q0=m(m(m(j*I(g))*A)*m(N*I(B))), H=m((a-x)*(g-d)*I(h)),
      ang=2*Math.PI*(sgn*xi*H/p+chi*log[Q0]/(p-1));
    return [Math.cos(ang),Math.sin(ang)];
  };
  let words=0,err=0,cases=0;
  for(const [xi,chi] of [[0,0],[0,1],[1,0],[1,1]]){
    let allWords=0;
    for(const l of L)for(const f of F){
      let prod=Z(),direct=Z();const [a,b]=l.s,[a2,b2]=f.s;
      for(const r of C){
        const [x,y,z]=r.s,A=amp(x,y,a,b,xi,chi,-1),B=amp(x,z,a2,b2,xi,chi,1);
        const lhs=A?A.map(g=>r.w*l.w*g):Z(), rhs=B?B.map(g=>r.w*f.w*g):Z();
        prod=plus(prod,times(lhs,rhs));
        if(A&&B){allWords++;const W=times(A,B);direct=plus(direct,W.map(g=>r.w*r.w*l.w*f.w*g));}
      }
      err=Math.max(err,Math.hypot(prod[0]-direct[0],prod[1]-direct[1]));cases++;
    }
    if(!words)words=allWords;
    else if(words!==allWords)throw Error("frequency-dependent live decisions");
  }
  if(err>1e-12||!words)throw Error("boundary factorization");
  return {roots:all.length,cases,words,maxError:err};
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
