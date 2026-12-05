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

const primes=[17n,29n],D=17n*29n,t=11339n;
const modExp=(b,e,p)=>{let a=1n;for(b=mod(b,p);e;e>>=1n,b=b*b%p)if(e%2n)a=a*b%p;return a;};
const gen=(p)=>{for(let g=2n;g<p;g++){let seen=new Set(),u=1n;while(!seen.has(u)){seen.add(u);u=u*g%p;}if(BigInt(seen.size)===p-1n)return g;}throw Error('no gen');};
const ch=(a,p)=>{const x=mod(a,p);if(!x)throw Error('char unit');const g=gen(p);let k=0,u=1n;while(u!==x){u=u*g%p;k++;}return k%4;};
const ord=(a,p)=>{if(!a)throw Error('zero');let k=0,v=1n;while(a%p===0n){k++;a/=p;v*=p;}return {k,unit:a,power:v};};
const ang=(R,p)=>(ch(ord(R[0],p).unit,p)-ch(ord(R[1],p).unit,p)+4)%4;
const nativeV=(e,F)=>[Vh(e,F),Vh(rev(e),rev(F)),Vh(trans(e),trans(F)),Vh(rev(trans(e)),rev(trans(F)))];
const ps=([a,b])=>primes.reduce((s,p)=>s+ang([a,b],p),0)%4;
const tests={edges:0,nonunits:0,strata:0,fieldDFT:0};
function exercise(e,F){
 report([...e,...F].map(Number),0);
 if(level(e)!==t||level(F)!==t||t%D)throw Error('not actual D');
 if(new Set([...e,...F].map(x=>String(mod(f(x),D)))).size!==8)throw Error('score CRT');
 const vv=nativeV(e,F).map(R=>ps(R));
 const gauges=[Hh(e),Hh(F),Hh(trans(e)),Hh(trans(F))].map(ps);
 const g=((vv[0]-vv[1]+vv[2]-vv[3]-gauges.reduce((a,b)=>a+b,0))%4+4)%4;
 const d0=f(F[0])-f(e[0]),d3=f(F[3])-f(e[3]);
 const l=(d)=>primes.reduce((a,p)=>a*ord(d,p).power,1n);
 let stat=0;
 for(const [s,s1,d,o] of [[f(e[0]),f(F[0]),d0,1],[f(e[3]),f(F[3]),d3,-1]]){
   const L=l(d), c=mod(s,L), r=(s-c)/L, r1=(s1-c)/L;
   if(mod(s1,L)!==c)throw Error('not same stratum');
   for(const p of primes){
     const unit=L/ord(d,p).power;
     if(mod(unit*(r1-r),p)!==mod(ord(d,p).unit,p))throw Error('wrong block digit');
     stat+=2*o*ch(unit*(r1-r),p); tests.strata++;
     if(ord(d,p).k)tests.nonunits++;
   }
 }
 if(g!==((stat%4)+4)%4)throw Error('literal extension mismatch');
 tests.edges++;
}
const hs=[[[43,154,177,209],[60,109,168,180]],[[60,109,168,180],[43,154,177,209]],[[69,43,164,161],[154,148,93,74]],[[147,150,186,188],[28,21,16,14]]].map(a=>a.map(r=>r.map(BigInt)));
for(const [a,b] of hs)exercise(a,b);
const pa=new Map(),MAX=145;
for(let a=1;a<MAX;a++)for(let b=a+1;b<=MAX;b++){const s=f(BigInt(a))+f(BigInt(b));(pa.get(s)??(pa.set(s,[]),pa.get(s))).push([a,b]);}
const roster=[];
for(const [s,B] of pa)if(pa.has(s-t))for(const [x,v] of B)for(const [y,u] of pa.get(s-t))if(new Set([x,y,u,v]).size===4)roster.push([x,y,u,v].map(BigInt));
for(const e of roster)for(const F of roster)if(new Set([...e,...F]).size===8){
   try{nativeV(e,F);}catch(z){continue;}
   exercise(e,F);
}
for(const p of primes){const P=Number(p),eta=a=>a?modExp(BigInt(a),(p-1n)/2n,p)===1n?1:-1:0;
 for(let k=0;k<P;k++){let xx=0,yy=0;for(let u=0;u<P;u++){
   const th=2*Math.PI*k*u/P;xx+=eta(u)*Math.cos(th);yy+=eta(u)*Math.sin(th);
 } if(Math.abs(Math.hypot(xx,yy)-(k?Math.sqrt(P):0))>1e-9)throw Error('Paley norm'); tests.fieldDFT++;}
}
console.log(JSON.stringify({D:String(D),t:String(t),roster:roster.length,...tests}));
