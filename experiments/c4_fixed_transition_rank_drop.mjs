/* Exact BigInt rational + finite-field replay.
 * Run node experiments/c4_fixed_transition_rank_drop.mjs.
 * No libraries beyond Node's assert. The proof does not use these samples.
 */
"use strict";
const abs = (n) => n < 0n ? -n : n;
const gcd = (a,b) => { a=abs(a); b=abs(b); while(b) [a,b]=[b,a%b]; return a; };
function test(kk,raw,p=0n) {
  const red = (a) => p ? (a%p+p)%p : a;
  const norm = (a,b=1n) => {
    if (!b || p && !red(b)) throw new Error("zero denominator");
    if (p) {
      let x=red(b), m=p-2n, y=1n;
      while(m) { if(m&1n) y=red(x*y); x=red(x*x); m>>=1n; }
      return [red(a*y),1n];
    }
    const g=gcd(a,b)*(b<0n?-1n:1n);
    return [a/g,b/g];
  };
  const sum = ([a,b],[c,d]) => norm(a*d+c*b,b*d);
  const neg = ([a,b]) => [-a,b];
  const mul = ([a,b],[c,d]) => norm(a*c,b*d);
  const inv = ([a,b]) => norm(b,a);
  const eq = (a,b) => red(a[0]*b[1]-b[0]*a[1])===0n;
  const c=(x)=>norm(BigInt(x)), zero=c(0), one=c(1), kdim=7;
  const K=(x)=>[c(x),...Array(kdim).fill(zero)];
  const point=(x,i)=>{const v=K(x);if(i>=0)v[i+1]=one;return v;};
  const A=(x,y)=>x.map((e,i)=>sum(e,y[i]));
  const S=(x,y)=>A(x,y.map(neg));
  const M=(x,y)=>x.map((e,i)=>i?sum(mul(e,y[0]),mul(x[0],y[i])):mul(e,y[0]));
  const I=(x)=>{const z=inv(x[0]);return x.map((e,i)=>i?neg(mul(e,mul(z,z))):z);};
  const D=(x,y)=>M(x,I(y));
  const Q=(x,y)=>A(A(M(x,x),M(x,y)),A(M(y,y),K(kk)));
  const P=(x)=>A(M(M(x,x),x),M(K(kk),x));
  const dP=(x)=>sum(mul(c(3),mul(x[0],x[0])),c(kk));
  const score=([x,y])=>S(P(y),P(x));
  function sections([x,y],[z,w]){
    const Delta=S(M(S(x,y),Q(z,w)),M(S(z,w),Q(x,y)));
    const raw=S(P(z),P(x));
    const N=S(M(S(z,x),Q(w,y)),M(S(w,y),Q(z,x)));
    return [Delta,raw,N];
  }
  function phi(U,V){const [Delta,raw,N]=sections(U,V);return D(M(Delta,raw),N);}
  const [a0,a1,a2,a3,e02,e03,e12,e13]=raw;
  const a=point(a0,0), b=point(a1,1), e=K(a2), f=K(a3);
  const B02=e02.map((x,i)=>point(x,2+i)), B03=e03.map((x,i)=>point(x,4+i));
  const B12=[point(e12[0],6),K(e12[1])], B13=e13.map(K);
  const F01=[a,b], F23=[e,f];
  const C02=[a,e], C03=[a,f], C12=[b,e], C13=[b,f];
  const hol=(A0,A1,B0,B1)=>D(M(phi(A0,B0),phi(A1,B1)),M(phi(A0,A1),phi(B0,B1)));
  const s01=score(F01), s23=score(F23), s02=score(B02), s03=score(B03),
        s12=score(B12), s13=score(B13);
  const g1=S(A(s01,s12),s02), g2=S(A(s01,s13),s03), g3=S(A(s02,s23),s03);
  const t=S(s02,score(C02)), h=s01;
  const H1=hol(C02,C13,B02,B13), H2=hol(C03,C12,B03,B12);
  const times=(arr)=>arr.reduce(mul,one);
  function det(rows) {
    let acc=one; const r=rows.map(x=>x.slice());
    for(let i=0;i<r.length;++i){
      let k=i; while(k<r.length && eq(r[k][i],zero))++k;
      if(k===r.length)return zero;
      if(k!==i) {[r[i],r[k]]=[r[k],r[i]]; acc=neg(acc);}
      acc=mul(acc,r[i][i]); const pivot=inv(r[i][i]);
      for(let j=i+1;j<r.length;++j){
        let m=mul(r[j][i],pivot);
        for(let u=i;u<r.length;++u)r[j][u]=sum(r[j][u],neg(mul(m,r[i][u])));
      }
    }
    return acc;
  }
  const T=(F,x,y,u,v)=>sum(mul(dP(y),F[u+1]),mul(dP(x),F[v+1]));
  const t1=T(H1,...B02,2,3), t2=T(H2,...B03,4,5);
  const fact=times([dP(a),dP(b),dP(B12[0]),t1,t2]);
  const jac=det([g1,g2,g3,t,h,H1,H2].map(v=>v.slice(1)));
  if(!eq(jac,fact)&&!eq(jac,neg(fact)))throw new Error("seven-minor factorization");
  if(![g1,g2,g3].every(g=>eq(g[0],zero)))throw new Error("physical incidence");
  // Independent nonzero-polynomial certificate: choose z=x as a formal
  // specialization of the numerator, never evaluate a rational holonomy there.
  let witness=0;
  for(const [C,B,i] of [[C02,B02,2],[C03,B03,4]]){
    const eta=D(phi(C,B),phi(C.map(v=>[v[0],...K(0).slice(1)]),
                              B.map(v=>[v[0],...K(0).slice(1)])));
    const etaT=T(eta,...B,i,i+1); // normalization == derivative / value
    for(let w=-7;w<=7;++w){
      const z=[B[0][0],...K(0).slice(1)], W=K(w);
      const [Delta,R,N]=sections(B,[z,W]), [dd,rr,nn]=[Delta[0],R[0],N[0]];
      const dD=T(Delta,...B,i,i+1), dR=T(R,...B,i,i+1), dN=T(N,...B,i,i+1);
      const G=sum(sum(times([nn,rr,dD]),times([nn,dd,dR])),
                    neg(sum(times([rr,dd,dN]),times([etaT,nn,rr,dd]))));
      if(!eq(G,neg(times([nn,dd,dP(B[0]),dP(B[1])]))))throw new Error("z=x certificate");
      if(!eq(G,zero))++witness;
    }
  }
  return {jac:jac.map(String),t1:t1.map(String),t2:t2.map(String),witness};
}
const universal=[3,5,20,22,[-6,-1],[8,15],[-5,-2],[11,16]];
const genuine=[-8,-6,9,1,[15,18],[-18,-16],[-13,-3],[-11,5]];
function ensure(condition,message){if(!condition)throw new Error(message);}
const samples=[
  [0,universal,0n,"-880104173897543543046719622107022339000000","3771535443793113010510198225922399"],
  [1,universal,0n,"-1475728638201403982654248646656","5740469119296909546875"],
  [-1,genuine,41n,null,null],
];
for(const [k,raw,p,j0,j1] of samples){
  const out=test(k,raw,p);
  if(j0!==null)ensure(out.jac[0]===j0&&out.jac[1]===j1,"published Jacobian");
  ensure(out.witness>0,"nonzero projection witness");
  console.log({k,p:String(p),...out});
}
