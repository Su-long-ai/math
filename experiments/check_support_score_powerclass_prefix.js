// Exact arithmetic for a genuine p,q rectangle and fixed-affine odd linear factors.
// Run: node experiments/check_support_score_powerclass_prefix.js
const ok=(b,s)=>{if(!b)throw Error(s);};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function fac(x){
  x=abs(x);const B=new Map;
  ok(x>0n,'defined nonzero integer class');
  for(let p=2n;p*p<=x;p++)while(x%p===0n){x/=p;B.set(p,1+(B.get(p)||0));}
  if(x>1n)B.set(x,1);
  return B;
}
const posMod=(x,m)=>(x%m+m)%m;
function signature(a,b,k,l,m){
  const S=new Map;
  for(const[p,e]of fac(a))S.set(p,k*e);
  for(const[p,e]of fac(b))S.set(p,(S.get(p)||0)+l*e);
  let sign=1n;
  if(m%2===0&&(a<0n&&k%2!==0)!==(b<0n&&l%2!==0))sign=-1n;
  for(const[p,e0]of S){const e=posMod(e0,m);if(e)sign*=p**BigInt(e);}
  return sign;
}
function decompose(a,m){
   const c=signature(a,1n,1,0,m);
   let r=(m%2===1&&a<0n)?-1n:1n;
   for(const[p,e]of fac(a))r*=p**BigInt(Math.floor(e/m));
   ok(c*r**BigInt(m)===a,'power decomposition');
   return [c,r];
}
const f=x=>x**3n-x;
const C=[128n,5n,148n,174n],C1=[164n,7n,138n,191n];
const p=11783n,q=12853n;
function score([x,y,A,B]){return [f(x)-f(y),f(B)-f(A)];}
const[a,b]=score(C),[c,d]=score(C1);
const u=a-c,t=a-b;
ok(u!==0n&&t!==0n&&u===b-d&&t===c-d,'one actual scalar event');
ok(u%q===0n&&t%p===0n&&t%q!==0n&&u%p!==0n,'correct original prime attachment');
const R=[128n,5n,148n,174n,58n,203n,204n,42n,129n,130n,9n,125n,
         164n,7n,138n,191n,83n,37n,82n,30n,228n,231n,208n,237n];
const V=new Set(R.flatMap(x=>R.map(y=>f(x)-f(y))).filter(x=>x!==0n));
let rows=0;
for(const [m,k,l]of [[2,1,1],[2,1,-1],[3,1,1],[3,1,-1],[3,2,1],[5,1,1],[5,2,3],[4,1,-1]]){
 const known=signature(b,d,k,l,m);
 for(const E of V){
  const F=E-u;
  if(!V.has(F)||signature(E,F,k,l,m)!==known)continue;
  rows++;
  const g=gcd(E,F);ok(u%g===0n,'gcd attaches to real switch');
  const [A,r]=decompose(E/g,m),[B,s]=decompose(F/g,m);
  ok(gcd(A,B)===1n,'disjoint residual supports');
  const expected=signature(E/g,F/g,k,l,m);
  ok(expected===signature(A,B,k,l,m)&&expected===signature(known,g,1,-k-l,m),'remove the common gcd class');
  const rem=fac(expected),lhs=fac(A),rhs=fac(B);
  for(const [prime,e]of rem){
    const ee=lhs.has(prime)?k*(lhs.get(prime)||0):l*(rhs.get(prime)||0);
    ok(posMod(ee,m)===e&&lhs.has(prime)!==rhs.has(prime),'unique exponent per chosen support slot');
  }
  for(const prime of [...lhs.keys(),...rhs.keys()])ok(rem.has(prime),'no hidden support prime after gcd');
  ok(A*r**BigInt(m)-B*s**BigInt(m)===u/g,'exact bounded-height power-difference norm input');
 }
}
const L=[[2n,1n],[3n,2n],[5n,-7n],[7n,9n]];
let J=1n;
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)J*=L[i][0]*L[j][1]-L[j][0]*L[i][1];
ok(J!==0n,'distinct odd roots in the supplied profile');
for(let T=5n;T<75n;T++){
 const values=L.map(([a,b])=>a*T+b);
 const prod=values.reduce((a,b)=>a*b,1n);
 const Dl=signature(prod,1n,1,0,2);
 for(const v of values)ok((J*Dl)%signature(v,1n,1,0,2)===0n,'odd factor support from J and whole class');
 const [A,r]=decompose(values[0],2),[B,s]=decompose(values[1],2);
 ok(L[1][0]*A*r*r-L[0][0]*B*s*s===L[1][0]*L[0][1]-L[0][0]*L[1][1],
  'nonzero norm after eliminating the literal coordinate');
}
console.log('original p,q,t,u',String(p),String(q),String(t),String(u),
 'matched true score-power candidates',rows,'signed odd factor norm tests',70);
