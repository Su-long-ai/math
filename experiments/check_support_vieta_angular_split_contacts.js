"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
function F(a,b=1n){assert(b!==0n,"zero denom");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const sc=(a,b)=>mul(a,F(b));
const sq=a=>mul(a,a), cb=a=>mul(sq(a),a);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const mod=(x,q)=>(x%q+q)%q;
const vp=(x,p)=>{assert(x!==0n,"zero valuation");let i=0;while(x%p===0n){++i;x/=p}return i};
const val=(x,p)=>vp(x[0],p)-vp(x[1],p);

const L=P=>P[0]+P[1], J=P=>P[0]-P[1];
const N=([x,y])=>x*x-x*y+y*y;
const score=(P,k)=>L(P)*(N(P)+k);
function angle(P,B){
 const H=L(P)-L(B),j=J(P)-J(B),A=H*H+3n*j*j; 
 const a=F(H*L(B)+3n*j*J(B),A), c=F(H*J(B)-j*L(B),A);
 return sub(F(3n*j,H),div(add(sc(a,2n),F(1n)),c));
}
function ecAdd(P,Q,curve){
 if(!P)return Q;if(!Q)return P;
 const [x,y]=P,[X,Y]=Q;
 if(eq(x,X)&&eq(y,neg(Y)))return null;
 const w=eq(x,X)?div(sc(sq(x),3n),sc(y,2n)):div(sub(Y,y),sub(X,x));
 const r=sub(sub(sq(w),x),X),s=sub(mul(w,sub(x,r)),y);
 assert(eq(sq(s),add(cb(r),curve)),"EC rational addition exact");
 return [r,s];
}
function pow(a,b,q){let x=1n;for(;b;b>>=1n,a=a*a%q)if(b&1n)x=x*a%q;return x}
function qp(a,q){assert(a[1]%q!==0n,"good rational denom");return mod(a[0]*pow(mod(a[1],q),q-2n,q),q)}
const prime=q=>{if(q<2n)return false;for(let j=2n;j*j<=q;j++)if(q%j===0n)return false;return true};
const raw=[
 [[4n,134n],[102n,107n],[2n,160n],[120n,131n],0n,89n],
 [[4n,131n],[1n,3n],[2n,139n],[25n,75n],0n,41n],
 [[5n,115n],[89n,90n],[4n,105n],[77n,85n],0n,53n],
 [[2n,38n],[1n,56n],[14n,34n],[24n,53n],7n,17n]
];
let full=0,inertNoRoot=0,contact=0,nontrivial=0;
for(const [P,B,Q,W,k,own] of raw){
 assert(new Set([...P,...B,...Q,...W]).size===8,"private true octet");
 const h=score(P,k)-score(B,k);assert(h===score(Q,k)-score(W,k)&&h!==0n,"verified same full h");
 // The nonpure fixture marks the first rather than second arm.
 const target=k===0n?[Q,W]:[P,B],source=k===0n?[P,B]:[Q,W];
 assert((L(target[0])-L(target[1]))%own===0n&&h%own!==0n,"chosen actual target own directional prime");
 const m=angle(...source), v=angle(...target), a=add(sq(m),F(3n)), b=add(sq(v),F(3n));
 const C=sc(sq(a),-3n), P0=[a,mul(a,m)];
 const early=[];let cur=null;
 for(let j=1;j<=6;j++){
  cur=ecAdd(cur,P0,C);assert(cur,"nonzero physical multiple");
  const t=div(cur[1],a), S=add(sq(t),F(3n)), x=div(cur[0],a);
  assert(eq(S,mul(a,cb(x))),"actual rational multiples keep early angular cubic class");
  const re=div(sc(t,12n),S),im=div(sub(sq(t),F(9n)),S);
  assert(im[0]!==0n,"actual rational multiple plus T yields nonrational ordinate");
  assert(!early.some(([_,r,i])=>eq(re,r)&&(eq(im,i)||eq(im,neg(i)))),"disjoint early conjugate branch pairs");
  early.push([t,re,im,x]);
 }
 for(let q=5n;q<5000n;q++)if(prime(q)){
  if([a,b,v].some(f=>f[0]%q===0n||f[1]%q===0n)||early.some(R=>R.some(f=>f[1]%q===0n)))continue;
  const vr=qp(v,q), ar=qp(a,q), br=qp(b,q);
  const base=early.map(([t,re,im,x])=>[qp(t,q),qp(re,q),qp(im,q),qp(x,q)]);
  const pieces=base.map(([t,re,im,x])=>mod((vr-re)**2n+3n*im**2n,q));
  if(q%3n===2n){if(base.every(([t,re,im,x])=>im!==0n)){assert(pieces.every(z=>z!==0n),"good inert prime cannot be interior");inertNoRoot++;}continue;}
  // Only look for a square root at an actual contact.
  if(pieces.every(z=>z!==0n)){++full;continue;}
  let s=0n;while((s*s+3n)%q!==0n&&s<q)s++;
  assert(s<q,"split prime has square root of -3");
  const res=base.flatMap(([t,re,im,x])=>[mod(re+s*im,q),mod(re-s*im,q)]);
  if(new Set(res).size!==12)continue;
  ++full;
  for(let j=0;j<6;j++)if(pieces[j]===0n){
   const [t,re,im,x]=base[j],r=res[2*j]===vr?s:mod(-s,q);
   assert(mod(re+r*im,q)===vr,"realized early actual translated multiple");
   if(mod(t+r,q)===0n)continue;
   const z=mod(-2n*r*x*pow(mod(t+r,q),q-2n,q),q);
   assert(z!==0n&&mod(ar*z**3n,q)===br,"actual target-to-source angular cubic ratio is a residue");
   if(pow(ar,(q-1n)/3n,q)!==1n)++nontrivial;
   ++contact;
  }
 }
}
assert(contact>0,"same physical octets have genuine split radical contacts");
assert(nontrivial>0,"some matching source/target classes are both nontrivial residues");
console.log("original split contact tests",full,"inert exclusions",inertNoRoot,"true split contacts",contact,"common nonprincipal",nontrivial);
