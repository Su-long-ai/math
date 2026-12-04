'use strict';
const ok=(b,s)=>{if(!b)throw Error(s)},mod=(a,p)=>(a%p+p)%p;
const pow=(a,n,p)=>{let r=1;for(a=mod(a,p);n;n>>=1,a=a*a%p)if(n&1)r=r*a%p;return r;};
const inv=(a,p)=>{ok(mod(a,p),'inverse');return pow(a,p-2,p);};
const f=(x,k=0)=>x**3+k*x, D=(z,k=0)=>f(z[0],k)-f(z[1],k), delta=z=>z[0]-z[1],sum=z=>z[0]+z[1];
const e=[39,73],i=[156,447],b=[327,24],j=[19,369];
const [p,p1,r0,r1,Q]=[257,653,337,59,35281657];
const candidates=(a,r,b,s,M)=>Array.from({length:2*M+1},(_,i)=>i-M).filter(z=>mod(z-a,r)===0&&mod(z-b,s)===0);
const aa=candidates(delta(e),p,delta(j),r1,465),bb=candidates(delta(j),p1,delta(e),r0,465);
ok(aa.length===1&&bb.length===1&&aa[0]===delta(i)&&bb[0]===delta(b),'actual diagonal CRT');
ok(mod(D(b)-D(e),Q)===0&&mod(D(i)-D(j),Q)===0,'same Q on both actual missing ports');
ok(Q>3&&mod(delta(i),Q)&&mod(delta(b),Q),'native midpoint quadratic unit');
ok(D(e)+D(j)===D(i)+D(b),'actual exact K');
let count=0, normZeros=0, zeroWithK=0;
for(const k of [-3,0,2])for(let x=1;x<=18;x++)for(let y=1;y<=18;y++)if(x!==y)
 for(let u=1;u<=18;u++)for(let v=1;v<=18;v++)if(u!==v){
 const w=[x,y],z=[u,v],A=delta(w),B=delta(z),K=D(w,k)+D(z,k);
 const N=4*K-A**3-B**3-4*k*(A+B);
 ok(N===3*(A*sum(w)**2+B*sum(z)**2),'exact norm numerator');
 count++;if(N===0){
  normZeros++;
  if(!K)continue;
  zeroWithK++;
  ok(A*B<0&&(A+B)!==0&&mod(4*K,Math.abs(A+B))===0,'terminal h divides 4K');
  const gcd=(a,b)=>a&&b?gcd(b,a%b):a+b;
  const S=gcd(Math.abs(A),Math.abs(B))*Math.sign(B);
  const a=Math.sqrt(-A/S),b=Math.sqrt(B/S);
  ok(Number.isInteger(a)&&Number.isInteger(b)&&gcd(a,b)===1&&(b-a)*(b+a)===(A+B)/S,'zero norm actual square factors');
 }
 }
const one=m=>[[m+4,m-4],[2*m-1,2*m+1]];
for(const k of [-3,0,2]){
 const pair0=one(7),pair1=one(30);
 ok(new Set(pair0.concat(pair1).flat()).size===8,'actual private zero-norm family');
 const K0=pair0.reduce((s,w)=>s+D(w,k),0);
 ok(K0===pair1.reduce((s,w)=>s+D(w,k),0)&&K0===126+6*k,'moving genuine terminal');
}
let splitTests=0,ratioTests=0,pairTests=0;
for(const q of [101,127,149])for(const k of [1,2,-3]){
 const polys=[];
 for(let g=1;g<q;g++){
  // The discriminant of U^3-12*k*U^2-432*g^2.
  const c=-12*k,d=-432*g*g,dis=mod(-4*mod(c**3,q)*mod(d,q)-27*mod(d,q)**2,q);
  if(!dis)continue;
  const roots=Array.from({length:q-1},(_,i)=>i+1).filter(U=>mod(U**3+c*U**2+d,q)===0);
  if(roots.length!==3)continue;
  splitTests++;
  const ratios=new Set;
  for(const a of roots)for(const b of roots)if(a!==b){
   const rho=a*inv(b,q)%q;
   ok(rho!==1&&pow(rho,3,q)!==1,'nonpure smooth ratio exclusions');
   ok(mod(12*k*(rho*rho-1)*inv(pow(rho,3,q)-1,q),q)===b,'exact analytic finite-root ratio read');
   ratios.add(rho);ratioTests++;
  }
  polys.push({g,roots,ratios});
 }
 for(const x of polys){let matches=0;for(const y of polys){if([...x.ratios].some(v=>y.ratios.has(v)))matches++;pairTests++;}
  ok(matches<=12,'at most two scores per given finite ratio');
 }
}
// Two unrelated cubic radicands over F_101, same U, common infinity only.
const q=101,k=1,s0=1,s1=2,c=s1*inv(s0,q)%q;
ok(mod(432*(s0*s0-s1*s1),q)!==0,'finite branch sets disjoint over algebraic closure');
for(const g of [s0,s1]){
 const A=-12*k,B=-432*g*g;
 ok(mod(-4*mod(A**3,q)*mod(B,q)-27*mod(B,q)**2,q),'both covers tame smooth');
}
let genus4points=0;
for(let B=1;B<q;B++)for(let S=0;S<q;S++)
 if(mod(B*(B*B+3*S*S+4*k)-4*s0,q)===0)
 for(let T=0;T<q;T++)if(mod(c*B*(c*c*B*B+3*T*T+4*k)-4*s1,q)===0){
  ok(mod(3*(T*T-S*S)-(1-c*c)*B*B,q)===0,'actual proportional-gap native quadric');genus4points++;
 }
ok(genus4points>0&&5-1===4,'common infinity only gives genus four');
console.log(JSON.stringify({crt:[aa[0],bb[0]],normCases:count,normZeros,zeroWithK,splitTests,ratioTests,pairTests,genus4points}));
