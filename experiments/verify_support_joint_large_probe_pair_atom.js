
'use strict';
const assert=(x,s)=>{if(!x)throw Error(s);};
const q=101,p=107,shift=78,h=1999800,f=x=>x**3-x,m=(x,q)=>(x%q+q)%q;
const row=a=>[a+100,10*a-1,10*a+1,a-100],R=[105,207,113,260].map(row);
const A=R.flat(),color=new Map();
for(let i=0;i<R.length;i++)for(let s=0;s<4;s++)color.set(R[i][s],+(i%2===1&&s%2===0));
const fb=x=>f(x)+shift*color.get(x),S=(r,F)=>F(r[0])+F(r[1]),T=(r,F)=>S(r,F)-F(r[2])-F(r[3]);
assert(new Set(A).size===16,'old four states are all root-private');
assert(R.every(r=>T(r,f)===h&&T(r,fb)===h)&&m(h,q)===0,'common true q carry unchanged');
for(const j of [p,q])assert([1,2].every(e=>new Set(A.map(x=>m(x**e,j))).size===A.length),'native raw and signed raw injection');
function chart(r,s,pr){
 const F=x=>m(f(x),pr),R=(x,y)=>m(x*x+x*y+y*y-1,pr),iv=[0,1];for(let i=2;i<pr;i++)iv[i]=m(-Math.floor(pr/i)*iv[pr%i],pr);
 const div=(a,b)=>{assert(m(b,pr),'literal denominator nonzero');return m(m(a,pr)*iv[m(b,pr)],pr);};
 const [x,u,y,v]=r,[A,W,V,B]=s;
 const port=(x,y,A,V)=>{
  const j=x-y,k=A-V,a=A-x,b=V-y,h=j-k,G=F(x)-F(y),D=F(A)-F(V);
  const T=j*j*R(A,V)-G*k,E=a*R(V,y)-b*R(A,x);
  assert([j,k,a,b,h,G,D,G-D,T,E,F(A)-F(x),F(V)-F(y)].every(t=>m(t,pr)!==0),'true original and switched port chart');
  return{j,k,a,b,h,G,D,theta:div(m(F(A)-F(x),pr)*m(T,pr),m(j*G,pr)*m(E,pr))};
 };
 const o=port(x,y,A,V),v0=port(u,v,W,B),e=m(o.G-o.D,pr);assert(e===m(v0.D-v0.G,pr),'actual active scores opposite');
 const H=m(e+div(e*o.a,o.h)+div(e*v0.a,v0.h),pr),Q=m(div(v0.G,v0.D)*div(F(v)-F(B),F(u)-F(W))*o.theta*v0.theta,pr);
 return {H,Q,R1:div(o.G,o.D),R2:div(v0.G,v0.D)};
}
const weightByG=new Map();for(const x of A)for(const y of A){const g=m(f(x)-f(y),q);weightByG.set(g,(weightByG.get(g)||0)+1);}
const E=[[0,1],[2,3]].map(([i,j])=>{
 const old=S(R[i],f)-S(R[j],f),tau=m(old,q);
 assert(m(old,p)===shift&&m(S(R[i],fb)-S(R[j],fb),p)===0,'one literal transverse common shift');
 const Q=chart(R[i],R[j],q),P=chart(R[i],R[j],p),rg=m(f(R[i][0])-f(R[i][2]),q),sg=m(f(R[j][0])-f(R[j][2]),q);
 return {i,j,tau,old,Q,P,denWeight:weightByG.get(rg)*weightByG.get(sg)};
});
assert(E[0].tau===22&&E[1].tau===22&&E[0].Q.H===E[1].Q.H,'two literal arcs in one native q bin');
assert(E[0].Q.Q!==E[1].Q.Q&&E[0].P.Q!==E[1].P.Q,'both native group spectra are nonconstant');
const bins=[q-1,p,p-1,p-1,p-1],tag=e=>[e.Q.Q,e.P.H,e.P.Q,e.P.R1,e.P.R2];

const wDen=E.reduce((n,x)=>n*BigInt(x.denWeight),1n),
  qDen=bins.reduce((p,n)=>p*BigInt(n),1n),weight=x=>wDen/BigInt(x.denWeight);
let projected=0n,atom=0n;
for(const x of E){
 atom+=weight(x)**2n;
 for(const y of E){
  if(x.tau!==y.tau||x.Q.H!==y.Q.H)continue;
  projected+=weight(x)*weight(y)*tag(x).reduce((r,t,i)=>r*BigInt((t===tag(y)[i]?bins[i]:0)-1),1n);
 }
}
const c=bins.reduce((r,n,i)=>r*BigInt(n-new Set(E.map(e=>tag(e)[i])).size),1n);
assert(projected>=c*atom,'exact joint normalized nonprincipal lower on same true weighted atoms');
console.log({p,q,h,shift,c:[c.toString(),qDen.toString()],projected:[projected.toString(),(qDen*wDen*wDen).toString()],atom:[atom.toString(),(wDen*wDen).toString()],E});
