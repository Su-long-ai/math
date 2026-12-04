'use strict';
const assert=(b,m)=>{if(!b)throw Error(m);};
const p=263,t=11339,tau=t%p, rows=[[4,7,43,45],[6,61,112,118],[9,15,28,33],[12,24,37,42]];
const m=x=>(x%p+p)%p,iv=x=>{let a=m(x),r=1,e=p-2;assert(a!==0,'unit');while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;};
const f=x=>x**3,Q=(x,y)=>x*x+x*y+y*y;
const face=([x,y],[u,v])=>{let U=m(f(u)-f(x)),N=m((x-y)*Q(u,v)-(u-v)*Q(x,y)),D=m((u-x)*Q(v,y)-(v-y)*Q(u,x));assert(U&&N&&D,'literal live face');return m(U*N*iv(D));};
const V=(E,F)=>m(face(E.slice(0,2),F.slice(0,2))*face(E.slice(2),F.slice(2))*iv(face(E.slice(0,2),E.slice(2))*face(F.slice(0,2),F.slice(2))));
function H(E,F){let[x,y,u,v]=E,[a,b,c,d]=F,j=x-y,k=u-v,r=a-b,s=c-d,g=f(x)-f(y),h=f(a)-f(b);
 const core=m((g-h)*(m(r*iv(j-r))+m(k*iv(k-s))));return[core,m(core+t*(m(k*iv(k-j))+m(r*iv(s-r))))];}
assert(tau&&rows.every(([x,y,u,v])=>f(x)-f(y)-f(u)+f(v)===t),'actual same nonzero exact level, p does not divide it');
assert(m((rows[1][0]**2+rows[1][3]**2-rows[1][1]**2-rows[1][2]**2)+12*(rows[1][0]+rows[1][3]-rows[1][1]-rows[1][2]))===0,'same actual Q+λd nonnative mark from stock');
const [F0,F1,E0,E1]=rows, A=[F0,F1].map(F=>{const a=H(E0,F),b=H(E1,F);return [m(b[0]-a[0]),m(b[1]-a[1]),m(V(E1,F)*iv(V(E0,F)))];});
assert(m(A[0][1]-A[0][0])===m(A[1][1]-A[1][0])&&A[0][1]!==A[0][0],'relative exact rational unary correction is source-only, not zero when p does not divide t');
console.log(JSON.stringify({p,t,tau,A}));