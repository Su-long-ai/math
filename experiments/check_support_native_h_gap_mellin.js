'use strict';
const assert=require('node:assert/strict');
const red=(a,p)=>((a%p)+p)%p;
function pow(a,b,p){let r=1;for(;b;b>>=1,a=red(a*a,p))if(b&1)r=red(r*a,p);return r;}
const inv=(a,p)=>{assert(red(a,p));return pow(red(a,p),p-2,p);};
const e=(a,n)=>[Math.cos(2*Math.PI*red(a,n)/n),Math.sin(2*Math.PI*red(a,n)/n)];
const prod=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const near=(a,b)=>assert(Math.hypot(a[0]-b[0],a[1]-b[1])<2e-11);
const cube=x=>x*x*x;
const E=[21,25,27,28],F=[9,16,12,10];
assert.equal(new Set(E.concat(F)).size,8);
const [j,k,G,h]=[E[0]-E[1],E[2]-E[3],cube(E[0])-cube(E[1]),cube(E[2])-cube(E[3])];
const [r,s,g,hp]=[F[0]-F[1],F[2]-F[3],cube(F[0])-cube(F[1]),cube(F[2])-cube(F[3])];
const t=G-h,C=G-g;
assert.equal(t,g-hp);assert.equal(C,h-hp);assert.equal(t,-4095);assert.equal(C,-2997);
const H=C*(j*k-r*s)/((j-r)*(k-s));
assert.equal(H,5994);assert.equal(H*k*s,-11988);
assert.equal(H*k*s*(k-s)**2*(j-r),C*k*s*(j*k-r*s)*(k-s));
function logTable(p){
 for(let a=2;a<p;a++){
  const L=new Map();let x=1;
  for(let i=0;i<p-1;i++,x=red(x*a,p)){if(L.has(x))break;L.set(x,i);}
  if(L.size===p-1)return L;
 }
 throw Error("primitive root");
}
function checkKernel(p,X,Y,C,k,xi,hMode,L,Hreal=null){
 const ch=(v,c=hMode)=>{v=red(v,p);return v?e(c*L.get(v),p-1):[0,0];};
 const S=inv(1-X,p),T=inv(1-Y,p), H=red(C*(1-X*Y)*S*T,p), s=red(k*Y,p);
 assert.equal(H,red(C*(S+T-1),p));
 if(Hreal!==null)assert.equal(H,red(Hreal,p));
 let lhs=prod(e(xi*H,p),ch(H*k*s));
 let rhs=prod(
    prod(e(-xi*C,p),ch(C)),
    prod(prod(e(xi*C*S,p),ch(S)),prod(e(xi*C*T,p),ch(k*k*Y*T))));
 rhs=prod(rhs,ch(1-X*Y));
 near(lhs,rhs);
}
let jacobi=0, exactFields=0, nonQuadratic=0, primeMarked=0;
for(const p of [5,7,11,13,17,19,23,29,31,37,43]){
 const L=logTable(p);
 for(let c=1;c<p-1;c++){
  for(let rho=0;rho<p-1;rho++){
   let J=[0,0];
   for(let z=2;z<p;z++)J=plus(J,e(rho*L.get(z)+c*L.get(red(1-z,p)),p-1));
   const scale=(rho===0||red(rho+c,p-1)===0)?1:Math.sqrt(p);
   assert(Math.abs(Math.hypot(...J)-scale)<2e-11);jacobi++;
  }
  for(let X=2;X<p;X++)for(let Y=2;Y<p;Y++){
   checkKernel(p,X,Y,(2*X+Y)%(p-1)+1,(X+2*Y)%(p-1)+1,3*X+5*Y,c,L);
   exactFields++; if(2*c!==p-1)nonQuadratic++;
  }
 }
 if(red(j*r*k*s*(j-r)*(k-s),p)){
  const A=red(r*inv(j,p),p),B=red(s*inv(k,p),p);
  for(let xi=0;xi<p;xi++)for(let c=1;c<p-1;c++)checkKernel(p,A,B,C,k,xi,c,L,H);
  if(t%p===0)primeMarked++;
 }
}
assert(jacobi&&exactFields&&nonQuadratic&&primeMarked);
console.log({jacobi,exactFields,nonQuadratic,primeMarked,properOldFixture:{t,C,H,Hks:H*k*s}});

// Infinite-line family: all formulas exact and bad factors have no common geometric root
// with fixed D0(m)=m^2+35m+769.
const ap=(A,B)=>Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]??0)+(B[i]??0));
const sc=(n,A)=>A.map(x=>n*x), sub=(A,B)=>ap(A,sc(-1,B));
const mp=(A,B)=>{let V=Array(A.length+B.length-1).fill(0);
 for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)V[i+j]+=A[i]*B[j];return V;};
const cp=A=>mp(mp(A,A),A);
const QQ=(A,B)=>ap(ap(mp(A,A),mp(A,B)),mp(B,B));
const rem=A=>{let b=A.slice();for(let i=b.length-1;i>=2;i--){const c=b[i];b[i-1]-=35*c;b[i-2]-=769*c;}return [b[0]??0,b[1]??0];};
const value=(A,w)=>A.reduce((s,c,i)=>s+c*w**i,0);
const au=[[29],[51]], cu=[[21],[49]], bl=[[9,1],[11,2]], dl=[[1,1],[9,2]];
const dd0=[769,35,1];
const theta=([x,y],[X,Y])=>[
 sub(mp(sub(x,y),QQ(X,Y)),mp(sub(X,Y),QQ(x,y))),
 sub(mp(sub(X,x),QQ(Y,y)),mp(sub(Y,y),QQ(X,x))),
 sub(cp(X),cp(x))
];
const comparisons=[[au,cu],[bl,dl],[au,bl],[cu,dl]];
const expected=[
  [[52626,0],[-56226,0],[-15128,0]],
  [[-62370,-2100],[66984,2250],[17728,600]],
  [[121646,8309],[26262,369],[-17508,-246]],
  [[179144,9359],[-23022,-531],[15348,354]]
];
const allRemainders=comparisons.flatMap(([A,B],i)=>{
 const rs=theta(A,B).map(rem);
 rs.forEach((r,j)=>{assert.equal(r[0],expected[i][j][0]);assert.equal(r[1],expected[i][j][1]);assert(r.some(x=>x));});
 return rs;
});
let splitOld=0, familyChecked=0, fieldPrime=null, classCount=null;
const squarefree=n0=>{let n=Math.abs(n0);for(let p=2;p*p<=n;p++)while(n%(p*p)===0)n/=p*p;return Math.sign(n0)*n;};
for(let p=17;p<350;p++){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(q=>p%q===0))continue;
 for(let m1=0;m1<p;m1++)if(red(value(dd0,m1),p)===0){
  const rs=au.concat(cu,bl,dl).map(f=>red(value(f,m1),p));
  if(rs.some(z=>!z)||new Set(rs.map(x=>Math.min(x,p-x))).size!==8)continue;
  if(allRemainders.some(xx=>red(value(xx,m1),p)===0))continue;
  if(red(-21*(m1+30)*(m1+2)*(m1+8),p)===0)continue;
  splitOld++;
  let classes=new Set();
  for(let i=4;i<15;i++){
   const m=m1+p*i, a=au.map(x=>value(x,m)), c=cu.map(x=>value(x,m)), b=bl.map(x=>value(x,m)), d=dl.map(x=>value(x,m));
   assert.equal(new Set([...a,...b,...c,...d]).size,8);
   const score=([x,y])=>cube(x)-cube(y), gap=([x,y])=>x-y;
   const t=score(a)-score(b), C=score(a)-score(c);
   assert.equal(t,score(c)-score(d));assert.equal(t,7*(m-20)*value(dd0,m));assert.equal(t%p,0);assert(t);
   assert.equal(C,126);
   const [j,r,k,s]=[gap(a),gap(c),gap(b),gap(d)];
   const H=C*(j*k-r*s)/((j-r)*(k-s));
   assert.equal(H,-21*(m+30));assert.equal(H*k*s,-21*(m+30)*(m+2)*(m+8));
   assert(red(j*r*k*s*(j-r)*(k-s)*H,p));classes.add(squarefree(H*k*s));familyChecked++;
  }
  fieldPrime=p;classCount=classes.size;
 }
}
assert(splitOld&&familyChecked&&classCount>=2);
console.log({splitOld,familyChecked,lastPrime:fieldPrime,lastClassCount:classCount});
