'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
const X=[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]].map(a=>a.map(BigInt));
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
function l(z,p){let b=(z%p+p)%p,r=1n;for(let e=(p-1n)/2n;e;e>>=1n,b=b*b%p)if(e%2n)r=r*b%p;return r===p-1n?-1n:r;}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]], trans=e=>[e[0],e[2],e[1],e[3]], level=e=>f(e[0])-f(e[1])-f(e[2])+f(e[3]);const vp=(e,g)=>V(cube(e,g),0,1,2);
const p=30029n,mod=x=>(x%p+p)%p,pow=(x,n)=>{let a=mod(x),b=1n;for(;n;n>>=1n,a=a*a%p)if(n%2n)b=b*a%p;return b},rf=r=>mod(r[0]*pow(r[1],p-2n)),wr=(e,g)=>div(vp(e,g),vp(rev(e),rev(g)));let old=0,rad=0,pr=[];
for(let mask=0;mask<16;mask++){let B=X.map((e,i)=>mask&(1<<i)?trans(e):e);let table=[];
for(let i=0;i<2;i++)for(let j=2;j<4;j++){let e=B[i],g=B[j],t=level(e),P=e.map(f),Q=g.map(f),d=Q.map((z,k)=>z-P[k]),te=trans(e),tg=trans(g);if(t!==level(g)||mod(t)||level(rev(e))!==-t||level(te)!==t||level(rev(te))!==-t)throw Error('old levels');let a=wr(e,g),b=wr(te,tg);
 for(let [R,expr] of [[mul(a,b),rat(d[0]**2n,d[3]**2n)],[div(a,b),rat(d[2]**2n,d[1]**2n)]]){if(!rf(R)||rf(R)!==rf(expr))throw Error('old native diagonal');old++}
 // Over the integers the unary h(g) is NOT 1. h(E)=(C-t)/C.
 let A=d[0],C=P[0]-P[2],D=Q[0]-Q[2],rho=div(a,rat(C-t,C)),nn=rho[1];if(!A||!(A+C)||!D||!nn|| (nn*t*A*(A+C))%D)throw Error('denominator decoder');
 const sfCheck=(v,N)=>{v=v<0n?-v:v;while(v>1n){let h=gg(v,N);if(h===1n)return false;v/=h}return true};if(!sfCheck(D,a[1]*(C-t)*t*A*(A+C)))throw Error('radical');rad++;
 table.push(rf(mul(a,b)));}if(mask===1){const hr=mod(table[0]*table[3]*pow(table[1]*table[2],p-2n));if(hr===1n)throw Error('constant rectangle');pr=table.map(String).concat(String(hr));}}
console.log(JSON.stringify({eightRootNativeIdentities:old,exactDenominatorDecoders:rad,oldDiagonalAndHolonomy:pr}));