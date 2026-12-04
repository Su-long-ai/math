'use strict';

const assert=(test,name)=>{if(!test)throw new Error(name||'assertion failed');};
const abs=x=>x<0n?-x:x;
const mod=(x,p)=>((x%p)+p)%p;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const frac=(a,b)=>{const c=gcd(a,b);assert(c>0n&&b!==0n);a/=c;b/=c;return b<0n?[-a,-b]:[a,b];};
const pf=a=>{const out=[];a=abs(a);for(let l=2n;l*l<=a;l++)if(a%l===0n){out.push(l);while(a%l===0n)a/=l;}if(a>1n)out.push(a);return out;};
const f=(x,k=0n)=>x*x*x+k*x;
const Q=(x,y,k=0n)=>x*x+x*y+y*y+k;
const g=([x,y],k=0n)=>f(x,k)-f(y,k);
const gap=([x,y])=>x-y;
const N=([x,y],[z,w])=>(x-y)*Q(z,w)-(z-w)*Q(x,y);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
const ord=(x,p)=>{assert(x!==0n);let k=0;while(x%p===0n){x/=p;k++;}return k;};
const ordPhi=(a,b,p)=>ord(f(b[0])-f(a[0]),p)+ord(N(a,b),p)-ord(D(a,b),p);
const ordV=(e,i,c,d,p)=>ordPhi(e,c,p)+ordPhi(i,d,p)-ordPhi(e,i,p)-ordPhi(c,d,p);
const clean=(raw,p,fn)=>raw.every(a=>mod(fn(a),p)!==0n)&&
 new Set(raw.flatMap(a=>[mod(fn(a),p).toString(),mod(-fn(a),p).toString()])).size===2*raw.length;
const power=(x,n,p)=>{let ans=1n;x=mod(x,p);while(n>0n){if(n&1n)ans=mod(ans*x,p);x=mod(x*x,p);n>>=1n;}return ans;};
function native(row,p){
 return row.map(c=>mod(Q(...c)*power(gap(c),p-2n,p),p).toString()).join(',');
}
function witness(){
 const E=[[56n,84n],[38n,4n]], F1=[[8n,92n],[96n,106n]], F2=[[52n,83n],[117n,116n]], q=41n;
 const raw=[...E,...F1,...F2].flat(), own=[197n,5741n,269n];
 assert(new Set(raw).size===12,'all twelve actual heads and tails');
 for(const p of [q,...own]){
   assert(pf(p).length===1&&pf(p)[0]===p);
   assert(clean(raw,p,x=>x)&&clean(raw,p,x=>f(x)),'whole palette signed isolated');
   assert((-471896n)%p!==0n);
 }
 for(const R of [E,F1,F2]){
   assert(g(R[0])-g(R[1])===-471896n);
   assert(native(R,q)==='1,4');
 }
 assert(ordPhi(E[0],E[1],q)===0);
 for(const [idx,F] of [F1,F2].entries()){
   assert(g(E[0])-g(F[0])!==0n&&mod(g(E[0])-g(F[0]),q)!==0n);
   assert(ordPhi(E[0],F[0],q)===1&&ordPhi(E[1],F[1],q)===1);
   assert(ordPhi(F[0],F[1],q)===0&&ordV(...E,...F,q)===2);
   assert(ordV(...E,...F,own[0])===-1&&ordV(...E,...F,own[idx+1])===-1);
 }
 return {q:41,oldPrimes:[197,5741,269],t:-471896,neighbours:2,horizontalValuationEach:1};
}
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
const mul=(a,b)=>{const out=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]+=a[i]*b[j];return out;};
const evaluate=(g,x)=>g.reduceRight((s,c)=>s*x+c,0n);
const scale=(a,c)=>a.map(x=>x*c);
const shifted=(a,e)=>Array(e).fill(0n).concat(a);
function substitute(A,C,a){
 const d=A.length-1;
 let out=[0n],power=[1n];
 for(let i=0;i<=d;i++){
   out=add(out,shifted(scale(power,A[i]),(a-1)*(d-i)));
   power=mul(power,C);
 }
 return out;
}
function det(M){
 const A=M.map(r=>r.slice());let den=1n,sgn=1n,n=A.length;
 if(n===0)return 1n;
 for(let i=0;i<n-1;i++){
  let k=i;while(k<n&&A[k][i]===0n)k++;
  if(k===n)return 0n;
  if(k!==i){[A[k],A[i]]=[A[i],A[k]];sgn=-sgn;}
  const top=A[i][i];
  for(let x=i+1;x<n;x++){
   for(let y=i+1;y<n;y++){
    const z=A[x][y]*top-A[x][i]*A[i][y];assert(z%den===0n,'Bareiss exact');
    A[x][y]=z/den;
   }
   A[x][i]=0n;
  }
  den=top;
 }
 return sgn*A[n-1][n-1];
}
function resultant(F,G){
 const n=F.length-1,m=G.length-1,s=n+m;
 const matrix=Array.from({length:s},()=>Array(s).fill(0n));
 for(let i=0;i<m;i++)for(let j=0;j<=n;j++)matrix[i][i+j]=F[n-j];
 for(let i=0;i<n;i++)for(let j=0;j<=m;j++)matrix[m+i][i+j]=G[m-j];
 return det(matrix);
}
function main(){
 const fresh=witness();
 const ranks={exact:0,constant:0,exceptional:0,positiveSupport:0,negativeSupport:0,crit:0,zeroCoordinate:0};
 let state=472451;
 function draw(){
   state=(Math.imul(state,1664525)+1013904223)>>>0;
   return BigInt((state>>>8)%15)-5n;
 }
 for(const kap of [-12n,0n,7n,31n])for(let ii=0;ii<1500;ii++){
  const x=draw(),y=draw(),u=draw(),v=draw(),j=x-y,k=u-v;
  if(j===0n||k===0n)continue;
  const G=g([x,y],kap), I=g([u,v],kap),t=G-I;
  if(G===0n||I===0n||t===0n)continue;
  assert(I%k===0n);
  const C=[3n*x*x+kap,-3n*x,1n], F=[-t,...C];
  assert(evaluate(C,j)===Q(x,y,kap)&&evaluate(F,j)===I);
  if(C[0]===0n)ranks.crit++;
  if([x,y,u,v].includes(0n))ranks.zeroCoordinate++;
  // Make an exact actual bidegree (2,2) relation R(X,Y)=R(K1,K2)
  // with both extreme X-polynomials tracked independently for the
  // positive and negative valuation extremes.
  for(const a of [1,2])for(const b of [1,2]){
   const [p,r]=frac(G,j**BigInt(a)),[q,s]=frac(I,k**BigInt(b));
   const den=r*r*s*s;
   const val=(p*p+2n*p*r)*s*s+(p*p+p*r+2n*r*r)*q*s+(p*r+r*r)*q*q;
   const Alo=[-val,2n*den,den],Amid=[2n*den,den,den],Ahi=[den,den];
   const Blo=substitute(Alo,C,a), Bmid=substitute(Amid,C,a), Bhi=substitute(Ahi,C,a);
   const ll=evaluate(Blo,j),mm=evaluate(Bmid,j),hh=evaluate(Bhi,j);
   assert(ll*s*s+mm*q*s+hh*q*q*j**BigInt(a-1)===0n,'exact curve relation');
   const RL=resultant(F,Blo),RH=resultant(F,Bhi);
   if(RL===0n||RH===0n){ranks.exceptional++;continue;}
   ranks.exact++;
   for(const p0 of pf(q)){
     ranks.positiveSupport++;
     assert((t*RL*RH)%p0===0n,'positive support resulted');
     if(t%p0!==0n)assert(RL%p0===0n,'least exponent supports positive valuation');
   }
   for(const p0 of pf(s)){
     ranks.negativeSupport++;
     assert((t*RL*RH)%p0===0n,'negative support resulted');
     if(t%p0!==0n)assert(RH%p0===0n,'greatest exponent supports negative valuation');
   }
   assert(resultant(F,[3n])===27n);ranks.constant++;
  }
 }
 // At x=4, t=f(4)-f(1)=63, j=3, pure K1=7; this exceptional
 // head is algebraically real even though this candidate has F_x=0.
 assert(resultant([-63n,48n,-12n,1n],[48n,-19n,1n])===0n);
 assert(ranks.exact>10000&&ranks.positiveSupport>10000&&ranks.negativeSupport>1000&&ranks.exceptional>10);
 assert(ranks.crit>100&&ranks.zeroCoordinate>500);
 return {fresh,ranks,pass:true};
}
if(typeof module!=='undefined'){module.exports={main};if(require.main===module)process.stdout.write(JSON.stringify(main())+'\n');}
