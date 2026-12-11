import assert from 'node:assert/strict';
const all=p=>Array.from({length:p},(_,i)=>i);
function C(p) {
  const m=x=>((x%p)+p)%p, inv=x=>all(p).find(i=>m(i*x)===1),
    q=(x,y)=> {assert.ok(m(y));return m(x*inv(y));};
  const squares=new Set(all(p).slice(1).map(x=>m(x*x)));
  const chi=x=>m(x)===0?0:squares.has(m(x))?1:-1;
  return {m,inv,q,chi};
}
for (const p of [5,7,11]) for (const k of [0,2]) {
  const {m,q,chi}=C(p), F=all(p); let checked=0, split=0;
  const disc=(a,b,c,d)=>m(b*b*c*c-4*a*c*c*c-4*b*b*b*d-27*a*a*d*d+18*a*b*c*d);
  const cn=(a,b)=>m(a*b-q(a*a*a+k*a,3));
  const dual=(u,v,r,j)=>{
    if(!j)return r?chi(4*u*r-3*v*v):0;
    const w=m(j*v-r*r);
    return w?chi((m(j*u-3*r*v+q(2*r*r*r,j)))**2-q(4*w*w*w,j*j)):
      m(u)===q(r*r*r,j*j)?0:1;
  };
  const rootCoeff=X=>{
    const A=-X.reduce((s,x)=>s+x,0);
    let B=0,D=1;
    for (let u=0;u<4;u++){D*=X[u];for(let v=u+1;v<4;v++)B+=X[u]*X[v];}
    return [m(A),m(B),m(D)];
  };
  const bins=new Map();
  for(const a of F)for(const b of F)for(const c of F)for(const d of F)
    if(a<b&&b<c&&c<d){
      const X=[a,b,c,d], s=m(X.reduce((s,x)=>s+x*x*x+k*x,0));
      if(!bins.has(s))bins.set(s,[]);
      bins.get(s).push(rootCoeff(X));
    }
  for(const [s,S] of bins)for(const [a,b,d] of S)for(const [z,w,e] of S)
    if(disc(a-z,b-w,cn(a,b)-cn(z,w),d-e)) split++;
  for(const a of F)for(const z of F)for(const j of F){
    const A=m(a-z), H=m(a*a+a*z+z*z+k);
    const V=F.flatMap(b=>F.map(w=>[b,w,F.map(D=>chi(disc(a-z,b-w,cn(a,b)-cn(z,w),D)))]));
    for(const s of F)for(const t of F) {
      const c=F.map(()=>0), d=F.map(()=>0);
      for(const [b,w,G] of V)for(const D of F)c[m(-s*b+t*w-j*D)]+=G[D];
      if(A){
        const r=q(s-t,A),v=m(s-r*a);
        for(const u of F)d[m(A*u-q(r*A*H,3))]+=p*dual(u,v,r,j);
        if(!j && r){
          const E=m(q(3*A*v*v,4*r)-q(r*A*H,3)), cmp=F.map(()=>0);
          for(const i of F)cmp[m(E+i*i)]+=p*chi(s-t);
          for(const i of F)assert.equal(d[i]-cmp[i],d[0]-cmp[0]);
        }
      }else if(s===t){
        for(const r of F)for(const u of F)d[0]+=p*dual(u,m(s-r*a),r,j);
      }
      for(const i of F)assert.equal(c[i]-d[i],c[0]-d[0],JSON.stringify({p,k,a,z,j,s,t,i}));
      checked++;
    }
  }
  console.log({p,k,exactCyclotomicBlocks:checked,distinctRealSplitNonsingularPairs:split});
}

const {m,q}=C(13);
const plus=(x,y)=>m(x+y), neg=x=>m(-x), times=(x,y)=>m(x*y);
const J=(v,d=0)=>[m(v),m(d)];
const add=([u,d],[v,e])=>[plus(u,v),plus(d,e)];
const mul=([u,d],[v,e])=>[times(u,v),plus(times(u,e),times(d,v))];
const scale=(x,c)=>mul(x,J(c));
const div=([u,d],[v,e])=>[q(u,v),q(d-q(u,v)*e,v)];
const matrix=t=>{
  const u=mul(t,t), d=add(J(1),scale(u,-1)), l=add(u,J(2)), r=add(J(1),scale(u,2));
  return [div(add(J(5),scale(u,-2)),mul(t,l)),div(scale(mul(t,d),6),mul(l,r)),
    div(scale(d,-2),t),div(mul(t,add(scale(u,5),J(-2))),r)];
};
const prod=([a,b,c,d],[w,x,y,z])=>[m(a*w+b*y),m(a*x+b*z),m(c*w+d*y),m(c*x+d*z)];
const inverse=([a,b,c,d])=>[d,m(-b),m(-c),a];
const matrices=[2,3,4].map(t=>matrix(J(t,1)));
const M=matrices.map(A=>A.map(i=>i[0])), dM=matrices.map(A=>A.map(i=>i[1]));
const V=[prod(inverse(M[0]),dM[0]),prod(inverse(M[1]),dM[1]),prod(prod(inverse(M[1]),prod(dM[2],inverse(M[2]))),M[1])];
assert.deepEqual(V,[[11,6,7,2],[12,1,11,1],[12,1,9,1]]);
const [[a,b,c],[d,e,f],[g,h,i]]=V;
const delta=m(a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g));
assert.equal(delta,5);
for (const t of [2,3,4]) {
 const A=matrix(J(t)); assert.equal(m(A[0][0]*A[3][0]-A[1][0]*A[2][0]),1);
 const t2=m(t*t), S=m(1-t2);
 const Ax=q(-S,3)+q(3*t2*t2,4*S);
 const Bx=q(-S,3*t)-q(3*t,2*S);
 const Cx=q(-S,3*t2)+q(3,4*t2*S);
 assert.deepEqual(A.map(x=>x[0]),[q(-2*Cx,Bx),q(-1,Bx),m(Bx-q(4*Ax*Cx,Bx)),q(-2*Ax,Bx)]);
}
console.log({SL2ProductJacobianPrime:13, points:[2,3,4], delta});
