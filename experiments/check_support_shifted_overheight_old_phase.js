
const assert=require("node:assert/strict");
const abs=z=>z<0n?-z:z,mod=(a,p)=>(a%p+p)%p,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
function inv(a,p){a=mod(a,p);let b=p,x=1n,y=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}assert.equal(a,1n);return mod(x,p);}
function vp(a,p){assert(a!==0n);let e=0n;while(a%p===0n){a/=p;e++;}return e;}
const f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y;
const E=[6n,12n,13n,19n],F=[1n,22n,3n,24n],p=5n;
const t=A=>f(A[0])-f(A[1])-f(A[2])+f(A[3]);
assert.equal(t(E),t(F));assert.equal(new Set([...E,...F]).size,8);
assert(t(E)!==0n && t(E)%p===0n);
const [x,y]=E,[X,Y]=F,a=X-x,b=Y-y,A=a*b,D=a*Q(y,Y)-b*Q(x,X);
const K=Q(x,X)*Q(y,Y)*((x-y)*Q(X,Y)-(X-Y)*Q(x,y))**2n,T=t(E)**3n;
const qs=[317n,331n,347n],P=qs.reduce((a,b)=>a*b,1n);
assert(P>2n*abs(D*A));
let lambda=0n;
for(let q of qs){
 assert.equal(gcd(q,A*K*T*D),1n);
 lambda +=mod(D*inv(T*A,q),q)*(P/q)*inv(P/q,q);
}
lambda=mod(lambda,P);
const D1=D-lambda*T*A;
assert(D1!==0n);
for(const q of qs){assert.equal(D1%q,0n);assert(K%q!==0n);assert.equal(mod(D*inv(A,q),q),mod(lambda*T,q));}
let e=vp(D,p);
assert.equal(vp(D1,p),e);
assert.equal(mod(D/p**e*inv(D1/p**e,p**4n),p**4n),1n);
const Fknown=(Y0,q)=>mod(Q(y,Y0) - mod(Q(x,X)*inv(a,q)+lambda*T,q)*(Y0-y),q);
let lifts=[];
for(let Y0=1n;Y0<=60n;Y0++)if(qs.every(q=>mod(Y0-y,q)!==0n&&Fknown(Y0,q)===0n))lifts.push(Y0);
assert(lifts.includes(Y));assert(lifts.length<=8);
function counts(B,H) {
 const first=B===0n?P:B;
 let sum=first>H?0n:1n+(H-first)/P;
 if(D%(T*A)===0n){
   const j=D/(T*A);if(j>=1n&&j<=H&&mod(j-B,P)===0n)sum--;
 }
 return sum;
}
assert.equal(counts(lambda,4n*P),4n);
// Two shorter banks: exhaust a complete signed integer calibration range.
const W=[1n,-1n,4n],orig=[D,D-3n*A,D+7n*A],r=31n,s=37n,rs=r*s;
let wsum=0n;
for(let j=1n;j<=rs;j++)for(let i=0;i<orig.length;i++){
 if([r,s].every(q=>mod(orig[i]-j*T*A,q)===0n))wsum+=W[i];
}
assert.equal(wsum,W.reduce((a,b)=>a+b,0n));
console.log("Exact true octet, old p="+p+", q product="+P+", global lambda="+lambda+", raw lifts="+lifts.map(String).join(",")+", signed CRT count="+wsum);

const projD=(x,y,X,Y,k)=>(X-x)*(Y*Y+Y*y+y*y+k)-(Y-y)*(X*X+X*x+x*x+k);
let exact=0,ray=0,witness=null;
for(const k of [0n,1n,-2n])for(let x=1n;x<=10n;x++)for(let y=x+1n;y<=10n;y++)
for(let X=1n;X<=15n;X++)for(let Y=1n;Y<=15n;Y++){
 const a=X-x,b=Y-y;if(!a||!b)continue;
 const D=projD(x,y,X,Y,k),d=f(X)-f(x)-f(Y)+f(y)+k*(a-b);
 if(!d)continue;
 const h=gcd(a,b),A0=a/h,B0=b/h,u0=3n*x*x+k,v0=3n*y*y+k;
 const m=abs(a*b*d*d)/gcd(D,a*b*d*d);
 assert.equal(m*u0%A0,0n);assert.equal(m*v0%B0,0n);
 const C0=A0*v0-B0*u0;
 if(C0){assert.equal(m*C0%h,0n);exact++;}
 else{assert.equal(3n*m*(y-x)%h,0n);ray++;if(h>1n)witness=[x,y,X,Y,m].map(String);}
}
assert(ray>0&&exact>1000&&witness);
let d=f(X)-f(x)-f(Y)+f(y), bigr=[1000000007n,1000000009n],PP=bigr[0]*bigr[1];
assert(d!==0n&&d%p===0n&&PP>2n*abs(D*A*d*d));
let ll=0n;for(const q of bigr) ll+=mod(D*inv(A*d*d,q),q)*(PP/q)*inv(PP/q,q);
ll=mod(ll,PP);
const D2=D-ll*A*d*d;
for(const q of bigr){assert.equal(D2%q,0n);assert.equal(mod(D*inv(A*d*d,q),q),mod(ll,q));}
assert.equal(vp(D2,p),vp(D,p));
console.log({exact,ray,witness,freshRatioBank:PP.toString(),lambda:ll.toString()});
