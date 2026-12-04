// Run: node experiments/check_b09_dominance_head_quadratic.mjs
import assert from "node:assert/strict";

// Exact arithmetic in Z[omega], omega^2+omega+1=0, and in Z[omega][t].
// The substitutions are the leading asymptotic models, not actual incidence lifts.
const z=[0n,0n], o=[1n,0n], om=[0n,1n], om2=[-1n,-1n];
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-a,-b],
      mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d], zero=([a,b])=>a===0n&&b===0n;
const flat=c=>[BigInt(c),0n], tr=p=>{while(p.length&&zero(p.at(-1)))p.pop();return p;};
const C=x=>[flat(x)], as=x=>[x],addp=(p,q)=>tr(Array.from({length:Math.max(p.length,q.length)},(_,i)=>add(p[i]||z,q[i]||z)));
const np=p=>p.map(neg), subp=(p,q)=>addp(p,np(q));
const mp=(p,q)=>{
 if(!p.length||!q.length)return [];
 const r=Array.from({length:p.length+q.length-1},()=>z);
 for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)r[i+j]=add(r[i+j],mul(p[i],q[j]));
 return tr(r);
};
const sum=(...p)=>p.reduce(addp,[]);
const pow=(p,n)=>{let r=[o];while(n--)r=mp(r,p);return r;};
const q=(x,y)=>sum(pow(x,2),mp(x,y),pow(y,2));
const phi=(x,y,a,b)=>{
 const N=subp(mp(subp(x,y),q(a,b)),mp(subp(a,b),q(x,y)));
 const D=subp(mp(subp(a,x),q(b,y)),mp(subp(b,y),q(a,x)));
 return [mp(N,subp(pow(a,3),pow(x,3))),D];
};
const T=[z,o], T2=[z,z,o],T3=[z,z,z,o];
function lcRatio([n,d],[m,e]){
  const a=mp(n,e),b=mp(d,m);
  assert(a.length&&b.length);
  return [a.length-b.length,a.at(-1),b.at(-1)];
}
function ratioEq(r,num,den){
 assert.equal(r[0],0);
 assert.deepEqual(mul(r[1],flat(den)),mul(r[2],flat(num)));
}
let checks=0;
for(let h=2n;h<=20n;h++){
 const x1=h,x2=h+9n,X1=3n*h+5n,Y1=h+1n,X2=4n*h+21n,Y2=h+7n;
 const J1=X1-Y1,J2=X2-Y2;
 for(const alpha of [mul(flat(x1),om),mul(flat(x1),om2)]){
  assert(!zero(alpha)&&alpha[1]!==0n);
  assert(zero(q(as(alpha),C(x1))[0]||z));
  const b2=(u,v)=>phi(C(X2),C(Y2),u,v);
  const p1=(u,v,yy=T)=>phi(as(alpha),yy,u,v);

  // z bounded; only w/v=1 can have finite nonzero ratio.
  const X=C(X1);
  ratioEq(lcRatio(p1(X,T),b2(X,T)),-2n*(X1**3n-x1**3n),3n*J2*(X1*X1+X1*X2+X2*X2));
  for(const rho of [om,om2]){
   const wr=mp(as(rho),T);
   assert.equal(lcRatio(p1(X,wr),b2(X,wr))[0],2);
  }
  // w bounded, test z/v=-1 and both other cube roots of -1.
  for(const rho of [neg(o),neg(om),neg(om2)]){
   const zr=mp(as(rho),T), y=C(Y1);
   ratioEq(lcRatio(p1(zr,y),b2(zr,y)),Y1-Y2,J2);
  }
  // both large: v=t^2, z=t^3, z-w=-2J1.
  const wx=sum(T3,C(2n*J1));
  ratioEq(lcRatio(p1(T3,wx,T2),b2(T3,wx)),J2-J1,J2);
  checks+=7;
 }
}
console.log("Exact Eisenstein-ring leading-ratio checks:",checks);