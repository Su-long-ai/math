
/* Exact rational checks for the curvature quotient, quartic pencil,
 * six points at infinity, and same-carry old record arithmetic. */
const assert=(x,m)=>{if(!x)throw new Error(m||"test")};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;for(;b;){let t=a%b;a=b;b=t;}return a;}
function Q(n,d=1n){if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),
 minus=(a,b)=>plus(a,Q(-b[0],b[1])),
 mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),
 inv=a=>Q(a[1],a[0]),
 eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],
 show=a=>a.map(String).join("/");
const ff=(x,k)=>x**3n+k*x;
function sym(xs){
 let T=[1n,0n,0n,0n,0n];
 for(const x of xs)for(let i=4;i>0;i--)T[i]+=x*T[i-1];
 return T;
}
function poly(xs,x){return xs.reduce((a,y)=>a*(x-y),1n);}
let tests=0;
for(let a=1;a<=10;a++)for(let b=a;b<=13;b++)for(let c=b;c<=15;c++)for(let d=c;d<=17;d++){
 const xs=[a,b,c,d].map(BigInt), [,S,T,U,V]=sym(xs), u=Q(V,U),R=inv(u),g=minus(Q(S*T-U),mul(Q(S*S),u));
 assert(g[0]!==0n&&S*R[0]>=16n*R[1],"no canceled quartic, distinct positive poles");
 const G=x=>plus(Q(x*x-S*x),mul(Q(S),u));
 for(const x of [-2n,0n,1n,5n,31n,100n]){
  const rhs=plus(mul(plus(Q(x*x+T),mul(Q(-S),u)),G(x)),mul(g,minus(Q(x),u)));
  assert(eq(Q(poly(xs,x)),rhs),"quartic quotient and residual linear factor");
  if(G(x)[0]!==0n&&G(S-x)[0]!==0n){
   const refl=minus(mul(Q(poly(xs,S-x)),inv(G(S-x))),mul(Q(poly(xs,x)),inv(G(x))));
   assert(eq(refl,mul(Q(S-2n*x),plus(Q(S),mul(g,inv(G(x)))))),"deck involution cannot preserve");
  }
  tests++;
 }
}
let directions=0;
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const V=[0n,0n,0n,0n];V[i]=1n;V[j]=-1n;
 const [,a,b,c,d]=sym(V);assert(a===0n&&c===0n&&d===0n);directions++;
}
const k=-1n,E=[25,53,41,43].map(BigInt),F=[29,35,8,37].map(BigInt),
 signed=(X,func)=>X.reduce((s,x,i)=>plus(s,mul(Q(i<2?1n:-1n),func(x))),Q(0n)),
 psi=x=>plus(Q(-k*x),Q(k*k,3n*x)),
 curvature=X=>signed(X,psi),
 cmod=(C,p)=>{const m=x=>((x%p)+p)%p;
   let b=1n;for(let j=0n;j<p-2n;j++)b=m(b*C[1]);return m(C[0]*b);};
const t=signed(E,x=>Q(ff(x,k)));assert(eq(t,signed(F,x=>Q(ff(x,k))))&&t[0]===16080n);
const R=minus(curvature(E),curvature(F));
assert(R[0]!==0n);
console.log(JSON.stringify({tests,directions,t:show(t),difference:show(R),mod67:String(cmod(R,67n)),mod73:String(cmod(R,73n))}));
