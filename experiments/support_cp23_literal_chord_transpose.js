// Exact q=47 test of the genuine single-chord transpose and CP23 obstruction.
"use strict";
const q=47,p=5,h=1116297;
const R=[[36,170,95,144],[33,114,23,73],[51,100,9,25],[10,126,7,96]];
const ck=(x,msg)=>{if(!x)throw Error(msg)};
const m=x=>(x%q+q)%q, f=x=>x**3, Q=(x,y)=>m(x*x+x*y+y*y);
const inv=a=>{a=m(a);for(let b=1;b<q;b++)if(m(a*b)===1)return b;throw Error("zero");};
const G=(a,b)=>[m(a[0]+b[0]),m(a[1]*b[1])];
const D=(a,b)=>[m(a[0]-b[0]),m(a[1]*inv(b[1]))];
const eq=(a,b)=>a.every((x,i)=>x===b[i]);
const g=([x,y])=>m(f(x)-f(y));
const col=R.map(([a,b,c,d])=>{
 ck(f(a)+f(b)-f(c)-f(d)===h,"exact score");
 ck((f(a)+f(b))%p===(f(R[0][0])+f(R[0][1]))%p && (f(c)+f(d))%p===(f(R[0][2])+f(R[0][3]))%p,"p marks");
 return m(f(a)+f(b));
});
ck(m(h)===0&&new Set(col).size===4,"q marks");
ck(new Set(R.flat().flatMap(x=>[m(x),m(-x)])).size===32,"native signed-root injection");
ck(new Set(R.flat().flatMap(x=>[m(f(x)),m(-f(x))])).size===32,"native signed-score injection");
const role=(i,port)=>[R[i][0],R[i][2+port]];
const F=([x,y],[a,v])=>{
 const j=m(x-y),r=m(a-v),u=m(f(x)-f(y)),z=m(f(a)-f(v));
 const B=m((a-x)*Q(v,y)-(v-y)*Q(a,x));
 const N=m((f(a)-f(x))*(j*Q(a,v)-r*Q(x,y)));
 if(!j||!r||!m(j-r)||!u||!m(u-z)||!B||!N)return null;
 return [m(r*(u-z)*inv(j-r)),m(N*inv(u*B))];
};
let reciprocal=0;
for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)
for(let a=0;a<2;a++)for(let b=0;b<2;b++){
 const c=role(i,a),d=role(j,b),A=F(c,d),B=F(d,c);
 ck(!A===!B,"same live domain under literal transpose");
 if(!A)continue;
 ck(eq(D(B,A),[m(g(c)-g(d)),m(-g(c)*inv(g(d)))]),"literal edge ratio");
 reciprocal++;
}
const chosen=(i,j,k)=>{
 const src=role(i,k),r=src[0]-src[1],G=f(src[0])-f(src[1]);
 for(const a of R[j].slice(0,2))for(const b of R[j].slice(2))
  if(r!==a-b&&G!==f(a)-f(b))return[a,b];
 throw Error("no actual target");
};
const cp=(i,j,k)=>{
 const d=chosen(i,j,k);
 ck(eq(d,role(j,0)),"aligned actual CP23 chosen chord");
 const a=F(role(i,k),d);ck(a,"live CP23 label");return a;
};
const word=(r,t,s,u)=>G(D(cp(r,s,0),cp(t,s,0)),D(cp(t,u,1),cp(r,u,1)));
const delta=(r,v)=>D(F(role(r,1),role(v,0)),F(role(r,0),role(v,0)));
const A=[0,3,2,1],B=[2,1,0,3], w=word(...A),wt=word(...B);
ck(eq(w,[19,26])&&eq(wt,[19,15]),"actual word/transposed labels");
ck(!eq(w,wt)&&!eq(D([0,1],w),wt),"not label equality nor inversion");
const [r,t,s,u]=A;
const correction=G(D(delta(t,u),delta(r,u)),D(delta(s,t),delta(u,t)));
ck(eq(D(w,wt),correction),"genuine companion correction");
const X=[0,3,1,2],Y=[1,2,0,3], v=word(...X),vt=word(...Y);
ck(eq(v,[6,39])&&eq(vt,[28,22]),"genuine additive companion difference");
ck(eq([m(col[B[1]]-col[B[0]]),m(col[B[2]]-col[B[3]])],[m(col[A[3]]-col[A[2]]),m(col[A[0]]-col[A[1]])]),"real axis swap");
for(const pair of [[A,B],[X,Y]]) {
 const seen=new Map();
for(const [i,j,l,k] of pair)for(const [key,port] of [[[i,l],0],[[j,l],0],[[i,k],1],[[j,k],1]]){
 const a=key.join();ck(!seen.has(a)||seen.get(a)===port,"one simultaneous exclusive assignment");seen.set(a,port);
}
}
console.log({q,p,h,col,reciprocal,w,wt,correction,v,vt});
