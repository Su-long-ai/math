// node experiments/check_support_exact_auxiliary_mixed_lift.js
"use strict";
const check=(ok,s)=>{if(!ok)throw Error(s);};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const c=a%b;a=b;b=c;}return a;}
const R=(a,b=1n)=>{check(b!==0n,"nonzero rational denominator");let c=gcd(a,b);if(b<0n)c=-c;return [a/c,b/c];};
const add=([a,b],[c,d])=>R(a*d+b*c,b*d),neg=([a,b])=>[-a,b];
const mul=([a,b],[c,d])=>R(a*c,b*d),div=([a,b],[c,d])=>R(a*d,b*c);
const equal=([a,b],[c,d])=>a===c&&b===d;
const P=([x,y])=>x-y;
const F=x=>x*x*x;
const sc=([x,y])=>F(x)-F(y);
const Q=(x,y)=>x*x+x*y+y*y;
const phi=([x,y],[u,v])=>R((F(u)-F(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x));
const theta=([x,y],[u,v])=>R(-(u-x)*(v-y)*(x-y+u-v),(x-y)*(u-v)*(u+v-x-y));
const zeta=(a,b)=>R(P(b)*(sc(a)-sc(b)),P(a)-P(b));
const md=(x,q)=>(x%q+q)%q;
function modR([a,b],q){for(let z=1n;z<q;z++)if(md(b*z,q)===1n)return Number(md(a*z,q));throw Error("nonunit rational denominator");}
function iso(rs,p){return rs.every((x,i)=>md(x,p)&&rs.every((y,j)=>i===j||(md(x-y,p)&&md(x+y,p))));}
const S=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0));
const N=a=>a.map(z=>-z),T=(a,b)=>S(a,N(b));
function M(a,b){const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
const qq=(a,b,k)=>S(S(S(M(a,a),M(a,b)),M(b,b)),[k]);
function run(){
 const a=[49n,19n],b=[86n,67n],c=[4n,56n],d=[47n,38n],g=sc(a),h=sc(b),t=g-h,Delta=g-sc(c),p=227n,qs=[113n,181n];
 const rs=[...a,...b,...c,...d];check([p,...qs].every(q=>iso(rs,q)&&iso(rs.map(F),q)),"true signed-isolated marked witness");
 check(t===-224503n&&sc(c)-sc(d)===t&&Delta===286342n&&h-sc(d)===Delta&&t%p===0n&&qs.every(q=>Delta%q===0n&&t%q!==0n),"literal true increments");
 const j=P(a),k=P(b),r=P(c),s=P(d),lam=R(s,r);
 const H=mul(R(t),add(R(k,k-j),R(r,s-r)));
 check(equal(lam,add(R(1n),div(R(1n),add(div(H,R(t)),neg(R(k,k-j)))))),"exact measured ratio reads exact target slope");
 const Hfull=add(add(zeta(a,c),zeta(d,b)),neg(add(zeta(a,b),zeta(d,c))));
 const nu=div(mul(phi(a,c),phi(b,d)),mul(phi(a,b),phi(c,d)));
 const lift=div(mul(R(g*h),mul(theta(a,c),theta(b,d))),mul(phi(a,b),phi(c,d)));
 check(!equal(nu,lift)&&!equal(H,Hfull),"native projected lift is not a false exact off-fold identity");
 const values=qs.map(q=>[modR(H,q),modR(lift,q)]);
 qs.forEach((q,i)=>check(values[i][0]===modR(Hfull,q)&&values[i][1]===modR(nu,q),"same true q-fold angle and additive phase lift"));
 let leadCases=0;
 for(const K of [-7,0,3])for(let rr=-3;rr<=3;rr++)for(let ss=-3;ss<=3;ss++)for(let C1=-2;C1<=2;C1++)for(let U1=-2;U1<=2;U1++){
  const C=[2,C1],U=[-1,U1],v=S(U,[-ss]),d=S(C,[-rr]);
  const B=T(M(T(U,C),qq(v,d,K)),M(T(v,d),qq(U,C,K)));
  const want=-(ss+2*rr)*U1*U1+2*(ss-rr)*U1*C1+(2*ss+rr)*C1*C1;
  check((B[3]||0)===0&&(B[2]||0)===want,"moving denominator cubic cancellation and quadratic coefficient");leadCases++;
 }
 let rationalBranchCases=0;
 for(let a=1n;a<=16n;a++)for(let b=1n;b<=16n;b++)if(a!==b){
  const beta=R(a,b),invlambda=mul(beta,beta);
  const a0=add(R(1n),invlambda);
  const good=[beta,neg(beta)].some(z=>!equal(mul(mul(z,z),z),R(1n))&&add(a0,z)[0]!==0n);
  check(good,"one true nonzero-leading infinity branch");rationalBranchCases++;
 }
 // Formal irreducible quadratic-field alternatives.
 const cmul=([a,b],[c,d],u,v)=>[a*c+u*b*d,a*d+b*c+v*b*d]; // z²=u+v z
 const z=[0,1];
 const x2=cmul(z,z,-1,-1),x3=cmul(z,x2,-1,-1);
 check(x3[0]===1&&x3[1]===0&&(z[0]-1-x2[0]!==0||z[1]-x2[1]!==0),"primitive cube root cannot satisfy beta=1+beta²");
 const i2=cmul(z,z,-1,0),i3=cmul(z,i2,-1,0);
 check(i3[0]!==1||i3[1]!==0,"lambda=-1 imaginary branches have order-three head difference");
 return {values,leadCases,rationalBranchCases,exactRatio:lam.map(String),exactOffFoldDifferent:true};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
