"use strict";
const check=(value,message)=>{if(!value)throw Error(message);};
function test(q,kappa){
  const mod=x=>(x%q+q)%q, f=x=>mod(x*x*x+kappa*x);
  const I=Array(q).fill(0);I[1]=1;for(let i=2;i<q;i++)I[i]=mod(-Math.floor(q/i)*I[q%i]);
  const F=x=>[mod(x),0],zero=[0,0],one=F(1),omega=[0,1],omegabar=[q-1,q-1];
  const add=(x,y)=>[mod(x[0]+y[0]),mod(x[1]+y[1])], neg=x=>[mod(-x[0]),mod(-x[1])],sub=(x,y)=>add(x,neg(y));
  const mul=(x,y)=>[mod(x[0]*y[0]-x[1]*y[1]),mod(x[0]*y[1]+x[1]*y[0]-x[1]*y[1])],z=x=>x[0]===0&&x[1]===0,eq=(x,y)=>z(sub(x,y));
  const inv=x=>{const xc=[mod(x[0]-x[1]),mod(-x[1])],N=mul(x,xc);check(N[0],"field inverse");return mul(F(I[N[0]]),xc);};
  const div=(x,y)=>mul(x,inv(y));
  const squareRoots=new Map();for(let i=0;i<q;i++)for(let j=0;j<q;j++){const x=[i,j];squareRoots.set(mul(x,x).join(","),x);}
  const bound=13, term=(e,c)=>new Map([[e,c]]), cn=x=>term(0,F(x)), coeff=(p,e)=>p.get(e)||zero;
  const plus=(p,s)=>{const r=new Map(p);for(const [e,c] of s)r.set(e,add(coeff(r,e),c));return r;};
  const minus=(p,s)=>plus(p,new Map([...s].map(([e,c])=>[e,neg(c)])));
  const times=(p,s)=>{const r=new Map();for(const [e,c] of p)for(const [d,a] of s)if(e+d<=bound)r.set(e+d,add(coeff(r,e+d),mul(c,a)));return r;};
  const sum=(...ps)=>ps.reduce(plus),prod=(...ps)=>ps.reduce(times);
  const lead=p=>Math.min(...[...p].filter(([e,c])=>!z(c)).map(([e,c])=>e));
  function inverse(p){
    const l=lead(p),a=inv(coeff(p,l)),out=term(-l,a);
    for(let i=1;i<=bound+l;i++){
      let v=zero;for(let j=1;j<=i;j++)v=add(v,mul(coeff(p,l+j),coeff(out,i-j-l)));
      out.set(i-l,neg(mul(a,v)));
    }
    return out;
  }
  const quot=(p,s)=>times(p,inverse(s)), sq=p=>times(p,p), cub=p=>prod(p,p,p);
  function sqrt(p,goal){
    const l=lead(p);check(l%2===0,"integer expansion");
    const a=goal||squareRoots.get(coeff(p,l).join(","));
    check(a&&eq(mul(a,a),coeff(p,l)),"square root leading");
    const out=term(l/2,a),v=inv(mul(F(2),a));
    for(let i=1;i<=bound-l/2;i++){
      let n=coeff(p,l+i);
      for(let j=1;j<i;j++)n=sub(n,mul(coeff(out,l/2+j),coeff(out,l/2+i-j)));
      out.set(l/2+i,mul(v,n));
    }
    return out;
  }
  const x=1,y=[2,3],j=y.map(Y=>x-Y),G=y.map(Y=>mod(f(x)-f(Y))),J=j[0]-j[1];
  check(G.every(Y=>Y!==0),"source score unit");
  const poly=a=>sum(cub(a),times(cn(kappa),a)), R=(a,v)=>sum(sq(a),times(a,v),sq(v),cn(kappa));
  const H=r=>quot(times(minus(r,cn(j[0])),minus(r,cn(j[1]))),times(cn(J),sq(r)));
  const C=r=>plus(cn(G[0]),quot(prod(cn(j[1]*(G[0]-G[1])),minus(r,cn(j[0]))),times(cn(J),r)));
  const Delta=(A,r)=>times(cn(I[3]),sum(prod(cn(4),A,H(r)),times(cn(4),quot(C(r),r)),minus(cn(-4*kappa),sq(r))));
  function phases(A,r,goal){
    const u=sqrt(Delta(A,r),goal),a=times(cn(I[2]),plus(u,r)),v=times(cn(I[2]),minus(u,r));
    return j.map((d,i)=>{
      const X=minus(times(minus(a,cn(x)),R(v,cn(y[i]))),times(minus(v,cn(y[i])),R(a,cn(x))));
      const Z=minus(times(cn(d*d),R(a,v)),times(cn(G[i]),r));
      return quot(times(minus(poly(a),cn(f(x))),Z),times(cn(d*G[i]),X));
    });
  }
  let infinity=0, vertical=0, split=0;
  for(const alpha of [1,4,7])for(const A of [1,2,3])for(const beta of [0,2,-1]){
    if(!mod(A+alpha))continue;
    const lambda=div(F(A),F(A+alpha)),r=term(-1,one),rr=plus(times(term(0,lambda),r),term(0,div(F(beta),F(A+alpha))));
    const slope=w=>div(add(w,one),sub(w,one)), K=(i,w)=>sub(F(-y[i]),mul(F(x+y[i]),w));
    for(const w of [omega,omegabar])for(const wp of [omega,omegabar]){
      const base=phases(cn(A),r,slope(w)),target=phases(cn(A+alpha),rr,mul(lambda,slope(wp)));
      const parity=eq(w,wp)?1:-1, leading=mul(F(parity),lambda),M=target.map((theta,i)=>quot(theta,base[i]));
      check(M.every(m=>eq(coeff(m,0),leading)),"common leading ratio");
      const d=div(F(A),F(J)),dd=div(F(A+alpha),F(J)),dg=sub(d,div(dd,lambda));
      const L=j.map((ji,i)=>add(mul(div(F(ji*ji),F(G[i])),dg),sub(K(i,w),div(K(i,wp),lambda))));
      check(eq(div(coeff(minus(M[0],M[1]),1),leading),sub(L[0],L[1])),"two distinct stretch coefficients");
      infinity++;
    }
  }
  for(let a=1;a<q;a++)for(const beta of [1,3,-1]){
    if(j.some(ji=>mod(a-ji)===0||mod(a+2*ji)===0))continue;
    const A=term(-2,one),r=cn(a),rr=plus(r,term(2,F(beta)));
    const base=phases(A,r),target=phases(A,rr); // identical nonzero leading chosen by the root table
    const logH=I[mod(a-j[0])]+I[mod(a-j[1])]-2*I[a];
    for(let i=0;i<2;i++){
      const m=quot(target[i],base[i]);
      check(eq(coeff(m,0),one)&&z(coeff(m,1)),"same sign branch");
      check(eq(coeff(m,2),F(beta*(3*I[2]*logH-I[mod(a+2*j[i])]))),"fixed-A differential leading");
    }
    vertical++;
  }
  for(const beta of [1,2,3,5,7]){
    const r=term(-1,one),A=quot(minus(plus(sq(r),cn(4*kappa)),times(cn(4),quot(C(r),r))),times(cn(4),H(r)));
    check(lead(Delta(A,r))>4,"untranslated discriminant zero");
    const rr=plus(r,quot(cn(beta),A)),primed=Delta(A,rr);
    check(lead(primed)===1&&eq(coeff(primed,1),div(F(-8*beta),F(3*J))),"distinct midpoint divisors");
    split++;
  }
  return {q,kappa,infinity,vertical,split};
}
function run(){return [17,23,29,41,47,59].flatMap(q=>[0,1,7].map(k=>test(q,k)));}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
