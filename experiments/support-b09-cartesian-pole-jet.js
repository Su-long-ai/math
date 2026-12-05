// Exact BigInt regression: arithmetic and first Laurent jet, not an asymptotic carrier.
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>{x=abs(x); y=abs(y); while(y){[x,y]=[y,x%y]}return x};
const rat=(n,d=1n)=>{if(!d)throw Error("zero denominator"); let g=gcd(n,d);if(d<0n)g=-g;return [n/g,d/g]};
const add=([a,b],[c,d])=>rat(a*d+b*c,b*d);
const sub=(a,[b,c])=>add(a,[-b,c]);
const mul=([a,b],[c,d])=>rat(a*c,b*d);
const scale=(a,b)=>mul(a,rat(b));
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const check=(t,s)=>{if(!t)throw Error(s)};
const pmod=(x,p)=>(x%p+p)%p;
const qmod=([x,y],p)=>{for(let h=0n;h<p;h++)if(pmod(y*h-x,p)===0n)return h;throw Error("nonunit")};
const val=(z,p)=>{z=abs(z);if(!z)throw Error("infinite val");let i=0;while(z%p===0n){z/=p;i++}return i};
let valuations=0, critical=0, jets=0, identities=0;
const primes=[5n,7n,11n,13n,17n,19n,23n,29n];
for(let K of [0n,7n,-3n,-12n]){
  const f=z=>z*z*z+K*z,Q=(a,b)=>a*a+a*b+b*b+K;
  const df=z=>3n*z*z+K;
  for(let x=1n;x<=17n;x++)for(let y=1n;y<=17n;y++)for(let X=1n;X<=17n;X++)for(let Y=1n;Y<=17n;Y++){
    if(new Set([x,y,X,Y]).size<4)continue;
    const j=x-y,k=X-Y,h=X-x,l=Y-y;
    const G=f(x)-f(y),I=f(X)-f(Y),T=I-G,delta=f(X)-f(x);
    const A=j*Q(X,Y)-k*Q(x,y), B=h*Q(Y,y)-l*Q(X,x);
    check(2n*B+3n*A===-3n*l*j*j+j*(6n*x*h+3n*h*h-3n*h*l+3n*l*l)-(h-l)*(3n*x*x+K+2n*h*l),"second Laurent coefficient identity");
    identities++;
    if(!A||!B||!G||!I||!delta||!T||!df(x)||!df(X))continue;
    const discr=4n*K**3n+27n*f(x)**2n;if(!discr)continue;
    const c=rat(A*delta,B*j*k),s=rat(delta,j*k);
    const K1=rat(Q(x,y),j),K2=rat(Q(X,Y),k);
    check(eq(sub(K2,K1),mul(c,rat(B,delta))),"exact curvature-gauge identity");
    const g1=2n,g2=1n,b1=-4n,d1=3n,b2=5n,d2=-2n;
    const L=add(add(scale(K1,g1),scale(K2,g2)),rat(b1*x+d1*y+b2*X+d2*Y));
    for(const p of primes){
      if(T*c[0]*c[1]*df(x)*discr%p===0n)continue;
      check(val(s[0],p)===0,"uncontrolled numerator exponent");
      const v=val(s[1],p);valuations++;
      if(!v)continue;
      check(val(k,p)===v && df(X)%p**BigInt(v)===0n,"moving derivative exponent");
      if(L[1]%p===0n)throw Error("jet must be integral here");
      const r=pmod(X,p);check(pmod(X-Y,p)===0n && pmod(df(r),p)===0n,"derivative specialization");
      check(pmod(f(y)-f(x)-T,p)===0n && pmod(delta,p)!==0n,"fixed-tail specialization");
      const P=(x-y)**2n*delta*(b1*x+d1*y+(b2+d2)*r-qmod(L,p))
        -(g1+g2)*T*delta+g2*qmod(c,p)*(r-x)*(r-y)*(x-y)**3n;
      check(pmod(P,p)===0n,"specialized jet polynomial");
      critical++;
    }
  }
  // First normalized coefficient from the exact moving rational function.
  for(let x=1n;x<=8n;x++)for(let y=1n;y<=8n;y++)for(let a=1n;a<=7n;a++)for(let b=-7n;b<=7n;b++){
    if(x===y||a===b||!a||!b)continue;
    const j=x-y,q=a*a+a*b+b*b;
    const D0=a*b*(b-a),D1=(a+b)*(a*y-b*x);
    const N0=j*q*a**3n,N1=-(a-b)*Q(x,y)*a**3n;
    const coeff=sub(rat(N1,N0),rat(D1,D0));
    const jet=add(add(mul(rat(-(a-b),q),rat(Q(x,y),j)),rat((a+b)*x,a*(b-a))),rat(-(a+b)*y,b*(b-a)));
    check(eq(coeff,jet),"literal first Laurent jet");
    // Recover the exact two top coefficients (h = U) by evaluation and finite differences.
    const den=U=>(a*U-x)*Q(b*U,y)-(b*U-y)*Q(a*U,x);
    const num=U=>(j*Q(a*U,b*U)-(a-b)*U*Q(x,y))*(f(a*U)-f(x));
    const choose=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r};
    const FD=(P,k,s)=>{let a=0n;for(let i=0;i<=k;i++)a+=(k-i)%2?-choose(k,i)*P(BigInt(s+i)):choose(k,i)*P(BigInt(s+i));return a};
    check(FD(den,3,0)===6n*D0 && FD(den,2,0)===6n*D0+2n*D1,"denominator top terms");
    check(FD(num,5,0)===120n*N0 && FD(num,4,0)===240n*N0+24n*N1,"numerator top terms");
    jets++;
  }
}
check(critical>50,"need genuine moving derivative prime fixtures");
console.log(JSON.stringify({identities,valuations,critical,jets}));
