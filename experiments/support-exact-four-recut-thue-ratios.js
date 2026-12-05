'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n+kap*x,Q=(a,b)=>a*a+a*b+b*b+kap;
let kap=0n;
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
function l(z,p){let b=(z%p+p)%p,r=1n;for(let e=(p-1n)/2n;e;e>>=1n,b=b*b%p)if(e%2n)r=r*b%p;return r===p-1n?-1n:r;}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]], score=e=>e.map(f), level=e=>f(e[0])-f(e[1])-f(e[2])+f(e[3]), head=(E,F,i,j)=>rat((f(F[i])-f(E[i]))*(f(F[j])-f(E[j])),(f(E[i])-f(E[j]))*(f(F[i])-f(F[j])));

const trans=e=>[e[0],e[2],e[1],e[3]], sq=r=>mul(r,r);
const Vh=(e,g)=>V(cube(e,g),0,1,2), Gh=(e,g)=>div(Vh(e,g),Vh(rev(e),rev(g)));
const Hh=e=>rat(f(e[1])-f(e[3]), f(e[0])-f(e[2]));
const norm=(e,g)=>div(Gh(e,g),mul(Hh(e),Hh(g)));
const positive=e=>f(e[0])+f(e[3]), neg=e=>f(e[1])+f(e[2]);
const mod=(u,p)=>(u%p+p)%p;
function same(x,y,label){if(String(x)!==String(y))throw Error(label+' '+x+' != '+y);}
function report(xs,p){
 const [e,g]=[xs.slice(0,4),xs.slice(4)].map(x=>x.map(BigInt));
 if(new Set(xs).size!==8 || level(e)!==level(g) || !level(e))throw Error('not genuine scalar');
 const s=score(e),[A,B,C,D]=score(g).map((c,i)=>c-s[i]);
 const rp=rat(A,D),rm=rat(C,B),[a,b]=rp,[c,d]=rm; 
 if(a*f(g[3])===b*f(g[0]))same(b*f(e[0])-a*f(e[3]),0n,'homogeneous ray');
 same(b*(f(g[0])-f(e[0])),a*(f(g[3])-f(e[3])),'Thue positive');
 same(d*(f(g[2])-f(e[2])),c*(f(g[1])-f(e[1])),'Thue negative');
 if(a===-b||c===-d){same(a,-b,'both opposite');same(c,-d,'both opposite');same(positive(g),positive(e),'fixed sum');same(neg(g),neg(e),'fixed sum');}
 else {
   const v=[(c+d)*a,(a+b)*d,(a+b)*c,(c+d)*b];
   for(let i=0;i<4;i++)same([A,B,C,D][i]*v[0],A*v[i],'rank one');
   if(!v.some((vi,i)=>v.some((vj,j)=>vi*s[j]!==vj*s[i])))throw Error('unexpected homogeneous all');
 }
 const wp=norm(e,g),wv=norm(trans(e),trans(g));same(mul(wp,wv),sq(rp),'four literal native words plus');same(div(wp,wv),sq(rm),'four literal native words minus');
 if(p){p=BigInt(p);if(level(e)%p||xs.some((x,i)=>xs.some((y,j)=>i!==j&&(mod(BigInt(x-y),p)===0n||mod(BigInt(x+y),p)===0n||mod(f(BigInt(x))-f(BigInt(y)),p)===0n||mod(f(BigInt(x))+f(BigInt(y)),p)===0n))))throw Error('not native raw/score isolated');
   const T=trans, R=rev;
   for(const O of [x=>x,T,R,x=>R(T(x))]){
     const s=O(e),t=O(g),grid=cube(s,t);
     for(const [i,j] of [[0,2],[0,1]])for(const step of [0,1]){
       const z=bit(third(i,j))*step,[a,b,c,d]=[grid[z],grid[z+bit(i)],grid[z+bit(j)],grid[z+bit(i)+bit(j)]];
       if([f(c)-f(a),(a-b)*Q(c,d)-(c-d)*Q(a,b),(c-a)*Q(d,b)-(d-b)*Q(c,a)].some(v=>!mod(v,p)))throw Error('native literal face units '+p);
     }
   }
   for(const [i,u] of [Vh(e,g),Vh(rev(e),rev(g)),Vh(trans(e),trans(g)),Vh(rev(trans(e)),rev(trans(g))),mul(wp,wv),div(wp,wv),Hh(e),Hh(g),Hh(trans(e)),Hh(trans(g))].entries())if(u.some(x=>!mod(x,p)))throw Error('native unit '+p+' '+i);
 }
 return {level:String(level(e)),rp:rp.map(String),rm:rm.map(String),intercept:String(b*f(e[0])-a*f(e[3])),p:String(p)};
}
const cases=[
 [[195,272,416,344,106,340,348,331],30029],
 [[1,11,67,2,3,40,62,6],137],
 [[1,2,24,12,9,18,20,10],0]
];
console.log(JSON.stringify(cases.map(([xs,p])=>report(xs,p))));

kap=-3n;
const nonpure=report([6,77,79,17,3,60,90,8],0);
same(nonpure.rp.map(BigInt),[10n,243n],'singular ratio');
const a=10n,b=243n,x0=1n,v0=-1n;
same(b*f(3n)-a*f(8n),b*f(x0)-a*f(v0),'singular curve');
const constant=27n*a*a*b*b*(b*x0**3n-a*v0**3n);
const U={};
for(const [X,V] of [[6n,17n],[3n,8n]]){
 const Xs=X-x0,Vs=V-v0,g=gg(Xs,Vs),s=Xs/g,l=Vs/g;
 const D=b*s**3n-a*l**3n,R=3n*(a*v0*l*l-b*x0*s*s);
 if(!D||D*g!==R||constant%D)throw Error('singular integer norm');
 U[String(X)]=String(D);
}
console.log(JSON.stringify({nonpure,U}));
