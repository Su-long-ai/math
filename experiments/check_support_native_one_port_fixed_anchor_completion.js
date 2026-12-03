"use strict";
function assert(t,s){if(!t)throw Error(s);}
function field(q,k) {
  const m=x=>(x%q+q)%q,R=(x,y)=>m(x*x+x*y+y*y+k),P=x=>(x=m(x),m(x*x*x+k*x)),inv=Array(q).fill(0);
  inv[1]=1;for(let i=2;i<q;i++)inv[i]=m(-Math.floor(q/i)*inv[q%i]);
  const div=(a,b)=>m(a*inv[m(b)]),sign=x=>Math.min(m(x),m(-x));
  const clean=xs=>xs.every(u=>m(u)!==0)&&new Set(xs.map(sign)).size===xs.length&&new Set(xs.map(x=>sign(P(x)))).size===xs.length;
  function phase(e,d) {
    const [x,y]=e,[a,v]=d,j=m(x-y),r=m(a-v),G=m(P(x)-P(y)),D=m(P(a)-P(v)),N=m(P(a)-P(x));
    const B=m(j*j*R(a,v)-G*r),C=m((a-x)*R(v,y)-(v-y)*R(a,x));
    if(!j||!r||!G||!D||!N||!m(j-r)||!B||!C)return null;
    return [div(r*(G-D),j-r),div(N*B,j*G*C)];
  }
  const badA=(a,[x,y])=>m((a-y+div(P(x)-P(y),(x-y)**2))*(a-x)+R(a,x))===0;
  return {m,div,clean,phase,badA};
}
function run(){
  let seed=234809811;const rand=q=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%q);
  let tested=0,max=[0,0,0,0];
  for(const q of [47,71,101])for(const k of [0,1,-7]) {
    const g=field(q,k);
    for(let r=0;r<4;r++)for(let z=0;z<14;z++){
      const e=[1+rand(q-1),1+rand(q-1)],a=1+rand(q-1),b=1+rand(q-1),i=r>>1,j=r&1;
      if(!g.clean(e.concat(a,b))||(!i&&g.badA(a,e))||(!j&&g.badA(b,e)))continue;
      const A=[],B=[];
      for(let t=1;t<q;t++) {
        if(g.clean(e.concat(a,t))) {const F=g.phase(e,i?[t,a]:[a,t]);if(F)A.push([t,F]);}
        if(g.clean(e.concat(b,t))) {const F=g.phase(e,j?[t,b]:[b,t]);if(F)B.push([t,F]);}
      }
      const D=new Map();
      for(const [x,F] of A)for(const [y,G] of B){
        if(!g.clean(e.concat(a,x,b,y)))continue;
        const C=q*g.m(G[0]-F[0])+g.div(G[1],F[1]),v=(D.get(C)||0)+1;
        D.set(C,v);tested++;max[r]=Math.max(max[r],v);
        assert(v<=(r===0?20:35),"Bezout ledger");
      }
    }
  }
  const X=[115,91,39,85],Y=[80,67,21,20],E=[87,72],g=field(743,0);
  const F=g.phase(E,X.slice(0,2)),G=g.phase(E,Y.slice(0,2)),beta=[g.m(G[0]-F[0]),g.div(G[1],F[1])];
  const P=x=>BigInt(x)**3n,U=P(Y[0])+P(Y[2])-P(X[0])-P(X[2]);
  const h=r=>P(r[0])+P(r[2])-P(r[1])-P(r[3]),A=U-(P(Y[0])-P(X[0])),B=U-(P(Y[1])-P(X[1]));
  assert(U===-1058933n&&h(X)===212498n&&h(Y)===212498n,"integer levels");
  assert(A!==0n&&B!==0n&&A===P(Y[2])-P(X[2])&&B===P(Y[3])-P(X[3]),"companion differences");
  for(let i=0;i<4;i++) {
    const j=i>>1,k=i&1;
    assert((j||!g.badA(X[j],E))&&(k||!g.badA(Y[k],E)),"live anchor");
  }
  return {tested,max,literal:{beta,upperShift:String(U),companions:[String(A),String(B)]}};
}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));