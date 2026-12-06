"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
let identity=0,iv=0,pol=0;
for(const p of [1n,3n,8n])for(const z of [-7n,-1n,4n])for(const s of [-3n,-1n,2n,5n]){
 if(p===z||s===1n)continue;
 const A=1n-s,B=s*p-z,C=s*z-p,D=(1n-s)*p*z;
 assert(A*D-B*C===s*(p-z)**2n&&(B-C)**2n===(s+1n)**2n*(p-z)**2n,"actual graph trace/determinant identity");
 identity++;
}
for(let d=1n;d<=45n;d++)for(let x=-8n;x<=12n;x++){
 const D=d*d,p=-D+d,z=-D-d;
 assert((p-z)**2n===-2n*(p+z),"rational tester involution curve");
 assert((x+1n)**2n*(x*x+D)-(-D*x*x+D-D*D)===(x*x+x+D)**2n,"literal involution even quartic");iv++;
}
for(let a=1n;a<=11n;a++)for(let b=2n;b<=15n;b++)for(const alpha of [-7n,0n,9n]){
 if(a===b)continue;
 const sec=a*a+a*b+b*b+alpha,Ma=3n*a*a+alpha,Mb=3n*b*b+alpha;
 assert(Ma*Mb-sec*sec===(a-b)**2n*(alpha-(a+b)**2n-2n*a*b),"polynomial cubic bitangent relation");pol++;
}
const p=97n,mod=x=>(x%p+p)%p;
function inv(a){for(let u=1n;u<p;u++)if(mod(a*u)===1n)return u;throw Error("zero inverse");}
const rr=[];for(let r=0n;r<p;r++)if(mod(r*r+4n*r+1n)===0n)rr.push(r);
assert(rr.length===2,"both infinity branches tested");
for(const r of rr){
 const invs=new Set();
 for(let a=1n;a<=14n;a++){
  const b=mod(r*a),m=mod(3n*a*a),sc=mod(a*a+a*b+b*b),cc=mod((m*inv(sc)-1n)*inv(b-a)),T=mod(1n+m+cc*(a**3n-a));
  invs.add(String(mod(T*T*inv(m))));
 }
 assert(invs.size>=8,"normal form cubic PGL multiplier not fixed along either conic branch");
}
const primes=[19n,31n,37n,43n,61n,67n,73n,97n,103n,109n];let shifted=0;
for(const p of primes)for(let s=0n;s<p;s++){
 const mod=x=>(x%p+p)%p;
 if(mod(s*s-s+1n)!==0n)continue;
 assert(mod(-3n*(s+1n)**2n-4n*s)!==0n,"sixth-root invariant excludes elliptic-lift exceptional multiplier");
 const lam=s;assert(mod(s*(1n-lam))===1n,"classical j-shift conjugacy multiplier");shifted++;
 for(let w=1n;w<p;w++){
  const P=3n,Z=8n;if(w===P||w===Z)continue;
  const A=1n-s,B=s*P-Z,C=s*Z-P,D=(1n-s)*P*Z;
  for(let q=0n;q<p;q++)if(mod(A*q*w+B*q+C*w+D)===0n){
   assert(mod((P-Z)*(q-w)-lam*(P-q)*(Z-w))===0n,"actual cross-ratio shifted Möbius equality");
  }
 }
}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const w=a%b;a=b;b=w;}return a;}
function key(a,b){
 const g=gcd(a,b)*(b<0n?-1n:1n);
 return String(a/g)+"/"+String(b/g);
}
let orbitChecks=0;
for(const r of [3n,4n,5n,6n,7n,11n]){
 const orbit=[[r,1n],[1n-r,1n],[1n,r],[1n,1n-r],[r-1n,r],[r,r-1n]];
 const sh=orbit.map(([a,b])=>[b,b-a]);
 const classes=new Set(sh.map(([a,b])=>[key(a,b),key(b,a)].sort().join(":")));
 assert(new Set(orbit.map(([a,b])=>key(a,b))).size===6&&classes.size===3,"actual six anharmonic shifts give three multiplier inverse pairs");
 assert(sh.some(([a,b])=>a!==b&&a!==-b&&a!==-3n*b&&3n*a!==-b),"every full orbit has an eligible active shift");
 orbitChecks++;
}
assert(identity>20&&iv>800&&shifted===20&&pol>300,"nonvacuous branch regressions");
console.log("Curvature j shift plane-carrier geometry checks:",JSON.stringify({identity,iv,pol,shifted,orbitChecks}));
