// Run: node experiments/check_support_cm_short_inert_trace.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);


const fx=x=>times(x,minus(sq(x),Q(1n)));
const tr=(X,U)=>div(times(Q(2n),times(plus(X,U),minus(times(X,U),Q(1n)))),sq(minus(X,U)));
const calc=(X,a,b)=>div(X,plus(times(Q(a),X),Q(b)));
function val(n,p){if(!n)return Infinity;let t=0;while(n%p===0n){n/=p;t++;}return t;}
const mod=(a,p)=>((a%p)+p)%p;
const inv=(a,p)=>{a=mod(a,p);if(!a)throw Error('nonunit inverse');let x=1;while(x*a%p!==1)x++;return x;};
const residue=(v,p)=>mod(Number(v[0]%BigInt(p))*inv(Number(v[1]%BigInt(p)),p),p);
const primes=[19,23,31,43,47,59,67,71,79,83,103,107,127,131,139,151,163,167,179,191,199,211,223,239,251,263,271];
const N=186n,J=-2394n,s=-406n,h1=31n,h2=19n,r=43n;
const X=Q(N,s),U=Q(J,s);
let fieldPts=0,fourier=0,shortPairs=0,simul=0,used=0;
let example=null;
for(const q of primes){
 const qB=BigInt(q),C=[],chi=new Int8Array(q);
 chi.fill(-1);chi[0]=0;for(let x=1;x<q;x++)chi[x*x%q]=1;
 const f=x=>mod(x*x*x-x,q);
 // Compact normalization of the live critical fibre. In particular the two primitive
 // reciprocal pole derivatives are units before removing the branch points.
 const modes=q<=127;
 for(let x=1;x<q;x++)if(x!==1&&x!==q-1)for(let u=1;u<q;u++)if(u!==1&&u!==q-1&&u!==x){
   if(mod((x+u)*(x*u-1)-(x-u)*(x-u),q)!==0)continue;
   const A=mod(x+u,q),B=mod(x-u,q);
   if([0,2,q-2,q-4,q-1].includes(A))continue;
   const K=mod((x*u+1)*inv(B,q),q);
   const disc=mod(4-4*K*K,q);
   check(disc!==0&&chi[disc]===-1&&chi[f(x)*f(u)%q]===-1,"critical discriminant forces actual local inert product");
   const factor=mod(-64*(A+1)*(A+1),q),den=mod((A+4)*(A+4)*B*B,q);
   check(mod(disc*den-factor,q)===0,"exact rational trace discriminant factor");
   C.push({x,u,R:inv(x,q),S:inv(u,q)});fieldPts++;
 }
 check(Math.abs(C.length-q)<=2*Math.sqrt(q)+25,"complete genus-one critical fibre with bounded holes");
 if(modes){
  const cr=Array.from({length:q},(_,i)=>Math.cos(2*Math.PI*i/q)),ci=Array.from({length:q},(_,i)=>Math.sin(2*Math.PI*i/q));
  for(let a=0;a<q;a++)for(let b=0;b<q;b++)if(a||b){
    let re=0,im=0;
    for(const c of C){const k=(a*c.R+b*c.S)%q;re+=cr[k];im+=ci[k];}
    check(Math.hypot(re,im)<=8*Math.sqrt(q)+13,"bounded reciprocal complete Fourier mode");
    fourier++;
  }
 }
 if([19,31,43].includes(q)||mod(Number(s%qB),q)===0)continue;
 const x=residue(X,q),u=residue(U,q);if(!x||!u||x===u)continue;
 const R=inv(x,q),S=inv(u,q),top=Math.floor(q**.84);
 for(const c of C){
   const b0=mod((c.R-c.S)*inv(R-S,q),q),a0=mod(c.R-b0*R,q);
   if(!a0||a0>top||!b0||b0>top)continue;
   const a=BigInt(a0),b=BigInt(b0);
   check(mod(a0+b0*R,q)===c.R&&mod(a0+b0*S,q)===c.S,"short common reciprocal calibration");
   shortPairs++;
   if(b%h1===0n||b%h2===0n||b%r===0n)continue;
   const den1=plus(times(Q(a),X),Q(b)),den2=plus(times(Q(a),U),Q(b));
   if(!den1[0]||!den2[0]||den1[0]%r===0n||den2[0]%r===0n)continue;
   const x1=calc(X,a,b),u1=calc(U,a,b);
   const z=residue(x1,43),t=residue(u1,43);
   if(z===0||z===1||z===42||t!==z)continue;
   const T=tr(x1,u1);
   if(eq(T,Q(2n)))continue;
   const delta=minus(T,Q(2n));
   check(delta[0]%qB===0n&&delta[1]%qB!==0n,"new q divides nonzero exact critical numerator");
   check(val(x1[0],h1)-val(x1[1],h1)===val(X[0],h1)-val(X[1],h1),"old first T2 preserved");
   check(val(u1[0],h2)-val(u1[1],h2)===val(U[0],h2)-val(U[1],h2),"old opposite T2 preserved");
   check(val(T[1],r)===2*val(minus(x1,u1)[0],r),"same original fresh r split pole after short calibration");
   check(chi[residue(times(fx(x1),fx(u1)),q)]===-1,"same actual rational moving field inert at independent q");
   if(!example)example={q,a:a0,b:b0,T:T.map(String)};
   simul++;
 }
 used++;
}
check(fieldPts>1000&&fourier>10000&&shortPairs>200&&used>10&&simul>100,"actual arithmetic regression scope");
console.log({completeCriticalPoints:fieldPts,completedReciprocalModes:fourier,shortCalibrationPairs:shortPairs,trueSharedSplitAndInertShortPairs:simul,example});
