"use strict";
// Independent finite Laurent stress for the primitive nonzero-offset branch.
// Run: node experiments/check_support_native_fixed_carry_primitive_limit.js
function audit() {
  const A=(ok,msg)=>{if(!ok)throw Error(msg);};
  const N=(n,p)=>(n%p+p)%p;
  let samples=0,live=0,zeroPhase=0,nonreal=0,real=0,badOffset=0;
  const records=[];
  for(const [p,k] of [[11,0],[17,4],[23,-3],[47,0],[59,4]]) {
    const n=x=>N(x,p), F=x=>[n(x),0], Z=[0,0], O=[1,0], L=[0,1];
    const is0=a=>a[0]===0&&a[1]===0,
      add=(a,b)=>[n(a[0]+b[0]),n(a[1]+b[1])],
      neg=a=>[n(-a[0]),n(-a[1])],
      sub=(a,b)=>add(a,neg(b)),
      mul=(a,b)=>[n(a[0]*b[0]-a[1]*b[1]),n(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])],
      eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
    function pow(a,e){let z=O;for(;e;e=Math.floor(e/2),a=mul(a,a))if(e%2)z=mul(z,a);return z;}
    function div(a,b){A(!is0(b),"nonzero series leading coefficient");return mul(a,pow(b,p*p-2));}
    const flat=a=>new Map(is0(a)?[]:[[0,a]]), T=(a,e)=>new Map(is0(a)?[]:[[e,a]]),
      sign=(A)=>new Map([...A].map(([i,z])=>[i,neg(z)]));
    function insert(M,e,z){const a=add(M.get(e)||Z,z);if(is0(a))M.delete(e);else M.set(e,a);return M;}
    function plus(A,B){const C=new Map(A);for(const [j,b] of B)insert(C,j,b);return C;}
    const minus=(A,B)=>plus(A,sign(B));
    function times(A,B) {const C=new Map;for(const[i,a]of A)for(const[j,b]of B)insert(C,i+j,mul(a,b));return C;}
    const cube=A=>times(A,times(A,A)), cubic=A=>plus(cube(A),times(flat(F(k)),A));
    const r=(A,B)=>plus(flat(F(k)),plus(times(A,A),plus(times(A,B),times(B,B))));
    function first(A){if(!A.size)return [Infinity,Z];const e=Math.min(...A.keys());return[e,A.get(e)];}
    function pairWithScore(P,leading,C){
      const Q=T(leading,-1);
      for(let j=0;j<=4;j++){
        const S=minus(plus(cubic(P),cubic(Q)),flat(F(C)));
        const z=S.get(j-2)||Z;
        insert(Q,j,div(neg(z),mul(F(3),mul(leading,leading))));
      }
      A(first(minus(plus(cubic(P),cubic(Q)),flat(F(C))))[0]>=3,"exact cubic formal lifting");
      return Q;
    }
    function port(x,y,a,v){
      const j=minus(x,y),q=minus(a,v),h=minus(j,q);
      const G=minus(cubic(x),cubic(y)),D=minus(cubic(a),cubic(v)),d=minus(G,D),u=minus(a,x),s=minus(v,y);
      const N=times(minus(cubic(a),cubic(x)),minus(times(times(j,j),r(a,v)),times(G,q)));
      const De=times(times(j,G),minus(times(u,r(v,y)),times(s,r(a,x))));
      return {N,De,Hn:times(u,d),Hd:h};
    }

    const f=x=>n(x**3+k*x);
    let regular=0,slopeOne=0,oneParallel=0,bothParallel=0;
    function leq(Qn,Qd,d,e,msg){
      const [q0,v0]=first(Qd);
      A(q0<Infinity,"finite formal phase denominator");
      const diff=minus(Qn,Qd);
      A(first(diff)[0]>=q0+d,msg+" valuation");
      A(eq(div(diff.get(q0+d)||Z,v0),e),msg+" coefficient");
    }
    let seen=0;
    for(let x=0;x<p;x++)for(let u=0;u<p;u++)for(let v0=0;v0<p;v0++)for(let b0=0;b0<p;b0++) {
      if((13*x+19*u+23*v0+7*b0)%211!==0||new Set([x,u,v0,b0].map(a=>n(a*a))).size!==4||
         new Set([x,u,v0,b0].map(f)).size!==4||seen>=26)continue;
      seen++;
      const S1=F(x+v0),S2=F(u+b0),a=F(x-v0),b=F(b0-u),
        [X,U,V,B]=[x,u,v0,b0].map(z=>flat(F(z)));
      const C=n(f(x)+f(u)),D=n(f(v0)+f(b0));
      const AA=T(O,-1);
      for(let rr=0;rr<3;rr++)for(let tt=0;tt<3;tt++) {
        const rho=neg(pow(L,rr)),sigma=neg(pow(L,tt)),eta=div(sigma,rho);
        const W=pairWithScore(AA,rho,C);
        const cases=[
          [F(2),F(3),1],
          [L,F(2),1],
          [neg(L),F(2),1],
          [O,F(2),tt===rr?2:1],
          [neg(O),Z,tt===rr?4:3],
          [neg(div(O,eta)),Z,tt===rr?4:3],
          [neg(O),div(add(S1,div(S2,rho)),F(2)),tt===rr?4:0],
        ];
        for(const [lambda,beta,mode] of cases){
          if(!mode)continue;
          const lambda2=mul(eta,lambda), Yr=plus(T(lambda,-1),flat(beta)),
            Vr=pairWithScore(Yr,mul(sigma,lambda),D);
          const F0=port(X,Yr,AA,V),G0=port(B,W,Vr,U);
          const Qn=times(F0.N,G0.N),Qd=times(F0.De,G0.De);
          if(!Qd.size)continue;
          if(mode===1){
            if(eq(lambda,neg(O))||eq(lambda2,neg(O)))continue;
            const C0=add(mul(sub(O,div(O,lambda)),a),div(mul(sub(div(O,lambda2),O),b),rho));
            leq(Qn,Qd,1,C0,"both nonparallel");
            regular++;
          }
          if(mode===2){
            const C0=mul(beta,sub(a,div(b,rho)));
            leq(Qn,Qd,2,C0,"both slope one");
            slopeOne++;
          }
          if(mode===3){
            const C0=eq(lambda,neg(O)) ? add(neg(a),mul(eta,div(b,rho))) :
              add(mul(sub(O,div(O,lambda)),a),div(b,rho));
            leq(Qn,Qd,1,C0,"exactly one parallel");
            oneParallel++;
          }
          if(mode===4){
            const K1=add(mul(F(2),S1),beta),K2=add(mul(F(2),S2),mul(rho,beta));
            if(is0(K1)||is0(K2))continue;
            const C0=add(sub(div(b,rho),a),mul(mul(F(3),beta),sub(div(a,K1),div(b,K2))));
            leq(Qn,Qd,1,C0,"both parallel");
            const s=S1,t=div(S2,rho);
            if(eq(beta,div(add(s,t),F(2)))){
              const simple=mul(mul(F(2),sub(t,s)),add(div(a,add(mul(F(5),s),t)),div(div(b,rho),add(s,mul(F(5),t)))));
              A(eq(simple,C0),"quadratic-cut form of parallel jet");
            }
            bothParallel++;
          }
        }
      }
    }
    samples+=regular+slopeOne+oneParallel+bothParallel;
    records.push({p,k,regular,slopeOne,oneParallel,bothParallel});
  }
  A(samples>6000&&records.every(a=>a.slopeOne>0&&a.bothParallel>0),"all four exact mixed-anchor infinity cases");
  return {samples,records};
}
const result=audit();
if(typeof console!=="undefined")console.log(JSON.stringify(result));