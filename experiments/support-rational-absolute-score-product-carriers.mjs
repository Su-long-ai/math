// Run with: node experiments/support-rational-absolute-score-product-carriers.mjs
const ck=(b,m)=>{if(!b)throw Error(m);};
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;};
const f=x=>x**3n, t=1456n;
let tested=0, ds=new Set();
for(let r=20n;r<200n;r++){
  const x=r*r-9n*r+19n,y=r*r-11n*r+19n,z=r*r-5n*r-5n,w=r*r-7n*r+11n;
  const j=x-y,k=z-w,q=j*k,g=f(x)-f(y);
  ck(g-f(z)+f(w)===t&&j&&k&&q,'actual level and product');
  let a=r-3n,b=1n-2n*r,c0=gcd(a,b);a/=c0;b/=c0;
  const A=a+3n*b,B=2n*a+b,T=3n*a+b;
  const D=B**5n,Q=-20n*A*T*B**3n;
  const G=6n*A**5n-120n*A**4n*B+830n*A**3n*B**2n-2280n*A**2n*B**3n+2166n*A*B**4n;
  ck(gcd(a,b)===1n&&A===r*B&&D!==0n&&Q===q*D&&G===g*D,'genuine rational parametrization and exact observations');
  ck((-5n)**5n%D===0n&&Q%(A*T)===0n,'finite evaluated projective denominator and both boundary cores');
  const U=Q/(A*T),u=2n*A/j,v=10n*T/k;
  ck(2n*A%j===0n&&10n*T%k===0n&&20n*D%U===0n&&u*v===20n*D/U,'divisor factor product after separating both real axes');
  ds.add(D);
  const s0=q,b0=2n*q,c=t*g-(q+g)**2n,lambda=q;
  ck(s0*q*q+b0*g*q+c*q+lambda*g*(g-t)===0n&&b0*b0===4n*s0*lambda,'real point of a doubly resonant parabolic chart');
  const V=2n*s0*q+b0*g+c,Beta=2n*b0*c+4n*s0*lambda*t;
  ck(Beta!==0n&&V*V===Beta*g+c*c,'parabolic norm');
  ck(2n*s0*Beta*q===-b0*(V-c)*(V-c-b0*t),'two true factors of the parabolic product');
  ck((V-c)%j===0n&&(V-c-b0*t)%k===0n,'each physical gap divides its own parabolic factor');
  tested++;
}
ck(ds.size===2,'nonconstant denominator has two genuine evaluated values');
console.log(JSON.stringify({tested,denominators:[...ds].map(String)}));
