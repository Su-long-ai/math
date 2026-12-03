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
  const P=a=>sum(cub(a),times(cn(kappa),a)),R=(a,v)=>sum(sq(a),times(a,v),sq(v),cn(kappa));
  const a=term(-1,one);
  function phase(a,v,i) {
    const C=minus(times(minus(a,cn(x)),R(v,cn(y[i]))),times(minus(v,cn(y[i])),R(a,cn(x))));
    const co=minus(times(cn(j[i]*j[i]),R(a,v)),times(cn(G[i]),minus(a,v)));
    return quot(times(minus(P(a),cn(f(x))),co),times(cn(j[i]*G[i]),C));
  }
  function voltage(a,v,i){
    const r=minus(a,v),D=minus(P(a),P(v));
    return quot(times(r,minus(D,cn(G[i]))),minus(r,cn(j[i])));
  }
  const a1=plus(a,term(1,omega));
  let sameSlope=0,finiteGap=0,highMate=0,smallMate=0,opposite=0;
  for(let i=0;i<2;i++){
    for(const mu of [2,3,5,7]){
      const mu0=F(mu),v=term(-1,mu0),v1=plus(v,term(1,neg(div(omega,mul(mu0,mu0)))));
      const Z=minus(voltage(a1,v1,i),voltage(a,v,i));
      check(eq(coeff(Z,-1),mul(F(6),omega)),"ordinary equal-slope voltage drift");
      sameSlope++;
    }
    for(const r of [0,mod(2*j[i])]){
      const v=minus(minus(a,cn(r)),term(1,one)),v1=minus(v,term(1,omega));
      const drift=minus(phase(a1,v1,i),phase(a,v,i));
      const pred=div(mul(F(6*j[i]),omega),F(G[i]*(2*j[i]+r)**2));
      check(eq(coeff(drift,-2),pred),"regular finite-gap phase drift");
      finiteGap++;
    }
    for(const V of [1,2,3,7]){
      const v=term(-2,F(V)),v1=plus(v,term(3,F(2)));
      const drift=minus(phase(a1,v1,i),phase(a,v,i));
      check(lead(drift)===0&&eq(coeff(drift,0),div(mul(F(2*j[i]),omega),F(G[i]))),"large mate phase drift");
      highMate++;
    }
    for(const V of [1,2,3,7]){
      const aa=term(-2,one),aa1=plus(aa,term(2,omega)),v=term(-1,F(V)),del=div(mul(F(-6),omega),F(j[i])),v1=plus(v,term(0,del));
      const ratio=quot(phase(aa1,v1,i),phase(aa,v,i));
      check(eq(coeff(ratio,1),neg(div(del,F(V)))),"sublinear mate phase drift");
      smallMate++;
    }
    const L=div(F(3*G[i]),F(j[i]*j[i]));
    for(const mu of [omega,omegabar]){
      const mup=mul(mu,mu);
      function mate(M,Q){
        const M2=mul(M,M),d=neg(div(L,mul(F(3),M2)));
        const g=div(sub(sub(Q,mul(F(3),mul(M,mul(d,d)))),mul(F(kappa),M)),mul(F(3),M2));
        return sum(term(-1,M),term(0,d),term(1,g));
      }
      const v=mate(mu,F(kappa)),v1=mate(mup,sub(F(kappa),mul(F(3),omega)));
      const S=minus(voltage(a1,v1,i),voltage(a,v,i)),pred=add(mul(F(6),omega),div(mul(F(j[i]),mul(L,sub(mup,mu))),F(3)));
      check(eq(coeff(S,-1),pred)&&!z(add(pred,[mod(pred[0]-pred[1]),mod(-pred[1])])),"opposite cube slopes have a nonzero trace defect");
      const P0=phase(a,v,i),P1=phase(a1,v1,i);
      check(eq(coeff(P0,-1),coeff(P1,-1)),"reciprocal long leading matches at L=3G/j²");
      opposite++;
    }
  }
  function h(w){return add(add(one,w),mul(w,w));}
  let signs=0;
  for(const A of [omega,omegabar])for(let z0=0;z0<q;z0++){
    const W=F(z0),A2=mul(A,A),Az=mul(A,W),A2z=mul(A2,W);
    const f1=sub(mul(h(Az),sub(one,A2z)),mul(h(A2z),sub(one,Az)));
    const F1=mul(sub(A,A2),mul(W,mul(sub(one,W),add(F(2),W))));
    check(eq(f1,F1),"reciprocal phase cubic factor");
    const f2=sub(mul(A,mul(h(A2z),sub(one,Az))),mul(h(Az),sub(one,A2z)));
    const F2=mul(sub(A,one),mul(mul(sub(one,W),sub(one,W)),add(one,W)));
    check(eq(f2,F2),"direct phase cubic factor");
    signs+=2;
  }
  return {q,kappa,sameSlope,finiteGap,highMate,smallMate,opposite,signs};
}
function run(){return [17,23,29,41,47,59].flatMap(q=>[0,1,7].map(k=>test(q,k)));}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));