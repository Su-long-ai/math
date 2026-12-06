// Run: node experiments/check_support_cm_inert_and_ramified_trace.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);


const X=Q(186n,-406n),U=Q(-2394n,-406n),r=43n,h1=31n,h2=19n;
const fp=x=>times(x,minus(sq(x),Q(1n)));
const Phi=T=>[-2n,2n,3n,4n].reduce((y,z)=>times(y,minus(T,Q(z))),Q(1n));
const mod=(x,p)=>((x%p)+p)%p;
const val=(x,p)=>{if(!x)return Infinity;let i=0;while(x%p===0n){x/=p;i++;}return i;};
const integerTr=(a,b)=>{
  const N=186n,J=-2394n,s=-406n,P=N*J,A=s*(N+J),D=b*b*s*s*(N-J)**2n;
  const C=(2n*a*P+b*A)*((1n-a*a)*P-a*b*A-b*b*s*s);
  return [C-D,D];
};
const calibrate=(x,a,b)=>div(x,plus(times(Q(a),x),Q(b)));
const divrem=(x,p)=>mod(x,p);
function pow(a,e,p){let x=1n;a=mod(a,p);while(e){if(e&1n)x=x*a%p;a=a*a%p;e>>=1n;}return x;}
const residue=(x,p)=>mod(x[0]*pow(x[1],p-2n,p),p);
const qs=[23n,47n,59n,67n,71n,79n,83n,103n,107n,127n,131n];
let smooth=0,lifts=0,clear=0,first=0,ram=0;let one=null;
for(const p of qs) {
 const x=residue(X,p),u=residue(U,p);
 if(!x||!u||x===u)continue;
 const len=7n;
 for(let a=0n;a<p;a++)for(let b=1n;b<p;b++){
  const q1=mod(a*x+b,p),q2=mod(a*u+b,p);if(!q1||!q2)continue;
  const s=x*pow(q1,p-2n,p)%p,t=u*pow(q2,p-2n,p)%p;
  if([0n,1n,p-1n].includes(s)||[0n,1n,p-1n].includes(t)||s===t)continue;
  const [f,D]=integerTr(a,b);
  if(f%p!==0n||D%p===0n)continue;
  const A=mod((integerTr(a+p,b)[0]-f)/p,p),B=mod((integerTr(a,b+p)[0]-f)/p,p);
  check(A||B,"unit gradient from smooth critical fibre");
  let bad=0n;smooth++;
  for(let i=0n;i<len;i++)for(let j=0n;j<len;j++){
    const A1=a+p*i,B1=b+p*j,[f1,D1]=integerTr(A1,B1);
    const gg=mod(f/p+i*A+j*B,p)===0n;
    check(f1%p===0n&&(f1%(p*p)===0n)===gg,"exact 2nd digit affine bad congruence");
    lifts++;if(gg){bad++;continue;}
    clear++;
    if(B1%h1===0n||B1%h2===0n||B1%r===0n)continue;
    const D1u=plus(times(Q(A1),X),Q(B1)),D2u=plus(times(Q(A1),U),Q(B1));
    if(!D1u[0]||!D2u[0]||D1u[0]%r===0n||D2u[0]%r===0n)continue;
    const x1=calibrate(X,A1,B1),u1=calibrate(U,A1,B1);
    const rr=residue(x1,r);if(!rr||rr===1n||rr===r-1n||rr!==residue(u1,r))continue;
    const T=plus(Q(2n),Q(2n*f1,D1));
    const Dprod=times(fp(x1),fp(u1)),C=Phi(T);
    check(val(C[0],p)-val(C[1],p)===1,"ramification in actual priced quartic field at same measured q");
    check(pow(residue(Dprod,p),(p-1n)/2n,p)===p-1n,"inertia in actual same moving product field");
    check(val(T[1],r)>=2&&val(C[1],r)===4*val(T[1],r),"old split even-pole contact survives");
    const foo=div(C,sq(sq(T)));check(residue(foo,r)===1n,"actual quartic field splits at old r");
    check(pow(residue(Dprod,r),(r-1n)/2n,r)===1n,"actual product field splits there too");
    check(val(x1[0],h1)-val(x1[1],h1)===val(X[0],h1)-val(X[1],h1),"h1 native T2 preserved");
    check(val(u1[0],h2)-val(u1[1],h2)===val(U[0],h2)-val(U[1],h2),"h2 native T2 preserved");
    if(!one)one={q:String(p),a:String(A1),b:String(B1),T:T.map(String)};
    ram++;
  }
  check(bad<=len,"one excluded lift per transverse slice");
 }
}
check(smooth>250&&lifts>2000&&ram>2000&&clear>ram,"genuine calibrated first/second digits");
console.log({smoothTrueCriticalBases:smooth,trueSecondDigits:lifts,valuationOne:clear,trueBothOldAndNewFieldPlaces:ram,one});
