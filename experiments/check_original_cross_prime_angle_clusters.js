// Node, no dependencies. Full exact finite check; numbers stay below 2^53.
const mod=(a,p)=>(a%p+p)%p;
function verify(b,s){if(!b)throw Error(s);}
function gcd(a,b){while(b){const r=a%b;a=b;b=r;}return Math.abs(a);}
function pow(a,e,p){let s=1;while(e){if(e%2)s=mod(s*a,p);a=mod(a*a,p);e=Math.floor(e/2);}return s;}
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;}
function inv(a,p){verify(mod(a,p)!==0,"zero denominator");return pow(mod(a,p),p-2,p);}
function logTable(p){
 for(let g=2;g<p;g++){
  const tab=new Map();let x=1,l=0;
  while(!tab.has(x)){tab.set(x,l++);x=x*g%p;}
  if(tab.size===p-1)return tab;
 }
 throw Error("prime generator not found");
}
function angle(h,i,p,H=0,W=1){
 const D=p*(p-1),u=mod(h-H,p),l=logTable(p).get(mod(i*inv(W,p),p)),
       a=mod((p-1)*u+p*l,D),d=gcd(a,D);
 return {a,D,u,l,n:a/d,d:D/d};
}
const E=[111,101,72,33],F=[12,8,13,10],J=[52,16,60,43],palette=[...new Set([...E,...F,...J])];
const score=(x,y)=>x**3-y**3;
const ordered=[];
for(const [[b,v,B,V],p,hExpected,iExpected] of [[F,71,0,54],[J,79,0,74]]){
 const [a,y,A,Y]=E,G=score(a,y),L=score(A,Y),C=G-L,t=G-score(b,v),
       gaps=[a-y,A-Y,b-v,B-V], [j,r,k,s]=gaps;
 verify(t!==0&&t%p===0&&C===19&&C===score(b,v)-score(B,V),"not true old level");
 const signed=new Set(palette.flatMap(x=>[mod(x,p),mod(-x,p)]));
 verify(signed.size===2*palette.length&&!signed.has(0),"whole signed fixture palette has alias");
 verify(new Set([...E,b,v,B,V]).size===8,"not eight distinct physical entries");
 const D=mod((a-b-A+B)*(y-v-Y+V),p);
 const N=mod((b-a)*(v-y)-(B-A)*(V-Y),p),T=mod(a**3-A**3-b**3+B**3,p);
 const h=mod(T*N*inv(D,p),p),
       i=[C,j-r,k,s,k-s,j*k-r*s].reduce((z,w)=>mod(z*mod(w,p),p),1);
 verify(h===hExpected&&i===iExpected,"wrong literal phase values");
 const zero=angle(h,i,p,0,2928),active=angle(h,i,p,1,2928);
 verify(zero.n===1&&zero.d===2,"same physical ordinary angle expected on both primes");
 verify(active.n===p-2&&active.d===2*p&&active.d<active.D,"unreduced active fraction fixture");
 ordered.push({p,C,t,h,i,zero,active});
}
// Scan every active fraction on a complete small dyad, including unreduced ones.
const P=42,H=P**3,arr=[];
for(let p=P;p<2*P;p++)if(prime(p)){
 const D=p*(p-1);
 for(let a=1;a<D;a++)if(a%p!==0){
   const g=gcd(a,D);verify((D/g)%p===0,"own prime washed from reduced denominator");
   arr.push({p,D,a,d:D/g,n:a/g});
 }
}
arr.sort((x,y)=>x.a*y.D-y.a*x.D);
for(let k=1;k<arr.length;k++)verify(arr[k].a*arr[k-1].D!==arr[k-1].a*arr[k].D,"cross-prime equality on active digit");
const A=arr.concat(arr.map(x=>({...x,a:x.a+x.D,n:x.n+x.d})));
const near=(x,y)=>(y.a*x.D-x.a*y.D)*H<=x.D*y.D;
let end=0,maxSize=1,intervals=0,pairChecks=0,centerChecks=0,imprimitive=0;
for(let j=0;j<arr.length;j++){
 end=Math.max(j,end);while(end+1<A.length&&near(A[j],A[end+1]))end++;
 if(end===j)continue;
 intervals++;maxSize=Math.max(maxSize,end-j+1);
 const z=A.slice(j,end+1),star=z.reduce((x,y)=>x.d>=y.d?x:y),maxD=star.d;
 verify(maxD*maxD>=H,"separation by maximal reduced denominator");
 verify(new Set(z.map(x=>x.p)).size===z.length,"unexpected same-prime neighbouring fractions");
 const S=z.map(x=>{
  const m=x.a*maxD-star.n*x.D;
  verify(Math.abs(m)*H<=maxD*x.D,"short integer lies outside its interval");
  verify(mod(m+star.n*x.D,maxD)===0,"m residue");
  centerChecks++;if(x.d<x.D)imprimitive++;
  return m;
 });
 for(let s=0;s<z.length;s++)for(let t=s+1;t<z.length;t++){
  const x=z[s],y=z[t],d=x.D-y.D,dp=x.p-y.p;
  verify(d!==0&&d/dp===x.p+y.p-1,"difference factor fails exact reconstruction");
  verify(mod(star.n*d+S[s]-S[t],maxD)===0,"difference residue not named by short integers");pairChecks++;
 }
}
verify(intervals>0&&imprimitive>0&&pairChecks>0,"degenerate ledger test");
console.log(JSON.stringify({ordered,P,H,activeFractions:arr.length,intervals,maxSize,pairChecks,centerChecks,imprimitive}));

// Bounded independent multipliers: for one fixed nonzero new wild digit, at
// each p every k<P gives a unique old wild digit. This exhausts the tame lifts.
const K0=12;let flexLifts=0,peakLower=0,rootChecks=0;
for(let p=P;p<2*P;p++)if(prime(p)){
 const count=new Uint16Array(p-1);let cap=0;
 for(let k=1;k<=K0;k++){
   cap+=gcd(k,p-1);const u=inv(k,p);
   verify(k*u%p===1,"variable step erased own prime");
   for(let l=0;l<p-1;l++){
     count[k*l%(p-1)]++;flexLifts++;
     const reduced=(p*(p-1))/gcd((p-1)*u+p*l,p*(p-1));
     verify(reduced%p===0,"active underlying denominator lost its prime");
     const d=(p-1)/gcd(k*l,p-1);
     verify((k*d)%((p-1)/gcd(l,p-1))===0,"zero-wild order not among early roots");
     rootChecks++;
   }
 }
 verify(count[0]===cap&&Math.max(...count)===cap,"gcd sum is not the full tame bound");
 peakLower=Math.max(peakLower,cap);
}
console.log(JSON.stringify({K0,flexLifts,peakLower,rootChecks}));
