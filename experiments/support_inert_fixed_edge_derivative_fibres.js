// Finite-field regression for support-inert-fixed-edge-derivative-fibres.md.
// Run: node experiments/support_inert_fixed_edge_derivative_fibres.js
// This checks formulas and finite examples, not the general Bezout proof.
"use strict";
function assert(b, m) { if (!b) throw new Error(m); }
let state=40149737;
function next(n){state=(Math.imul(1664525,state)+1013904223)>>>0;return state%n;}
for(const q of [11,23,47,59,71,83,107,131]){
  const m=x=>(x%q+q)%q;
  const inv=Array(q).fill(0);
  for(let i=1;i<q;i++)for(let h=1;h<q;h++)if(m(i*h)==1){inv[i]=h;break;}
  const div=(a,b)=>{b=m(b);assert(b!==0,"zero division");return m(m(a)*inv[b]);};
  const norms=[...Array(q)].map((_,i)=>m(i*i));
  assert(!norms.includes(div(-1,3)),"inert-leading square");
  let max=0, cases=0, tangent=0, split=0, tests=0;
  for(let ind=0;ind<384;ind++){
    const k=next(q),f=a=>m(a*a*a+k*a),df=a=>m(3*a*a+k);
    const Q=(u,v)=>m(u*u+u*v+v*v+k);
    const [a,v,c,w]=Array.from({length:4},()=>1+next(q-1));
    if(new Set([a,m(-a),v,m(-v),c,m(-c),w,m(-w)]).size<8)continue;
    if(new Set([f(a),m(-f(a)),f(v),m(-f(v)),f(c),m(-f(c)),f(w),m(-f(w))]).size<8)continue;
    const r=m(a-v),s=m(c-w),D=m(f(a)-f(v)),E=m(f(c)-f(w));
    if(r===s||div(Q(a,v),r)===div(Q(c,w),s)) continue;
    const h=df(a)+df(v),i=df(c)+df(w);
    const T=m((s-3*r)*E+(3*s-r)*D+(s-r)*(r*r*r+s*s*s));
    assert(T===m((s-r)*(r*h+s*i)-(r+s)*(E-D)),"tangent elimination");
    if(T===0)tangent++;
    else cases++;
    const classes=new Map();
    for(let x=0;x<q;x++)for(let y=0;y<q;y++){
      const j=m(x-y),z=m(x+y),g=m(f(x)-f(y)),C=Q(x,y);
      if(j===0||z===0||j===r||j===s||g===0)continue;
      const b=m(div(s*(g-E),j-s)-div(r*(g-D),j-r));
      const L=div(b,s-r);
      const K=div(-b*(r+s)-r*D+s*E,s-r);
      const A=div(r*s*(b+D-E),s-r);
      assert(g===m(L*j+K+div(A,j)),"additive readback");
      assert(m(3*j*j*z*z)===m(-j*j*j*j+4*(L-k)*j*j+4*K*j+4*A),"quadratic cover");
      const dr=m(L-div(A,r*r)),ds=m(L-div(A,s*s));
      assert(m(r*dr+s*ds)===m(r*h+s*i-div(T,s-r)),"derivative interpolation");
      const xp=div(dr-df(v),df(a)-df(v)),yp=m(xp-1);
      assert(m(-xp*df(v)+yp*df(a))===m(dr-h),"self denominator derivative");
      if(K===0&&m(A+(L-k)*(L-k))===0){split++;throw new Error("live split");}
      const u=m((a-x)*Q(v,y)-(v-y)*Q(a,x));
      const V=m((c-x)*Q(w,y)-(w-y)*Q(c,x));
      const p=m((f(a)-f(x))*(j*Q(a,v)-r*C));
      const P=m((f(c)-f(x))*(j*Q(c,w)-s*C));
      if(u===0||V===0||p===0||P===0)continue;
      tests++;
      const key=q*b+div(P*u,p*V);
      classes.set(key,(classes.get(key)||0)+1);
    }
    if(T!==0)for(const count of classes.values()){
      max=Math.max(max,count);assert(count<=32,"regular derivative fibre");
    }
  }
  console.log({q,cases,tangent,liveSplit:split,liveAssertions:tests,max});
}
