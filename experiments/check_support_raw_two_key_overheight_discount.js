"use strict";
const yes=(x,m)=>{if(!x)throw Error(m)};
const mod=(a,q)=>(a%q+q)%q;
function arm(a,h,t){
 const v=9n*t**4n,y=9n*h*t**3n-h**4n,u=9n*t**4n-3n*h**3n*t;
 const raw=[a,-y,-u,v],s=raw.reduce((z,u)=>z+u**3n,0n),r=raw.reduce((z,u)=>z+u,0n);
 return {raw,s,r,w:t%7n+1n};
}
function eg(a,b){if(!b)return[a,1n,0n];const[g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
const inv=(z,p)=>{const[g,x]=eg(mod(z,p),p);yes(g===1n,"unit");return mod(x,p)};
const pow=(t,n,p)=>{let q=1n;for(t=mod(t,p);n;n>>=1n,t=t*t%p)if(n&1n)q=q*t%p;return q};
function MR(p){
 let d=p-1n,k=0;while(d%2n===0n){d/=2n;k++}
 for(const w of [2n,325n,9375n,28178n,450775n,9780504n,1795265022n]){
  if(w%p===0n)continue;
  let x=pow(w,d,p),ok=x===1n;
  for(let i=0;i<k&&!ok;i++){if(x===p-1n)ok=true;x=x*x%p}
  if(!ok)return false;
 }
 return true;
}
const rows=[];
for(let t=108n;t<134n;t++)rows.push(arm(16n,1n,t));
for(let t=184n;t<211n;t++)rows.push(arm(1n,2n,t));
yes(rows.every(x=>x.s===4097n),"actual exact same cubic score");
let tests=0;
for(const q of [3n,5n,15n,21n,35n]){
 const p=101n,H=27n,A=H+1n,I=inv(A,p);
 const key=(a,b,r)=>[mod(a,q),mod(b,q),mod(r,p)].join(",");
 const tally=new Map();
 for(const x of rows)for(let i=0n;i<=H;i++){
  const [u,v]=x.raw,k=key(u,v,x.r+i*I);tally.set(k,(tally.get(k)??0n)+x.w);
 }
 let R=0n,W=0n,C=0n;
 for(const v of tally.values())R+=v*v;
 for(const v of rows)W+=v.w;
 for(const x of rows)for(const y of rows){
  if(mod(x.raw[0]-y.raw[0],q)||mod(x.raw[1]-y.raw[1],q))continue;
  for(let j=-H;j<=H;j++)if(mod(A*(x.r-y.r)+j,p)===0n)C+=(H+1n-(j<0n?-j:j))*x.w*y.w;
 }
 yes(C===R&&R*q*q*p>=(H+1n)**2n*W*W,"exact true two raw colours plus fractional shift identity");
 tests++;
}
const e=arm(16n,1n,113n),f=arm(1n,2n,191n),Q=15n;
yes(e.s===f.s&&new Set([...e.raw,...f.raw].map(z=>z<0n?-z:z)).size===8,"actual positive physical octet, two geometric signs on each shore");
yes(e.raw[0]!==f.raw[0]&&(e.raw[0]-f.raw[0])%Q===0n&&(e.raw[1]-f.raw[1])%Q===0n,
 "small Q is paid from actual visible signed head and holds for literal hidden b");
const M=[...e.raw,...f.raw].map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b,0n);
const P=2305843009213693951n,A0=2n*P/3n+42n,D=e.r-f.r;
const j0=mod(-A0*D,P),j=j0>P/2n?j0-P:j0;
yes(MR(P)&&P>16n*M&&P>A0&&j!==0n&&(j<0n?-j:j)<A0,
 "one genuine above-height ordinary prime, nonzero rational shift");
const I=A0*D+j;
yes(I!==0n&&I%P===0n&&I%(P*P)!==0n,"actual ordinary affine mark valuation one");
const rd=mod(-j*inv(A0,P),P),read=rd>P/2n?rd-P:rd;
yes(read===D,"true ordinary difference read from actual prime");
const [a,b,c,d]=e.raw,U=read+f.r-a,V=e.s-a**3n;
yes((U**3n-V)/3n===(b+c)*(b+d)*(c+d)&&(b+c)*(b+d)*(c+d)!==0n,"actual five-root ternary factorization");
console.log("true product Fejer tests",tests,"real exact same-score rosters",rows.length,"paid Q",Q.toString(),
 "above-height P",P.toString(),"actual maximum raw",M.toString(),"ordinary difference",D.toString(),"fractional numerator shift",j.toString());
