"use strict";
const yes=(x,t)=>{if(!x)throw Error(t)};
const M=(x,p)=>(x%p+p)%p;
const m=(x,p)=>(x%p+p)%p;
const ord=(x,p)=>{let d=0;while(x&&x%p===0n){x/=p;d++}return d};
function data(a,b,c,d,k){
 const h=(a,b)=>a*a-a*b+b*b+k;
 const n=(a,b,c,d)=>-(c+d)*h(a,b)-(a+b)*h(c,d);
 const s=a*a*a+b*b*b+c*c*c+d*d*d+k*(a+b+c+d);
 return [s,n(a,b,c,d),n(a,c,b,d)];
}
let total=0,mx=0;const records=[];
for(const p of [7,11,13,17,19,23,29,31,37]){
 let nmax=0,used=0;
 const seen=new Uint8Array(p**4);
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
  const k=(a%2===0?0:-5); // a is already in the key, so each field fibre has a fixed kappa
  const vals=data(a,b,c,d,k),s=m(vals[0],p),n1=m(vals[1],p),n2=m(vals[2],p);
  const delta=m(n1-n2,p),E=m(2*s-n1-n2,p),H=m(2*s+n1+n2,p);
  if(!delta||E===m(5*delta,p)||E===m(-5*delta,p))continue;
  const r=m(a+b+c+d,p),v=m(a-d,p),w=m(b-c,p),u=m(2*a-v,p),z=m(r-u,p);
  yes(delta===m(r*v*w,p)&&E===m(r*(4*k+u*u-u*z+z*z+v*v+w*w),p)&&H===m((6*a-3*v-r)*v*v+(2*r-6*a+3*v)*w*w,p),"raw eq1 exact in actual slots");
  const code=((a*p+s)*p+n1)*p+n2;
  const ct=++seen[code];yes(ct<=27,"nonexceptional actual finite fibre at most 27");
  nmax=Math.max(nmax,ct);used++;
 }
 mx=Math.max(mx,nmax);total+=used;records.push(p+":"+nmax);
}
function arm(r,k,t){
 return [r,-(9n*k*t**3n-k**4n),-(9n*t**4n-3n*k**3n*t),9n*t**4n];
}
function K(s,x,y,t){return s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n}
function early(s,x,a,b){
 const B=(x*x+s*s)**2n,D=4n*s*x*(x*x-s*s);
 return (a-b)**2n*B*B-2n*(a+b)*(a*b-1n)*B*D+(a*b+1n)**2n*D*D;
}
const roots=(s,x,y,p)=>Array.from({length:Number(p)},(_,i)=>BigInt(i)).filter(t=>K(s,x,y,t)%p===0n);
const prime=p=>{if(p<2n)return false;for(let k=2n;k*k<=p;k++)if(p%k===0n)return false;return true};
function bez(a,b){if(!b)return[a,1n,0n];const [g,x,y]=bez(b,a%b);return[g,y,x-a/b*y]}
function CRT(ls){let t=0n,d=1n;for(const [a,m] of ls){const [g,x]=bez(M(d,m),m);yes(g===1n,"crt");t+=d*M((a-t)*x,m);d*=m}return t+d}
function good(s,x,y,p){
 const d=m(x-y,p),E=m(2n*s-x-y,p);
 return d!==0n&&m(E-5n*d,p)!==0n&&m(E+5n*d,p)!==0n;
}
function simple(s,x,y,p,a){
 for(let j=0n;j<p;j++)if(ord(K(s,x,y,a+j*p),p)===1)return a+j*p;
 throw Error("simple primitive lift");
}
let f;
for(let i=113n;i<127n&&!f;i++)for(let j=181n;j<201n&&!f;j++){
 const A=arm(16n,1n,i),B=arm(1n,2n,j);
 const [s,x1,x2]=data(...A,0n),[s2,y1,y2]=data(...B,0n);
 yes(s===4097n&&s===s2&&new Set([...A,...B].map(z=>z<0n?-z:z)).size===8,"same exact native cubic score, actual signed private octet");
 const live=[];
 for(let p=13n;p<=149n;p++)if(prime(p)&&s*(x1-y1)*(x2-y2)*x1*x2*y1*y2*(x1*x1-s*s)*(x2*x2-s*s)*(y1*y1-s*s)*(y2*y2-s*s)%p&&good(s,x1,x2,p)&&good(s,y1,y2,p)){
  const R=roots(s,x1,y1,p),S=roots(s,x2,y2,p);
  if(R.length===2&&S.length===2)live.push([p,R,S]);
 }
 if(live.length>=2)f={A,B,s,x1,x2,y1,y2,L:live.slice(0,2)};
}
yes(f,"two true small ordinary primes implement both real recuts");
const {A,B,s,x1,x2,y1,y2,L}=f;
const T1=CRT(L.map(([p,R,S])=>[simple(s,x1,y1,p,R[0]),p*p]));
const T2=CRT(L.map(([p,R,S])=>[simple(s,x1,y1,p,R[1]),p*p]));
const T3=CRT(L.map(([p,R,S])=>[simple(s,x2,y2,p,S[0]),p*p]));
yes(early(s,x1,T1,T2)!==0n&&early(s,y1,T1,T2)!==0n,"independent nonzero genuine early name integers");
let options=0;
for(const [p,R,S] of L){
 yes((T1-T2)%p!==0n&&ord(K(s,x1,y1,T1),p)===1&&ord(K(s,x1,y1,T2),p)===1&&ord(K(s,x2,y2,T3),p)===1,
  "one paid same prime: complementary actual first cut and second genuine primitive mark");
 yes(early(s,x1,T1,T2)%p===0n&&early(s,y1,T1,T2)%p===0n,"read prime independently from either original shore");
 const a=M(A[0],p),np=Number(p),tmp=[];
 for(let b=0n;b<p;b++)for(let c=0n;c<p;c++)for(let d=0n;d<p;d++){
  const [g,n1,n2]=data(a,b,c,d,0n);
  if((g-s)%p===0n&&good(s,n1,n2,p)&&K(s,n1,y1,T1)%p===0n&&K(s,n2,y2,T3)%p===0n)tmp.push([b,c,d].join(","));
 }
 yes(tmp.includes(A.slice(1).map(z=>M(z,p)).join(","))&&tmp.length<=108,"all three genuine hidden residue slots in the joint modulo-prime menu");
 options+=tmp.length;
}
console.log("exhaustive nonexceptional actual field rows",total,"max fibres by prime",records.join(","),"observed global max",mx);
console.log("same physical octet [s,x1,x2,y1,y2]",...[s,x1,x2,y1,y2].map(String),
 "paid common primes",L.map(r=>r[0].toString()).join(","),"joint actual combined per-prime options",options);

const pe=31,k=17;
const seenR=new Uint8Array(pe**4),seen3=new Uint8Array(pe**4);
let mR=0,m3=0,wh=0;
for(let a=0;a<pe;a++)for(let b=0;b<pe;b++)for(let c=0;c<pe;c++)for(let d=0;d<pe;d++){
 const [s,N1,N2]=data(a,b,c,d,k).map(i=>m(i,pe)),N3=m(data(a,d,b,c,k)[1],pe);
 const r=m(a+b+c+d,pe);if(!r)continue;
 const u=m(a+d,pe),z=m(b+c,pe),v=m(a-d,pe),w=m(b-c,pe);
 const sel=[a+b-c-d,a+c-b-d,a+d-b-c].map(i=>m(i,pe));
 const sn=m(N1+N2+N3,pe),B=m(r*r*r+16*k*r,pe),Cs=m(20*s+12*sn,pe);
 const A=[N1,N2,N3].map(i=>m(8*s+28*i-12*sn,pe));
 yes(sel.every((t,i)=>m(7*r*t*t,pe)===m(A[i]-B,pe))&&m(21*sel[0]*sel[1]*sel[2],pe)===m(B+Cs,pe),
   "actual three-recut Walsh identities");
 yes(m(7*r**3*(B+Cs)**2-9*(A[0]-B)*(A[1]-B)*(A[2]-B),pe)===0,"actual degree-nine raw sum polynomial");
 const ucode=((s*pe+r)*pe+N1)*pe+N2,icode=((s*pe+N1)*pe+N2)*pe+N3;
 const cu=++seenR[ucode],ci=++seen3[icode];yes(cu<=32&&ci<=72,"both no-head actual bounds");
 mR=Math.max(mR,cu);m3=Math.max(m3,ci);wh++;
}
console.log("three-recut/known-ordinary-sum test rows",wh,"observed maxima",mR,m3);
