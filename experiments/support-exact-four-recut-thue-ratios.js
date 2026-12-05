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
const nonpure=report([6,77,79,17,3,60,90,8],13883);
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

const stock={"a":[[3,60,90,8],[3,10,99,30],[5,57,110,83]],"b":[[6,66,87,11],[11,41,97,33],[13,21,109,71],[15,37,97,25],[18,81,82,51]],"N":180};
const pe=stock.a.map(r=>r.map(BigInt)), pf=stock.b.map(r=>r.map(BigInt));
const swap=e=>[e[3],e[2],e[1],e[0]];
const dplus=(e,g)=>rat(f(g[0])-f(e[0]),f(g[3])-f(e[3]));
const fp=x=>{x=x<0n?-x:x;const r=new Set();for(let p=2n;p*p<=x;p++)while(x%p===0n){x/=p;if(r.has(p))r.delete(p);else r.add(p);}if(x>1n)r.add(x);return r};
const xors=(a,b)=>{const v=new Set(a);for(const z of b)if(v.has(z))v.delete(z);else v.add(z);return v};
const unitbits=r=>xors(fp(r[0]),fp(r[1]));
let tests={edges:0,twists:0,mobius:0,swaps:0};
const one=1n;
for(const [S,T] of [[pe,pf],[pe.map(swap),pf.map(swap)]]){
 for(const e of S)for(const g of T){report([...e,...g].map(Number),13883);tests.edges++;}
 for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)for(const g of T){
   const e1=S[i],e2=S[j],P=f(g[0]),T0=f(g[3]),a1=f(e1[0]),a2=f(e2[0]),b1=f(e1[3]),b2=f(e2[3]);
   const K=div(dplus(e1,g),dplus(e2,g)),[m,d]=K;
   if(a1!==a2&&b1!==b2&&m!==d){
     const C=(d-m)*T0-d*b2+m*b1, N=(d*a1-m*a2)*T0-d*a1*b2+m*a2*b1;
     const R=(d-m)*(-d*a1*b2+m*a2*b1)-(-d*b2+m*b1)*(d*a1-m*a2);
     if(!C||P*C!==N||R%C)throw Error('relative denominator');
     tests.mobius++;
   }
   const [Z,z1,z2]=b1!==b2?[g[3],e1[3],e2[3]]:[g[0],e1[0],e2[0]];
   if(b1===b2)tests.swaps++;
   const A=f(Z)-f(z1),B=f(Z)-f(z2),ctl=rat(A,B);
   const d2=fp(A),ctl2=unitbits(ctl);for(const pr of d2)if(!ctl2.has(pr)&&(f(z1)-f(z2))%pr!==0n)throw Error('twist support');
   const alpha=(A<0n?-one:one)*[...d2].reduce((s,z)=>s*z,one),D=A/alpha;
   let w=0n;while(w*w<D)w++;
   if(w*w!==D)throw Error('square part');
   const TX=alpha*Z,TY=alpha**2n*w;
   if(TY*TY!==TX**3n+alpha**2n*kap*TX-alpha**3n*f(z1)||f(z1)===0n||-4n*kap**3n-27n*f(z1)**2n===0n)throw Error('elliptic twist');
   tests.twists++;
 }
}
const K=pe.map(e=>pf.map(g=>dplus(e,g))),bits=K.map(row=>row.map(unitbits));
const ps=[...new Set(bits.flat().flatMap(s=>[...s]))],lookup=new Map(ps.map((p,i)=>[p,1n<<BigInt(i)]));
const masks=bits.map(R=>R.map(S=>[...S].reduce((u,z)=>u^lookup.get(z),0n)));
const basis=new Map(), compact=masks.map(R=>R.map(m=>{let sig=0;
 while(m){const high=m.toString(2).length-1;if(basis.has(high)){const [old,j]=basis.get(high);m^=old;sig^=j;}
 else {const j=1<<basis.size;basis.set(high,[m,j]);sig^=j;break;}}
 return sig;
}));
const pweight=[1,2,3],qweight=[3,1,4,1,5]; // exact arbitrary positive comparable regression weights
const staticSign=(i,j)=>1-2*((i+j*j+i*j)%2);
let proj=0,checks=0;
for(let i=0;i<pe.length;i++)for(let ii=0;ii<pe.length;ii++)for(let j=0;j<pf.length;j++)for(let jj=0;jj<pf.length;jj++){
 const v=div(mul(K[i][j],K[ii][jj]),mul(K[ii][j],K[i][jj])), direct=!unitbits(v).size;
 if(direct!==(0===(compact[i][j]^compact[ii][jj]^compact[ii][j]^compact[i][jj])))throw Error('Haar valuation projector');
 if(direct)proj+=pweight[i]*pweight[ii]*qweight[j]*qweight[jj]*staticSign(i,j)*staticSign(ii,jj)*staticSign(ii,j)*staticSign(i,jj);
 checks++;
}
const sign=m=>{let s=1;while(m){s=-s;m&=m-1;}return s;};
let haar=0;
for(let χ=0;χ<1<<basis.size;χ++)for(let i=0;i<pe.length;i++)for(let ii=0;ii<pe.length;ii++){
 let g=0;for(let j=0;j<pf.length;j++)g+=qweight[j]*staticSign(i,j)*staticSign(ii,j)*sign(χ&(compact[i][j]^compact[ii][j]));
 haar+=pweight[i]*pweight[ii]*g*g;
}
if(haar!==proj*(1<<basis.size))throw Error('weighted S4 comparison');
console.log(JSON.stringify({panel:tests,checks,haarRank:basis.size,fixedWeightProjector:proj}));
