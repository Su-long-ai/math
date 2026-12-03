"use strict";
// Crossed-prime formal Laurent stress with a nonzero modular old carry.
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
    const sources=[];
    for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){
      const S=[x,y,u,v], key=17*x+13*y+7*u+11*v;
      if(key%73!==0||new Set(S.map(x=>n(x*x))).size!==4||new Set(S.map(f)).size!==4)continue;
      if(n(f(x)+f(u)-f(y)-f(v))===0)continue;
      if(sources.length<300) sources.push(S);
    }
    for(const [xn,yn,un,vn] of sources) {
      const [x,y,u,v]=[xn,yn,un,vn].map(z=>flat(F(z)));
      const j=F(xn-yn),k0=F(un-vn),G=F(f(xn)-f(yn)),G2=F(f(un)-f(vn));
      const AA=T(O,-1);
      const C=n(f(xn)+f(un)), D=n(f(yn)+f(vn));
      for(const lambda of [L,mul(L,L)]) for(let a=0;a<3;a++){
        const lm2=mul(lambda,lambda),rho=neg(pow(lambda,a)),sigma=mul(lambda,rho);
        const beta2=add(sub(F(yn),mul(lambda,F(xn))),
           mul(div(lm2,rho),sub(F(vn),mul(lm2,F(un)))));
        const beta=div(beta2,F(2));
        if(is0(beta)){badOffset++;continue;}
        samples++;
        const VV=plus(T(lambda,-1),flat(beta));
        const W=pairWithScore(AA,rho,C), BB=pairWithScore(VV,mul(sigma,lambda),D);
        A(eq(BB.get(0)||Z,mul(sigma,beta)),"independently solved second root constant");
        const X=port(x,y,AA,VV),Y=port(BB,W,v,u);
        const Hn=plus(times(X.Hn,Y.Hd),times(Y.Hn,X.Hd)),Hd=times(X.Hd,Y.Hd);
        A(first(Hn)[0]>=first(Hd)[0],"literal graph voltage is bounded at this chosen primitive offset");
        const XX=port(AA,VV,x,y),YY=port(v,u,BB,W);
        const z1=sub(mul(F(2),G),mul(mul(lambda,mul(j,j)),beta2));
        const z2=sub(mul(F(2),G2),mul(mul(rho,mul(k0,k0)),beta2));
        const Tn=mul(rho,mul(z1,z2));
        for(const [R,S,Gs,sg] of [[X,Y,G,1],[XX,YY,G2,-1]]){
          const Hn=plus(times(R.Hn,S.Hd),times(S.Hn,R.Hd)),Hd=times(R.Hd,S.Hd);
          A(first(Hn)[0]>=first(Hd)[0],"literal directed H remains bounded");
          const [ie,in0]=first(times(R.N,S.N)), [de,d0]=first(times(R.De,S.De));
          A(de<Infinity,"nonzero direct phase denominator");
          const Td=mul(F(6*sg),mul(lm2,mul(j,mul(k0,mul(Gs,beta2)))));
          const expected=div(Tn,Td);
          if(is0(expected)){A(ie>de,"vanishing true phase at infinity");zeroPhase++;}
          else{
            A(ie===de && eq(div(in0,d0),expected),"literal outgoing/incoming residue-phase formula");
            live++;
            if(expected[1]===0){real++;if(records.length<3)records.push({p,k,source:[xn,yn,un,vn],rhoExponent:a,beta,expected,sg});}
            else nonreal++;
          }
        }
      }
    }
  }
  A(samples>4000&&live>8000&&zeroPhase>0&&real>0&&nonreal>0,"both admissible and excluded candidates were tested");
  return {samples,live,zeroPhase,nonreal,real,badOffset,records};
}
const result=audit();
if(typeof console!=="undefined")console.log(JSON.stringify(result));
