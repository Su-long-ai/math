// Exact checks for pure virtual contact, the two numerator expressions,
// and the rooted horizontal moment exception.
const fail=(x,m)=>{if(!x)throw Error(m);};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function normal(n,d){const g=gcd(n,d);const s=d<0n?-1n:1n;return [s*n/g,s*d/g];}
function det(A){
 if(A.length===0)return 1n;
 return A[0].reduce((s,z,i)=>s+(i%2?-z:z)*det(A.slice(1).map(R=>R.filter((_,j)=>j!==i))),0n);
}
function resultant(F,G){
 let n=F.length-1,m=G.length-1,R=[];
 for(let i=0;i<m;i++)R.push(Array.from({length:n+m},(_,j)=>F[j-i]||0n));
 for(let i=0;i<n;i++)R.push(Array.from({length:n+m},(_,j)=>G[j-i]||0n));
 return det(R);
}
// BigInt sparse polynomials in x,w,d. Truncate total order >=3 in (x,w).
const term=(k,c)=>new Map([[k,c]]);
const one=term('0,0,0',1n),x=term('1,0,0',1n),w=term('0,1,0',1n),d=term('0,0,1',1n);
function pAdd(P,Q){
 let R=new Map(P);for(const [k,c]of Q){let z=(R.get(k)||0n)+c;if(z)R.set(k,z);else R.delete(k);}return R;
}
function pScale(P,a){return new Map([...P].filter(()=>a!==0n).map(([k,c])=>[k,a*c]));}
function pMul(P,Q){
 let R=new Map;
 for(const [i,c]of P)for(const [j,b]of Q){
   const u=i.split(',').map(Number),v=j.split(',').map(Number),e=u.map((z,k)=>z+v[k]);
   if(e[0]+e[1]<=2)R=pAdd(R,term(e.join(','),c*b));
 }
 return R;
}
const p2=P=>pMul(P,P);
const CC=pAdd(pScale(one,-1n),pScale(w,2n)),DD=pAdd(one,pScale(pMul(d,w),3n)),Z=pAdd(one,x);
const Qa=pAdd(pScale(p2(CC),81n),pScale(DD,-108n));
const Qb=pAdd(pScale(pMul(p2(CC),CC),108n),pScale(pMul(DD,CC),-162n));
const Q=pAdd(pAdd(pMul(Qa,p2(Z)),pMul(Qb,Z)),pScale(p2(DD),-27n));
const want=pScale(p2(pAdd(x,pScale(pMul(pAdd(d,pScale(one,2n)),w),3n))),-27n);
fail(pAdd(Q,pScale(want,-1n)).size===0,'symbolic leading square, all lower terms zero');
const contact=pScale(pAdd(x,pScale(pMul(pAdd(d,pScale(one,2n)),w),3n)),-54n);
const residue=pAdd(pAdd(pScale(pMul(Qa,Z),2n),Qb),pScale(contact,-1n));
fail([...residue.keys()].every(k=>k.split(',').slice(0,2).map(Number).reduce((a,b)=>a+b,0)>=2),
  'exact linear part of critical-pair discriminant derivative');
function moments(X,Y,A,B){
 const H=A-B-Y+X,C=(A-X)**2n-(B-X)**2n-(Y-X)**2n,D=(A-X)**3n-(B-X)**3n-(Y-X)**3n;
 const a=X**3n-Y**3n,t=a+A**3n-B**3n;
 fail(3n*X*X*H+3n*X*C+D===t,'exact t split');
 return {H,C,D,a,t};
}
function force(N){
 let a=abs(N),L=1n,S=1n;
 for(let p=2n;p*p<=a;p++){
  let v=0n;while(a%p===0n){a/=p;v++;}
  if(p!==3n){L*=p**((v+1n)/2n);if(v%2n)S*=p;}
 }
 if(a>1n&&a!==3n){L*=a;S*=a;}
 return [L,S];
}
for(const [X,Y,A,B,zeta,p]of [[1n,2n,3n,8n,10n,5n],[1n,2n,5n,16n,66n,11n]]){
 const {H,C,D,a,t}=moments(X,Y,A,B),la=A-B,be=A-Y,W=B+Y-2n*X;
 fail(C===-H*H+2n*la*be&&D===H**3n+3n*W*la*be&&W+2n*H===la+be,'true virtual moment identities');
 fail(C*C-D*H===zeta*zeta&&zeta*zeta===la*be*((A-X)*(B+Y-2n*X)-(B-Y)**2n),
  'rational critical discriminant factorization');
 for(const q of [-1n,1n]){
  const U=-C+q*zeta,V0=-C-q*zeta,W0=C+2n*q*zeta;
  const [N,V]=normal(-D*D,U*U*W0);
  fail(U*V0===D*H&&N*H*H*W0===-V*V0*V0,'two exact normalized numerator formulas');
  const aa=81n*C*C*H*H-108n*D*H**3n,bb=108n*C**3n-162n*D*C*H;
  fail(aa*N*N+bb*N*V-27n*D*D*V*V===0n,'genuine branch relation');
  const [L,S]=force(N);
  fail(D%L===0n&&V0%L===0n&&(D/L)%S===0n,'actual numerator support and height barrier');
  const [r,s]=normal(t*(N-V),V*(a-t));
  fail(la%p===0n&&(2n*3n*t*H*(B-Y)*s)%p!==0n,'good divisor of the true companion gap');
  fail((r*H**3n*B*B-s*t*be*be)%p===0n,'first virtual contact at the prime');
  const gB=b=>[-9n,9n*b,-27n*b*b,27n*b**3n-8n*t];
  const fB=b=>[s,0n,-3n*(r-s)*b*b];
  fail((s*Y*Y-3n*(r-s)*B*B)%p===0n&&((3n*B-Y)**3n-8n*Y**3n-8n*t)%p===0n,
   'true two negative-coordinate constraints');
  fail(resultant(fB(B),gB(B))%p===0n&&resultant(fB(0n),gB(0n))===s**3n*(8n*t)**2n,
   'nonzero specializing resultant, including no vertical leading drop');
 }
}
for(const [X,Y,A,B]of [[1n,4n,7n,6n],[1n,5n,11n,10n]]){
 const {H,C,D,t}=moments(X,Y,A,B),S=B+Y,h=A-S;
 fail(D===t&&X*H+C===0n&&A*A-B*B-Y*Y===X*h,'actual horizontal D=t sector');
 fail(2n*(t-X**3n)===3n*S*h*(X+h)+2n*h**3n,'exact rooted exceptional formula');
}
console.log('Verified symbolic order-two square, 4 exact pure branch values, 2 terminal D=t examples.');

function val(a,p){let e=0;while(a&&a%p===0n){a/=p;e++;}return e;}
function oneSlope(X,Y,A,B,zeta,sign){
 const z=moments(X,Y,A,B),{C,D,a,t}=z;
 const [N,V]=normal(-D*D,(-C+sign*zeta)**2n*(C+2n*sign*zeta));
 const [r,s]=normal(t*(N-V),V*(a-t));
 return {...z,r,s};
}
{
 // v_5(lambda)=v_5(B-Y)=2: all three other true roots are multiples of 25.
 const X=1n,Y=25n,A=125n,B=50n,p=5n,g=25n;
 const {H,C,D,t,r,s}=oneSlope(X,Y,A,B,7950n,-1n);
 fail(C*C-D*H===7950n**2n&&val(A-B,p)===2&&val(B-Y,p)===2,
   'literal shared prime power');
 fail((2n*3n*t*H*r*s)%p!==0n && A%g===0n && B%g===0n && Y%g===0n
   && (t-X**3n)%g**3n===0n,'good shared prime power, exact cubic support');
}
{
 // Here the two characteristic conditions hold modulo 25, not just 5.
 const X=50n,Y=3n,A=26n,B=1n,p=5n,L=25n;
 const {H,C,D,t,r,s}=oneSlope(X,Y,A,B,1150n,-1n);
 const delta=(A-X)*(B+Y-2n*X)-(B-Y)**2n;
 fail(C*C-D*H===1150n**2n && val(A-B,p)===2 && val(delta,p)===2,
  'actual good derivative overlap power');
 fail((2n*3n*t*H*r*s*(r-s)*(B-Y))%p!==0n,'all L_* prime-power units');
 fail((s*Y*Y-3n*(r-s)*B*B)%L===0n&&((3n*B-Y)**3n-8n*Y**3n-8n*t)%L===0n,
  'two exact negative-coordinate constraints modulo the full 25');
}
console.log('Verified true g=25 shared case and a separate good L_*=25 branch.');

function sf(a){let c=a<0n?-1n:1n;a=abs(a);for(let p=2n;p*p<=a;p++){let e=0;while(a%p===0n){a/=p;e++;}if(e%2)c*=p;}return c*a;}
{
 const X=31n,Y=2n,A=26n,B=1n,p=5n;
 const {H,C,D,t,r,s}=oneSlope(X,Y,A,B,420n,-1n);
 const d=(A-X)*(B+Y-2n*X)-(B-Y)**2n;
 fail(C*C-D*H===420n**2n&&d===294n&&(2n*3n*t*H*r*s*(B-Y)*d)%p!==0n,
  'good native prime with trivial g and L_delta');
 fail(A-B===p*p&&sf(A-B)===1n,
  'short squareclass with a genuine nontrivial residual square factor');
}
function mul(a,b){const m=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)m[i+j]+=a[i]*b[j];return m;}
function sum(...a){return Array.from({length:Math.max(...a.map(x=>x.length))},(_,i)=>a.reduce((r,x)=>r+(x[i]||0n),0n));}
const scl=(a,c)=>a.map(x=>x*c);
function ev(a,x){return a.reduce((v,z)=>v*x+z,0n);}
{
 // Interpolate a quadratic carrier at (t,t) with unit slope one and at the
 // true rational branch. The marked beta-good overlap is off lambda.
 const X=50n,Y=1n,A=26n,B=3n,p=5n,L=25n;
 const {H,C,D,a,t}=moments(X,Y,A,B);
 const zeta=1150n,delta=(A-X)*(B+Y-2n*X)-(B-Y)**2n,da=a-t;
 const [N,V]=normal(-D*D,(-C-zeta)**2n*(C-2n*zeta));
 const [m,n]=normal(t*(N-V)-V*da,V*da*da);
 fail((6n*t*H*n*V*da*(A-B))%p!==0n && val(A-Y,p)===2&&val(delta,p)===2,
  'actual beta-good full-power overlap and carrier integrality');
 fail(n*t*(N-V)===V*(n*da+m*da*da) && C*C-D*H===zeta*zeta,
  'actual branch on fitted simple quadratic carrier with unit slope');
 function pair(y){
  const G=[-9n,9n*y,-27n*y*y,27n*y**3n-8n*t];
  const P=[-1n,9n*y,-27n*y*y,19n*y**3n-8n*t];
  const J=sum([0n,0n,0n,...scl(P,-8n*n)],scl(mul(P,P),-m));
  return [G,J];
 }
 const [G,J]=pair(Y);
 fail(ev(G,B)%L===0n&&ev(J,B)%L===0n && resultant(G,J)%L===0n &&
      resultant(...pair(A))%L===0n && resultant(...pair(0n))!==0n,
  'paired beta resultant attaches to both true endpoints to full depth');
}
for(const [X,Y,A,B] of [[31n,2n,26n,1n],[50n,1n,26n,3n],[1n,25n,125n,50n],[7n,9n,16n,2n]]){
 const {H,C,D}=moments(X,Y,A,B),l=A-B,b=A-Y;
 const qa=81n*C*C*H*H-108n*D*H**3n,qb=108n*C**3n-162n*D*C*H;
 const horiz=9n*(l+b)**2n-32n*l*b;
 fail(horiz>0n && qa+qb-27n*D*D===-27n*(l*b)**2n*horiz,
  'exact horizontal exclusion independent of a tangent first jet');
}
console.log('Verified residual gap square, true beta=25 resultant on fitted unit-slope carrier, and exact horizontal obstruction.');
