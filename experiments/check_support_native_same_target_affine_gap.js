"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
function test(q) {
  const m=x=>(x%q+q)%q,f=x=>(x=m(x),m(x*x*x+7*x)),R=(x,y)=>m(x*x+x*y+y*y+7);
  const I=Array(q).fill(0);I[1]=1;for(let x=2;x<q;x++)I[x]=m(-Math.floor(q/x)*I[q%x]);
  const div=(x,y)=>m(m(x)*I[m(y)]),sign=x=>Math.min(m(x),m(-x));
  const clean=xs=>xs.every(x=>m(x)!==0)&&new Set(xs.map(sign)).size===xs.length&&new Set(xs.map(x=>sign(f(x)))).size===xs.length;
  const e=[1,2,3], j=[m(e[0]-e[1]),m(e[0]-e[2])],G=[m(f(e[0])-f(e[1])),m(f(e[0])-f(e[2]))];
  check(clean(e)&&j[0]&&j[1]&&G[0]&&G[1],"good center");
  check(m(3*e[0]*e[0]+7)!==0 && m(G[0]*j[1]*j[1])!==m(G[1]*j[0]*j[0]) && m(G[0]*j[1]*j[1])!==m(-G[1]*j[0]*j[0]),"trimmed source");
  const tab=Array.from({length:q},()=>[]);
  const F=(x,y,a,v)=>{
    const j=m(x-y),G=m(f(x)-f(y)),r=m(a-v),D=m(f(a)-f(v)),N=m(f(a)-f(x));
    const J=m(j*j*R(a,v)-G*r),X=m((a-x)*R(v,y)-(v-y)*R(a,x));
    if(!j||!G||!r||!D||!N||!J||!X||!m(j-r))return null;
    return [div(r*(G-D),j-r),div(N*J,j*G*X)];
  };
  for(let a=1;a<q;a++)for(let v=1;v<q;v++){
    if(!clean(e.concat(a,v)))continue;
    const L=F(e[0],e[1],a,v),S=F(e[0],e[2],a,v);
    if(!L||!S)continue;
    const r=m(a-v),D=m(f(a)-f(v)),A=m(G[0]-G[1]+L[0]-S[0]),B=m(j[0]*L[0]-j[1]*S[0]);
    if(A!==0){
      check(div(B,A)===r&&m(G[0]+L[0]-div(j[0]*L[0],r))===D,"two voltage inverse");
    } else check(B===0,"exceptional pivot");
    if(A)tab[r].push({a,v,L,S});
  }
  let tests=0,max=0,one=0;
  for(const [l,mu] of [[1,0],[2,0],[3,0],[q-1,0],[1,5],[1,8],[q-1,2],[2,7],[0,4]]) {
    const bins=new Map();
    for(let r=1;r<q;r++)for(const u of tab[r])for(const v of tab[m(l*r+mu)]) {
      if(!clean(e.concat(u.a,u.v,v.a,v.v)))continue;
      const b=m(v.L[0]-u.L[0]),bp=m(v.S[0]-u.S[0]),c=div(v.L[1],u.L[1]),cp=div(v.S[1],u.S[1]);
      const key=(((b*q+bp)*q+c)*q+cp),s=(bins.get(key)||0)+1;bins.set(key,s);tests++;
      if(l===1&&mu===0){one=Math.max(one,s);check(s<=16,"same gap hyperbola cap");}
      else {max=Math.max(max,s);check(s<=512,"prescribed affine native gap cap");}
    }
  }
  // Actual F_q^2 Laurent calculation from expanded port formula; coefficient at
  // order r^0 is compared with the claimed first relative correction.
  const Z=[0,0],from=x=>[m(x),0],add=(a,b)=>[m(a[0]+b[0]),m(a[1]+b[1])],neg=a=>[m(-a[0]),m(-a[1])],sub=(a,b)=>add(a,neg(b));
  const mul=(a,b)=>[m(a[0]*b[0]-a[1]*b[1]),m(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])];
  const n0=a=>a[0]===0&&a[1]===0;
  const into=a=>{const k=[m(a[0]-a[1]),m(-a[1])],d=mul(a,k);check(d[0]!==0&&d[1]===0,"extension inverse");return mul(k,from(I[d[0]]));};
  const fd=(a,b)=>mul(a,into(b)),eq=(a,b)=>n0(sub(a,b));
  const C=(a,index)=>new Map([[index,a]]),pc=(a,i)=>a.get(i)||Z;
  function sum(a,b){const h=new Map(a);for(const [k,x] of b)h.set(k,add(pc(h,k),x));return h;}
  function minus(a,b){return sum(a,new Map([...b].map(([k,x])=>[k,neg(x)])));}
  function times(a,b){const h=new Map();for(const [i,x] of a)for(const [j,y] of b)h.set(i+j,add(pc(h,i+j),mul(x,y)));return h;}
  const pcube=a=>times(times(a,a),a);
  const Fp=a=>sum(pcube(a),times(C(from(7),0),a));
  const Rp=(a,b)=>sum(sum(times(a,a),times(a,b)),sum(times(b,b),C(from(7),0)));
  let branches=0, shiftedBranches=0;
  const w0=[0,1];
  // The forbidden finite gap ledger is geometric, not only rational-point based.
  const bad=new Set();
  for(let u=0;u<q;u++)for(let v=0;v<q;v++){
    const V=[u,v],S=from(e[1]+e[2]),Y=from(7-e[1]*e[2]);
    if(!n0(add(add(mul(from(2),mul(V,V)),mul(S,V)),Y)))continue;
    const X=from(e[0]),L=add(V,S);
    for(let a=0;a<q;a++)for(let b=0;b<q;b++){
      const A=[a,b];
      if(n0(sub(A,X)))continue;
      const Z=add(add(mul(A,A),mul(A,X)),add(mul(X,X),from(7)));
      if(n0(add(Z,mul(sub(A,X),L))))bad.add(sub(A,V).join(","));
    }
  }
  check(bad.size<=4,"shared poles finite geometric ledger");
  check(!bad.has("4,0"),"fixed-gap test uses an allowed stencil");
  function portLaurent(i,A,V,d2,c) {
    const c0=fd(from(d2),mul(from(3),add(A,V)));
    const a=sum(sum(C(A,1),C(c0,0)),C(c,-1)),v=sum(sum(C(V,1),C(c0,0)),C(c,-1));
    const x=C(from(e[0]),0),y=C(from(e[i+1]),0),D=minus(Fp(a),Fp(v)),gap=minus(a,v),d1=pc(D,1);
    check(eq(pc(D,2),from(d2)),"D quadratic term");
    const Ja=minus(times(C(from(j[i]**2),0),Rp(a,v)),times(C(from(G[i]),0),gap));
    const cross=minus(times(minus(a,x),Rp(v,y)),times(minus(v,y),Rp(a,x)));
    const N=times(minus(Fp(a),Fp(x)),Ja),B=times(C(from(G[i]*j[i]),0),cross);
    const T=fd(pc(N,4),pc(B,3));
    const O=fd(sub(pc(N,3),mul(T,pc(B,2))),pc(B,3));
    return [d1,T,O];
  }
  for(const w of [w0,[q-1,q-1]])for(const d2 of [1,2,3,6,11])for(const c of [[1,0],[0,1],[2,3]])for(let i=0;i<=1;i++){
    const diff=m(j[i]**2*d2-G[i]);if(!diff)continue;
    const V=into(sub(w,from(1))),A=mul(w,V);
    const [d1,T,O]=portLaurent(i,A,V,d2,c);
    const K=sub(from(-e[i+1]),mul(from(e[0]+e[i+1]),w));
    const R=add(sub(mul(from(div(j[i]**2,diff)),d1),K),mul(from(d2),add(mul(from(3),w),from(1))));
    check(eq(fd(O,T),R),"translated-gap first relative correction");
    shiftedBranches++;
  }
  for(const w of [[0,1],[q-1,q-1]])for(const c of [[1,0],[0,1],[2,3],[0,0]])for(let i=0;i<=1;i++){
    const V=into(sub(w,from(1))),A=mul(w,V);
    const a=sum(C(A,1),C(c,-1)),v=sum(C(V,1),C(c,-1)),x=C(from(e[0]),0),y=C(from(e[i+1]),0);
    const D=minus(Fp(a),Fp(v)),gap=minus(a,v),d1=pc(D,1);
    const Ja=minus(times(C(from(j[i]**2),0),Rp(a,v)),times(C(from(G[i]),0),gap));
    const cross=minus(times(minus(a,x),Rp(v,y)),times(minus(v,y),Rp(a,x)));
    const N=times(minus(Fp(a),Fp(x)),Ja),B=times(C(from(G[i]*j[i]),0),cross);
    const T=fd(pc(N,4),pc(B,3));
    const O=fd(sub(pc(N,3),mul(T,pc(B,2))),pc(B,3));
    const K=sub(mul(from(-1),from(e[i+1])),mul(from(e[0]+e[i+1]),w));
    check(eq(T,fd(mul(A,A),mul(from(j[i]),V))),"port leading");
    check(eq(fd(O,T),sub(neg(mul(from(div(j[i]**2,G[i])),d1)),K)),"port first correction");
    branches++;
  }
  return {q,tests,observedMaxAffine:max,observedMaxSameGap:one,branches,shiftedBranches,sharedPoles:bad.size};
}
function run(){return [23,47,59,83].map(test);}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));