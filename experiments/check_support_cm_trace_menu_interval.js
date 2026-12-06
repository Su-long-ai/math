// Run: node experiments/check_support_cm_trace_menu_interval.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);


const tname=t=>t[0]+"/"+t[1];
const bq=Q(13n),aq=Q(4n);
function calib(X){return div(X,plus(times(aq,X),bq));}
function trace(X,U){return div(times(Q(2n),times(plus(X,U),minus(times(X,U),Q(1n)))),sq(minus(X,U))); }
const n=22;
const stats=[];
for(const kap of [0,-3,2]){
 const rows=new Map(),A=[];
 let gcdchecks=0,gcdClean=0,maxMultip=0,physical=0,calibrated=0,dilation=0;
 for(let x=2;x<n+2;x++)for(let y=2;y<x;y++){
  const h=x-y,H=x*x+x*y+y*y+kap,g=h*H,m=(1<<(x-2))|(1<<(y-2));A.push({x,y,h,H,g,m});
 }
 for(const e of A)for(const f of A){
  if(e.m&f.m)continue;
  const s=e.g-f.g,N=f.h*e.H-e.h*f.H;
  if(s<=0||!N||N===s||N===-s)continue;
  const a=BigInt(e.h+f.h),b=BigInt(e.h-f.h),c=BigInt(e.H-f.H),d=BigInt(e.H+f.H);
  const g=gcd(BigInt(s),BigInt(N)),prod=gcd(a,b)*gcd(a,d)*gcd(c,b)*gcd(c,d);
  check(a*c===BigInt(s+N)&&b*d===BigInt(s-N)&&prod%g===0n,"exact score gcd four-way split");
  gcdchecks++;if(g>7n)continue;
  gcdClean++;
  if(!rows.has(s))rows.set(s,[]);
  rows.get(s).push({N,mask:e.m|f.m});
 }
 const first=new Map(),tr0=new Set(),tr1=new Set();
 for(const [S,L] of rows)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
  const e=L[i],f=L[j];
  if(e.N===f.N||e.mask&f.mask)continue;
  const s=BigInt(S),N=BigInt(e.N),J=BigInt(f.N),X=Q(N,s),U=Q(J,s);
  const g=gcd(s,gcd(N,J)),den=lcm(X[1],U[1]);
  check(den===s/g&&g<=7n,"joint least denominator reads small-gcd true s");
  if(kap===0){
    const d=BigInt(n)**3n;
    check(eq(Q(d*N,d*s),X)&&eq(Q(d*J,d*s),U),"true pure critical-height dilation leaves abscissae fixed");
    dilation++;
  }
  physical++;
  const xnames=[tname(X),tname(U)].sort().join(':');
  if(!first.has(xnames))first.set(xnames,new Set());
  const ss=first.get(xnames);ss.add(S);if(ss.size>maxMultip)maxMultip=ss.size;
  if(ss.size>7)throw Error("denominator sharp projection");
  const t=trace(X,U);tr0.add(tname(t));
  if(!plus(times(aq,X),bq)[0]||!plus(times(aq,U),bq)[0])continue;
  const Y=calib(X),V=calib(U);
  if([Y,V].some(z=>!z[0]||eq(z,Q(1n))||eq(z,Q(-1n))))continue;
  check(!eq(Y,V),"global calibration invertible");
  tr1.add(tname(trace(Y,V)));calibrated++;
 }
 stats.push({kap,gcdchecks,gcdClean,physical,distinctPairs:first.size,rawTraceMenu:tr0.size,calibratedTraceMenu:tr1.size,maxExactSChoices:maxMultip,calibrated,dilation});
}
check(stats.every(s=>s.physical>1000&&s.calibratedTraceMenu>500&&s.maxExactSChoices<=7),"many genuine interval trace values");
console.log(stats);
