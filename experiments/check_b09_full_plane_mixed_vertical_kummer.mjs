// Run: node experiments/check_b09_full_plane_mixed_vertical_kummer.mjs
import assert from 'node:assert/strict';

let rows=0, ownGood=0, pairGood=0, nonsplitGood=0, testedGrams=0, maxCorrelationPerP=0;
for(const p of [11,13,17,19,23,29,31,37,43,47,59,73]){
  const mod=x=>(x%p+p)%p;
  const U=Array.from({length:p},(_,i)=>i);
  const sqrt=new Map(U.map(x=>[mod(x*x),x]));
  const ns=U.find(x=>x&&!sqrt.has(x));
  const scal=x=>[mod(x),0], eq0=([a,b])=>a===0&&b===0;
  const add=([a,b],[c,d])=>[mod(a+c),mod(b+d)];
  const sub=([a,b],[c,d])=>[mod(a-c),mod(b-d)];
  const mul=([a,b],[c,d])=>[mod(a*c+ns*b*d),mod(a*d+b*c)];
  const sq=x=>mul(x,x), inv2=(p+1)/2;
  const doesNotVanish=(...factors)=>factors.every(x=>!eq0(x));
  const poly=(P,x)=>add(mul(add(mul(P[0],x),P[1]),x),P[2]);
  const disc=([A,B,C])=>sub(sq(B),mul(scal(4),mul(A,C)));
  // For two quadratics Ad^2+Bd+C and Dd^2+Ed+F.
  const res=([A,B,C],[D,E,F])=>
    sub(sq(sub(mul(A,F),mul(C,D))),mul(sub(mul(A,E),mul(B,D)),sub(mul(B,F),mul(C,E))));
  for(const kap of [-11,-3,0,1,4,17]){
    const f=x=>mod(x*x*x+kap*x),
      ff=x=>mul(x,add(sq(x),scal(kap))), fp=x=>add(mul(scal(3),sq(x)),scal(kap));
    const q=(u,v)=>mod(u*u+u*v+v*v+kap);
    const qq=(u,v)=>add(add(sq(u),mul(u,v)),add(sq(v),scal(kap)));
    const shapes=(X,Y,z)=>{
      const j=mod(X-Y), g=mod(f(X)-f(Y)), Q= q(X,Y), dz=sub(z,scal(X)), Qz=qq(z,scal(X));
      const n=[scal(j),add(mul(scal(j),z),scal(Q)),sub(mul(scal(j),add(sq(z),scal(kap))),mul(z,scal(Q)))];
      const b=[dz,sub(mul(dz,scal(Y)),Qz),add(mul(dz,scal(Y*Y+kap)),mul(Qz,scal(Y)))];
      const pole=sub(z,scal(j)), R=mul(dz,add(sub(scal(g),ff(z)),ff(pole)));
      return {g,j,n,b,pole,R};
    };
    const fpPow=(a,r)=>{let ans=1;for(;r;r>>=1,a=mod(a*a))if(r&1)ans=mod(ans*a);return ans;};
    const negPsi=(X,Y,z,w)=>{
      const j=mod(X-Y), h=mod(z-w), D=mod(f(X)-f(Y)), g=mod(f(z)-f(w)), zX=mod(z-X);
      const n=mod(j*q(z,w)-h*q(X,Y)), bb=mod(zX*q(w,Y)-(w-Y)*q(z,X)), V=mod(f(z)-f(X));
      if(!j||!h||!D||!g||!n||!bb||!V||j===h)return [0,0,0];
      const phi=mod(n*V*fpPow(bb,p-2)), add=mod((D-g)*zX*fpPow(mod(j-h),p-2));
      const s=fpPow(phi,(p-1)/2)===1?1:-1, arg=2*Math.PI*add/p;
      return [s,s*Math.cos(arg),s*Math.sin(arg)];
    };
    let gramThisField=0;
    for(const X of U)for(const Y of U){
      if(X===Y||f(X)===f(Y))continue;
      const d=mod(-3*X*X-4*kap); if(!d)continue;
      ++rows;
      const split=sqrt.has(d), d0=split?sqrt.get(d):0, d1=split?0:sqrt.get(mod(d*fpPow(ns,p-2)));
      const roots=[[(d0-X)*inv2,d1*inv2],[(-d0-X)*inv2,-d1*inv2]].map(a=>a.map(mod));
      for(const z of roots) {
        assert(eq0(qq(z,scal(X))));
        assert.deepEqual(ff(z),scal(f(X)));
        const b=shapes(X,Y,z);
        if(!doesNotVanish(fp(z),sub(z,scal(X)),b.n[0],b.b[0],disc(b.n),disc(b.b),res(b.n,b.b),
              b.R,poly(b.n,b.pole),poly(b.b,b.pole)))continue;
        ++ownGood;
        if(!split)++nonsplitGood;
        assert.deepEqual(b.b[0],sub(z,scal(X)));
        assert.deepEqual(b.b[1],mul(b.b[0],scal(Y)));
        assert.deepEqual(b.b[2],mul(b.b[0],scal(Y*Y+kap)));
        for(let i=0;i<5;++i){
          const XX=mod(7*Y+i*(X+1)+3), YY=mod(X*X+(i+7)*Y+i);
          if(XX===X||XX===YY||f(XX)===f(X)||f(XX)===f(YY))continue;
          const b1=shapes(XX,YY,z), list=[b.n,b.b,b1.n,b1.b], c=b1.pole;
          if(!doesNotVanish(sub(c,b.pole),b1.R,b1.n[0],b1.b[0],disc(b1.n),disc(b1.b)))continue;
          if(list.some(P=>eq0(poly(P,b.pole))||eq0(poly(P,c))))continue;
          if(list.some((P,k)=>list.slice(k+1).some(Q=>eq0(res(P,Q)))))continue;
          ++pairGood;
          assert(!eq0(sub(qq(z,scal(XX)),scal(0))));
          if(gramThisField++>=3)continue;
          // Analytic conclusion is proved in the note; these are numerical
          // checks of the genuinely complete bare and mixed Gram questions.
          let pure=0,re=0,im=0;
          for(const u of U)for(const v of U) {
            const [s,ar,ai]=negPsi(X,Y,u,v),[t,br,bi]=negPsi(XX,YY,u,v);
            pure+=s*t; re+=ar*br+ai*bi; im+=ai*br-ar*bi;
          }
          const size=Math.max(Math.abs(pure),Math.hypot(re,im))/p;
          maxCorrelationPerP=Math.max(maxCorrelationPerP,size);
          assert(size<20);
          ++testedGrams;
        }
      }
    }
  }
}
assert(ownGood>10000&&pairGood>10000&&nonsplitGood>1000&&testedGrams>100);
console.log({rows,ownGood,pairGood,nonsplitGood,testedGrams,maxCorrelationPerP});
console.log('PASS: vertical simple Kummer root and locally disjoint polynomial/rational AS pole tests.');
