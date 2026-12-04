/* Exact arithmetic fixture for the target-horizontal power-class cut.
 * Run: node experiments/c4_regular_target_cross_power_classes.mjs
 */
"use strict";
const fixtures=[
  {p:17,k:0,t:-52360,a:[30,-27,32,44],b:[[-40,-48],[-43,-30],[-16,12],[5,6]],
   expected:[-15507,83592,4221,-1512,-91000,-59824,-31096,19808],
   privateMinor:[1723,43,67,7,13,3739,23,619]},
  {p:29,k:0,t:-199143,a:[-55,33,48,-4],b:[[-40,24],[-30,-64],[30,-18],[-8,-50]],
   expected:[37000,-275968,-27512,-119168,102375,-62937,193375,-36449]}
];
const check=(x,m)=>{if(!x)throw new Error(m);};
const fac=t=>{let m=Math.abs(t), f={};for(let d=2;d*d<=m;++d)while(m%d===0){f[d]=(f[d]||0)+1;m/=d;}if(m>1)f[m]=(f[m]||0)+1;return f;};
function rank(F,p) {
  const qs=Object.keys(Object.assign({},...F)), r=F.map(a=>qs.map(q=>(a[q]||0)%p));
  let j=0;
  for(let s=0;s<qs.length&&j<r.length;++s) {
    const i=r.findIndex((v,i)=>i>=j&&v[s]!==0); if(i<0)continue;
    [r[j],r[i]]=[r[i],r[j]];
    let u=1;while(r[j][s]*u%p!==1)++u;
    r[j]=r[j].map(x=>x*u%p);
    for(let k=j+1;k<r.length;++k) {
      const t=r[k][s];
      r[k]=r[k].map((v,i)=>(v+p*p-t*r[j][i])%p);
    }
    ++j;
  }
  return j;
}
function det(r) {
  if(!r.length)return 1;
  return r[0].reduce((s,a,i)=>s+((-1)**i)*a*det(r.slice(1).map(row=>row.filter((x,j)=>i!==j))),0);
}
for(const record of fixtures) {
  const {p,k,t,a,b,expected,privateMinor}=record;
  const P=x=>x*x*x+k*x, Q=(u,v)=>u*u+u*v+v*v+k, der=x=>3*x*x+k;
  const red=x=>(x%p+p)%p, inv=x=>Array.from({length:p},(_,i)=>i).find(i=>red(i*x)===1);
  function div(x,y){check(red(y)!==0,"division by zero");return red(x*inv(y));}
  const d=([u,v])=>P(v)-P(u);
  const [a0,a1,a2,a3]=a,[A1,B1,A2,B2]=b;
  const C1=[a0,a2],D1=[a1,a3],C2=[a0,a3],D2=[a1,a2];
  const ts=b.map((z,i)=>d(z)-d([C1,D1,C2,D2][i]));
  check(t!==0&&red(t)===0&&ts.every(x=>x===t),"exact native switch");
  const roots=[...a,...b.flat()], scores=new Set(roots.map(P));
  check(new Set(roots.map(red)).size===12&&new Set(roots.map(x=>red(P(x)))).size===12,"raw and score injection");
  const V=[0,d([a0,a1]),d(A1),d(A2)];
  const corners=[[[0,1],[a0,a1]],[[0,2],A1],[[0,3],A2],[[1,2],B2],[[1,3],B1],[[2,3],[a2,a3]]];
  for(const [[i,j],[x,y]] of corners) {
    check(P(y)-P(x)===V[j]-V[i],"physical incidence");
    for(let l=0;l<4;++l)if(l!==i&&l!==j)check(!scores.has(V[l]-V[i]+P(x)),"must be a genuine hole");
  }
  function data([x,y],[z,w]) {return {
    L:(z-x)*Q(w,y)-(w-y)*Q(z,x), R:P(z)-P(x),
    D:(x-y)*Q(z,w)-(z-w)*Q(x,y)
  };}
  function phi(A,B) {const {D,R,L}=data(A,B);check(red(D)&&red(R)&&red(L),"off chart");return div(red(D)*red(R),L);}
  function dlog([x,y],[z,w],dx,dy,dz,dw) {
    const {D,R,L}=data([x,y],[z,w]);
    const q=(a,b,da,db)=>(2*a+b)*da+(a+2*b)*db;
    const DD=(dx-dy)*Q(z,w)+(x-y)*q(z,w,dz,dw)-(dz-dw)*Q(x,y)-(z-w)*q(x,y,dx,dy);
    const DR=der(z)*dz-der(x)*dx;
    const DL=(dz-dx)*Q(w,y)+(z-x)*q(w,y,dw,dy)-(dw-dy)*Q(z,x)-(w-y)*q(z,x,dz,dx);
    return red(div(DD,D)+div(DR,R)-div(DL,L));
  }
  const tors=[];
  for(const [c,d,A,B] of [[C1,D1,A1,B1],[C2,D2,A2,B2]]) {
    const H=div(phi(c,A)*phi(d,B),phi(c,d)*phi(A,B));
    check(H===1,"double principal");
    const [vx,vy]=[der(A[1]),der(A[0])], T=red(dlog(c,A,0,0,vx,vy)-dlog(A,B,vx,vy,0,0));
    check(T!==0,"regular target tangent");tors.push(T);
    const e=B[0]-A[0],f=B[1]-A[1],A0=P(B[0])-P(A[0]), B0=P(B[1])-P(A[1]), {L,R}=data(A,B);
    check(L*e*f*A0===R*(B0*e*e-A0*f*f),"target horizontal identity");
  }
  check([a0,a1,B2[0]].every(v=>red(der(v))!==0),"regular seven minor");
  const labels=[P(B1[0])-P(A1[0]),P(B1[1])-P(A1[1]),P(B2[0])-P(A2[0]),P(B2[1])-P(A2[1]),
                P(A1[0])-P(a0),P(B1[0])-P(a1),P(A2[0])-P(a0),P(B2[0])-P(a1)];
  check(labels.every((x,i)=>x===expected[i]),"exact target/repair labels");
  const F=labels.map(fac);
  for(const l of [2,3])check(rank(F,l)===8,"class independence");
  if(privateMinor)check(Math.abs(det(F.map(q=>privateMinor.map(j=>q[j]||0))))===1,"unit valuation minor");
  const addVal=(a,b)=>{const out={...a};for(const [q,t] of Object.entries(b))out[q]=(out[q]||0)+t;return out;};
  const negVal=a=>Object.fromEntries(Object.entries(a).map(([q,t])=>[q,-t]));
  const mu=({L,R})=>addVal(fac(L),negVal(fac(R)));
  const phiV=({D,L,R})=>addVal(fac(D),addVal(fac(R),negVal(fac(L))));
  const hor=[[A1,B1],[A2,B2],[C1,D1],[C2,D2]].map(([A,B])=>data(A,B));
  const vt=[[C1,A1],[D1,B1],[C2,A2],[D2,B2]].map(([A,B])=>data(A,B));
  const T12=[...F,...hor.slice(0,2).map(mu),...hor.slice(0,2).map(phiV)];
  const T20=[...F,...hor.map(mu),...hor.map(phiV),...vt.map(phiV)];
  const rnk=(U,m)=>rank(U.map(x=>Object.fromEntries(Object.entries(x).map(([q,e])=>[q,(e%m+m)%m]))),m);
  for(const m of [2,3]) {
    check(rnk(T12,m)===12,"12 simultaneous native values");
    if(p===17)check(rnk(T20,m)===20,"20 original score/phase classes");
  }
  console.log({p,t,T:tors,rank2:rank(F,2),rank3:rank(F,3),target12:[rnk(T12,2),rnk(T12,3)],all20:[rnk(T20,2),rnk(T20,3)],labels});
}
let count=0;
for(let k=-12;k<=12;++k)for(let y=-12;y<=12;++y)for(let w=-16;w<=16;++w) {
 const C=3*y*y+k,D=-3*y*y-4*k,u=w-y,Q=w*w+w*y+y*y+k;
 const v=(w*w*w+k*w)-(y*y*y+k*y);
 if(!C||!D||!u||!Q)continue;
 check(v===u*Q,"anchored score factorization");
 check((2*w+y)*(2*w+y)-D===4*Q,"quadratic norm");
 for(let t=2;t<=Math.abs(u);++t)if(u%t===0&&Q%t===0)check(C%t===0,"gcd support");
 ++count;
}
console.log({anchoredArithmeticChecks:count});
