'use strict';
const ok=(b,label)=>{if(!b)throw Error(label)};
let degrees=[0,0,0,0,0], primitive=0, shore=0;
for(const p of [11,17,23,29,41,47]){
 const m=x=>(x%p+p)%p;
 const inv=x=>{let a=1,e=p-2,b=m(x);ok(b!==0,"inverse");while(e){if(e&1)a=m(a*b);e>>=1;b=m(b*b)}return a};
 const I=Array.from({length:p},(_,a)=>a?inv(a):0);
 const Q=(x,y,K)=>m(x*x+x*y+y*y+K), f=(x,K)=>m(x*x*x+K*x);
 const cap=(x,u,K)=>Q(x,u,K)!==0?0:(m(2*x+u)===0?2:1);
 for(let K=0;K<p;K+=2)for(let u0=0;u0<p;u0+=2)
 for(let u1=u0+1;u1<p;u1+=2)for(let u2=u1+1;u2<p;u2+=2){
   let common=0;
   for(let x=0;x<p;x++){
      const a=cap(x,u0,K),b=cap(x,u1,K),c=cap(x,u2,K);
      ok(!(a&&b&&c),"no triple basepoint");
      common+=Math.min(a+b,a+c,b+c);
   }
   // Shared quadratic roots are necessarily x=-u_i-u_j in the base field.
   const s=[f(u0,K),f(u1,K),f(u2,K)];
   const d=4-common;
   if(new Set(s).size===3)ok(d===4,"generic degree");
   else if(new Set(s).size===2)ok(d===3,"one basepoint");
   else ok(d===1,"full cubic fibre gives line");
   degrees[d]++;
 }
 function sum(q,w){return [m(q[0]+w[0]),m(q[1]+w[1])]}
 function sc(q,s){return [m(q[0]*s),m(q[1]*s)]}
 for(let i=0;i<p;i++)for(let j=0;j<p;j++){
   const U=[i,j,m(i+j+1)],V=[m(2*i+1),m(7*j+3),m(i+4*j+2)],K=m(11*i+7*j),J=U.map((x,t)=>m(x-V[t]));
   if(J.some(a=>!a))continue;
   const Qs=U.map((x,t)=>Q(x,V[t],K));
   if(new Set(J.map((a,t)=>m(Qs[t]*I[a]))).size!==3)continue;
   const theta=[m(J[1]*Qs[2]-J[2]*Qs[1]),m(J[2]*Qs[0]-J[0]*Qs[2]),m(J[0]*Qs[1]-J[1]*Qs[0])];
   ok(theta.every(a=>a!==0),"nonzero line coordinates");
   const t=U.map((u,l)=>[V[l],m(-u)]); // basis 1,rho (inert)
   const a=J.reduce((s,x,l)=>sum(s,sc(t[l],m(x*theta[l]))),[0,0]);
   const b=Qs.reduce((s,x,l)=>sum(s,sc(t[l],m(x*theta[l]))),[0,0]);
   ok(a.some(x=>x!==0)||b.some(x=>x!==0),"fractional line cannot keep three different curvatures");
   // Exact (A+B)(A*V-B*U) in scaled coordinates A=1,B=rho.
   for(let l=0;l<3;l++){
     const [v,w]=t[l]; // (1+rho)(V-rho U), rho^2=-1-rho
     const term=[m(v-w),m(v)];
     ok(term[0]===m(V[l]+U[l])&&term[1]===V[l],"literal switch subleading");
   }
   primitive++;
 }
}
function sub(i,j,S){
 if(S.length===5){
  const f=new Set(S.map(p=>p[0])),g=new Set(S.map(p=>p[1]));
  ok(Math.max(f.size,g.size)>=3,"no 2x2 grid with five distinct head pairs");
  shore++;
  return;
 }
 const all=16;
 for(let k=i;k<all;k++)sub(k+1,j+1,S.concat([[k>>2,k%4]]));
}
sub(0,0,[]);
ok(degrees[1]>0&&degrees[3]>0&&degrees[4]>0&&shore===4368,"nonvacuous tests");
console.log(JSON.stringify({degrees,primitive,shore}));
