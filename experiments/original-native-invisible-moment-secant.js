'use strict';
// Same genuine t-row fixture as original-four-native-recuts-and-denominator.js.
const ck=(b,s)=>{if(!b)throw Error(s)},ab=x=>x<0n?-x:x,gg=(a,b)=>b?gg(b,a%b):ab(a);
const rat=(a,b=1n)=>{if(!b)throw Error('zero denominator');let d=gg(a,b);if(b<0n)d=-d;return [a/d,b/d]},mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),eqabs=(a,b)=>ab(a[0])*b[1]===ab(b[0])*a[1],f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
const X=[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]].map(r=>r.map(BigInt));
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
const bit=i=>1<<i,face=(u,a,b,h)=>{const z=bit(3-a-b)*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)])};
const word=(e,g)=>{let u=[...e,...g];return div(mul(face(u,0,2,0),face(u,0,2,1)),mul(face(u,0,1,0),face(u,0,1,1)))};
const d=([x,y,u,v])=>x+v-y-u,q2=([x,y,u,v])=>x*x+v*v-y*y-u*u,t=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const S=(e,g)=>rat(q2(e)*d(g)-q2(g)*d(e),d(e)*d(g)*(d(e)-d(g)));
const mod=(x,p)=>(x%p+p)%p,pow=(a,n,p)=>{let v=1n;for(a=mod(a,p);n;n>>=1n,a=a*a%p)if(n%2n)v=v*a%p;return v},ang=(r,p)=>{let [a,b]=r;ck(a!==0n,'angular of zero');while(a%p===0n)a/=p;while(b%p===0n)b/=p;return mod(a*pow(b,p-2n,p),p)};
const t0=t(X[0]);ck(t0===-43992485n&&X.every(z=>t(z)===t0),'levels');const ps=[5n,293n,30029n],edges=new Map();
let h=1n;for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){let c=S(X[i],X[j]),w=word(X[i],X[j]);edges.set(i+','+j,{c,w});for(let y of [...c,...w])if(ab(y)>h)h=ab(y);}
const L=(8n*h+1n)**25n*ab(t0)**15n,old=[];let angTests=0,dead=0;
for(const [key,e] of edges){const {c,w}=e,u=rat(c[1]+L*c[0],c[1]);e.u=u;e.r=mul(w,u);for(const p of ps){const inv=ang(u,p);ck(inv===1n&&ang(e.r,p)===ang(w,p),'native angular preservation');if(w[0]%p===0n||w[1]%p===0n)dead++;angTests++;}
 if(/^0,2|0,3|1,2|1,3$/.test(key))old.push([key,String(ang(w,30029n)),String(ang(e.r,30029n))]);}
let total=0,yes=0,principalYes=0;
for(const k of [2,3])for(let mask=0;mask<4**(2*k);mask++){let m=mask,z=[];for(let i=0;i<2*k;i++){z.push(m%4);m=Math.floor(m/4)}let C=[[],[]],W=[[1n,1n],[1n,1n]],R=[[1n,1n],[1n,1n]],U=[[1n,1n],[1n,1n]],valid=true;
 for(let i=0;i<2*k;i++){const a=z[i],b=z[(i+1)%(2*k)],s=i%2;const e=edges.get((s?b:a)+','+(s?a:b));if(!e){valid=false;break}C[s].push(e.c.join('/'));W[s]=mul(W[s],e.w);R[s]=mul(R[s],e.r);U[s]=mul(U[s],e.u);}
 if(!valid)continue;let same=C[0].sort().join(';')===C[1].sort().join(';');ck(eqabs(U[0],U[1])===same,'true secant multiset');ck(eqabs(R[0],R[1])===(same&&eqabs(W[0],W[1])),'twisted multiset');total++;if(same)principalYes++;if(eqabs(R[0],R[1]))yes++;}
console.log(JSON.stringify({exact_t:String(t0),old_prime_reductions:ps.map(String),angular_comparisons:angTests,nonunit_original_faces_at_small_primes:dead,old_literal_reductions_and_lifts:old,words_tested:total,principal_lift_Haar_survivors:principalYes,twisted_Haar_survivors:yes}));