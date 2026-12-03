"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
function test(q,kappa){
 const m=x=>(x%q+q)%q,I=Array(q).fill(0);I[1]=1;for(let x=2;x<q;x++)I[x]=m(-Math.floor(q/x)*I[q%x]);
 const div=(x,y)=>m(m(x)*I[m(y)]),f=x=>(x=m(x),m(x*x*x+kappa*x)),R=(a,b)=>m(a*a+a*b+b*b+kappa);
 const x=1,Y=[2,3],J=Y.map(y=>m(x-y)),G=Y.map(y=>m(f(x)-f(y))),jd=m(J[0]-J[1]);
 if(!G[0]||!G[1]||!m(3*x*x+kappa)||!m(2*x*x-x*(Y[0]+Y[1])-Y[0]*Y[1]+kappa))return null;
 const F=u=>[m(u),0],z=u=>u[0]===0&&u[1]===0,ad=(a,b)=>[m(a[0]+b[0]),m(a[1]+b[1])],ng=a=>[m(-a[0]),m(-a[1])],su=(a,b)=>ad(a,ng(b));
 const mu=(a,b)=>[m(a[0]*b[0]-a[1]*b[1]),m(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])];
 const inv=a=>{const c=[m(a[0]-a[1]),m(-a[1])],n=mu(a,c);check(n[0],"inverse");return mu(c,F(I[n[0]]));};
 const dv=(a,b)=>mu(a,inv(b)),sq=a=>mu(a,a),cb=a=>mu(a,sq(a)),ff=a=>ad(cb(a),mu(F(kappa),a));
 const squareRoots=new Map();for(let i=0;i<q;i++)for(let j=0;j<q;j++){const a=[i,j];squareRoots.set(sq(a).join(","),a);}
 function roots(a){if(z(a))return [F(0)];const r=squareRoots.get(a.join(","));return r?[r,ng(r)]:[];}
 const exc=new Set([0]),points=[];
 const sum=Y[0]+Y[1],prod=Y[0]*Y[1];
 const vdis=F(sum*sum-8*(kappa-prod));
 for(const vroot of roots(vdis)){
   const v=dv(su(vroot,F(sum)),F(4)),lv=ad(v,F(sum));
   const b=ad(F(x),lv),c=su(F(x*x+kappa),mu(F(x),lv)),adis=su(sq(b),mu(F(4),c));
   for(const aroot of roots(adis)){
     const a=dv(su(aroot,b),F(2)),r=su(a,v);
     check(!z(r)&&J.every(j=>!z(su(r,F(j)))),"forbidden shared-gap flags");
     const D=su(ff(a),ff(v)),l=dv(mu(su(r,F(J[0])),su(r,F(J[1]))),mu(F(jd),r));
     const C=ad(F(G[0]),dv(mu(F(J[1]*(G[0]-G[1])),su(r,F(J[0]))),mu(F(jd),r)));
     const alpha=dv(su(D,C),l);
     if(alpha[1]===0){exc.add(alpha[0]);exc.add(m(-alpha[0]));}points.push([a,v]);
   }
 }
 check(points.length<=4&&exc.size<=9,"universal additive projection exception");
 const keys=new Map(), cloud=[];
 function insert(A,r,a,v){
   const D=m(f(a)-f(v)),out=[];
   for(let i=0;i<2;i++){
     const j=J[i],y=Y[i],G0=G[i],C=m((a-x)*R(v,y)-(v-y)*R(a,x)),Q=m((f(a)-f(x))*(j*j*R(a,v)-G0*r));
     if(!m(j-r)||!C||!Q||!D)return;
     const z=div(r*(G0-D),j-r),theta=div(Q,j*G0*C);out.push([z,theta]);
   }
   const B=m(A*r);
   check(A===m(G[0]-G[1]+out[0][0]-out[1][0]) && B===m(J[0]*out[0][0]-J[1]*out[1][0]),"actual inverse");
   const id=A*q+B,vv={A,B,a,v,m1:out[0][1],m2:out[1][1]};keys.set(id,(keys.get(id)||[]).concat(vv));cloud.push(vv);
 }
 for(let a=0;a<q;a++)for(let v=0;v<q;v++){
   const r=m(a-v),D=m(f(a)-f(v));if(!r||J.includes(r))continue;
   const z=J.map((j,i)=>div(r*(G[i]-D),j-r)),A=m(G[0]-G[1]+z[0]-z[1]);
   if(A)insert(A,r,a,v);
 }
 check([...keys.values()].every(v=>v.length<=2),"bounded projection");
 function assess(L,M,alpha,beta,allow){
  const counts=new Map();let total=0,max=0;
  for(const u of L){const j=m(u.A+alpha)*q+m(u.B+beta);for(const v of keys.get(j)||[]){
    if(!M(v)||u===v)continue;
    const k=div(v.m1,u.m1)*q+div(v.m2,u.m2),c=(counts.get(k)||0)+1;
    counts.set(k,c);max=Math.max(max,c);total++;
  }}
  if(!allow)check(max<=512,"regular line-pair cap");
  return [total,max];
 }
 let draws=0,comparisons=0,maxRegular=0,maxExceptional=0;
 for(const s of [0,1,3,m(-2),m(-6)])for(const c1 of [0,1,4])for(const c2 of [0,1,4]){
   const L=cloud.filter(u=>m(u.B-s*u.A)===c1),M=v=>m(v.B-s*v.A)===c2;
   for(let alpha=0;alpha<q;alpha++){
     const allow=exc.has(alpha);
     const [N,K]=assess(L,M,alpha,m(s*alpha+c2-c1),allow);draws++;comparisons+=N;
     if(allow)maxExceptional=Math.max(maxExceptional,K);else maxRegular=Math.max(maxRegular,K);
   }
 }
 for(const a1 of [1,2,4])for(const a2 of [1,2,4]){
   const L=cloud.filter(u=>u.A===a1),M=v=>v.A===a2;
   for(let beta=0;beta<q;beta++){
     const [N,K]=assess(L,M,m(a2-a1),beta,false);draws++;comparisons+=N;maxRegular=Math.max(maxRegular,K);
   }
 }
 // As a separate finite stress, test actual full joint differences for
 // arbitrary small subsets and the longest of these tested affine slices.
 const slices=[];for(let a=1;a<q;a++)slices.push(cloud.filter(u=>u.A===a));
 for(let s=0;s<q;s++)for(const c of [1,2,3])slices.push(cloud.filter(u=>m(u.B-s*u.A)===c));
 slices.sort((a,b)=>b.length-a.length);
 let maxLoss=1,sets=0;
 for(const L of slices.slice(0,20).concat([cloud.filter((u,i)=>i%7===0).slice(0,70)])){
   const X=[...new Map(L.map(u=>[[u.A,u.B,u.m1,u.m2].join(","),u])).values()];
   const E=new Set();for(const u of X)for(const v of X)E.add([m(v.A-u.A),m(v.B-u.B),div(v.m1,u.m1),div(v.m2,u.m2)].join(","));
   if(!X.length)continue;
   check(E.size>=X.length,"distinct differences");
   maxLoss=Math.max(maxLoss,X.length*X.length/E.size);sets++;
 }
 return {q,kappa,draws,comparisons,maxRegular,maxExceptional,sets,maxLoss};
}
function run(){return [23,47,59,83].flatMap(q=>[0,1,7].map(k=>test(q,k))).filter(Boolean);}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
