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

const refl=e=>[e[0],e[1],-e[3],-e[2]];
const add=(u,v)=>rat(u[0]*v[1]+u[1]*v[0],u[1]*v[1]);
function H(e,g){const [x,y,u,v]=e,[X,Y,U,V]=g,j=x-y,k=u-v,r=X-Y,s=U-V;
 return add(rat((f(x)-f(y)-f(X)+f(Y))*r,j-r),rat((f(u)-f(v)-f(U)+f(V))*k,k-s));}
const phiVert=e=>phi(e[0],e[1],e[2],e[3]);
let old=[{K:0, pp:17, R:[[43,154,177,209],[60,109,168,180]]},
 {K:0,pp:29,R:[[43,154,177,209],[60,109,168,180]]},
 {K:-3,pp:13883,R:[[6,77,79,17],[3,60,90,8]]},
 {K:0,pp:30029,R:[[195,272,416,344],[106,340,348,331]]}];
const mexp=(b,e,p)=>{let a=1n;for(b=mod(b,p);e;e>>=1n,b=b*b%p)if(e%2n)a=a*b%p;return a};
let real=[];
for(const {K,pp,R} of old){
 kap=BigInt(K);const [e,g]=R.map(a=>a.map(BigInt)),re=refl(e),rg=refl(g),q=BigInt(pp);
 if(level(e)!==level(g)||level(re)!==level(e)||level(rg)!==level(g)||level(e)%q)throw Error('not old real level');
 same(H(e,g),H(re,rg),'additive literal equality');
 const d2=f(g[2])-f(e[2]),d3=f(g[3])-f(e[3]);
 const ratio=div(div(Vh(e,g),Vh(re,rg)),mul(div(phiVert(re),phiVert(e)),div(phiVert(rg),phiVert(g))));
 same(ratio,rat(-d2,d3),'exact gauge ratio');
 const [a,b,c,d]=[e[2],e[3],g[2],g[3]];
 const N=(x,y,u,v)=>(x-y)*Q(u,v)-(u-v)*Q(x,y);
 const D=(x,y,u,v)=>(u-x)*Q(v,y)-(v-y)*Q(u,x);
 same(N(a,b,c,d),N(-b,-a,-d,-c),'ref N');same(D(a,b,c,d),D(-b,-a,-d,-c),'ref D');
 const ok=(x,y,u,v)=>[f(u)-f(x),N(x,y,u,v),D(x,y,u,v)].every(z=>mod(z,q));
 const strict=[[...e.slice(0,2),...g.slice(0,2)],[...e.slice(2),...g.slice(2)],[...re.slice(2),...rg.slice(2)],e,g,re,rg].every(z=>ok(...z));
 real.push({strict,q:pp,t:String(level(e)),ratio:ratio.map(String),ordinaryRatioNonzero:ratio.every(x=>mod(x,q)),sign:ratio.every(x=>mod(x,q))?Number(mexp(ratio[0]*ratio[1],(q-1n)/2n,q)===1n?1:-1):null});
}
let field=0,scoreIntersections=0,transforms=0,maxD=0,maxSc=0,maxMixed=0,rs0=0;
for(const p of [5,7,11,13,17,19])for(const kappa of [0,-3,1]){
 const modp=x=>(x%p+p)%p,F=x=>modp(x**3+kappa*x),Q=(x,y)=>modp(x*x+x*y+y*y+kappa);
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){
   if(x===y||modp(3*x*x+kappa)===0||modp(3*y*y+kappa)===0)continue;
   const by=Array(p).fill(0);let count=0;
   for(let X=0;X<p;X++)for(let Y=0;Y<p;Y++)if(!modp((X-x)*Q(Y,y)-(Y-y)*Q(X,x))){
     by[modp(F(X)-F(Y))]++;count++;
   }
   if(count>2*p+1||by.some(q=>q>9))throw Error('local cubic intersections');
   maxD=Math.max(maxD,count);maxSc=Math.max(maxSc,...by);rs0+=by[0];field++;scoreIntersections+=p;
 }
 if(kappa!==0)continue;
 let logs,g;for(g=2;g<p;g++){logs=Array(p).fill(-1);let x=1,e=0;while(logs[x]<0){logs[x]=e++;x=x*g%p;}if(e===p-1)break;}
 for(const j of [...new Set([1,(p-1)/2,2])])for(let delta=0;delta<p;delta++)for(let xi=0;xi<p;xi++){
   let x=0,y=0;for(let s=1;s<p;s++){if(s===delta)continue;const a=2*Math.PI*((logs[s]-logs[modp(s-delta)])*j/(p-1)+xi*s/p);x+=Math.cos(a);y+=Math.sin(a);}
   const norm=Math.hypot(x,y);if(delta===0&&Math.abs(norm-(xi?1:p-1))>1e-8)throw Error('diagonal Fourier'); 
   if(delta!==0&&norm>2*Math.sqrt(p)+1e-8)throw Error('mixed complete bound');
   if(delta!==0)maxMixed=Math.max(maxMixed,norm/Math.sqrt(p));transforms++;
 }
}
console.log(JSON.stringify({real,field,scoreIntersections,transforms,maxD,maxSc,rs0,maxMixed}));
