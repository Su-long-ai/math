// Exact fixed-positive-cubic obstruction for the whole 16-cross squareclass.
// Run: node experiments/check_support_full_cross_squareclass_obstruction.js
const assert=(x,m)=>{if(!x)throw Error(m);};
const f=x=>x*x*x+2n*x;
const sum=A=>A.reduce((a,b)=>a+b,0n);
const prod=A=>A.reduce((a,b)=>a*b,1n);
const diff=(X,Y,fun)=>sum(X.map(fun))-sum(Y.map(fun));
const cross=(X,Y)=>prod(X.flatMap(x=>Y.map(y=>x-y)));
function sfFactors(factors){
  const parity=new Map;
  const toggle=p=>parity.set(p,!parity.get(p));
  for(let n of factors){
    for(let d=2n;d*d<=n;d++)while(n%d===0n){n/=d;toggle(d);}
    if(n>1n)toggle(n);
  }
  return prod([...parity].filter(([,odd])=>odd).map(([p])=>p));
}
const sqrtSmall=n=>BigInt(Math.floor(Math.sqrt(Number(n))));
let s=1n,v=4n;
for(let row=0;row<4;row++){
  [s,v]=[47n*s+12n*v,184n*s+47n*v];
  assert(3n*v*v-46n*s*s===2n,'positive Pell invariant');
  assert(39n*s<10n*v && v<4n*s,'disjoint literal score centers');
  const A=[7n*s,3n*s], B=[4n*s+v,4n*s-v];
  const known=cross(A,B), seen=new Set([...A,...B].map(String));
  const h=6n*s, t=126n*s*s*s+12n*s;
  assert(known>0n && seen.size===4 && diff(A,B,f)===-t,'fixed true block');
  assert(4n*diff(A,B,f)-(2n*s)**3n-8n*(2n*s)===-512n*s*s*s-64n*s,'known terminal nonzero');
  const N=sqrtSmall(s)<s/16n?sqrtSmall(s):s/16n;
  const classes=new Set();
  for(let m=0n;m<N;m++){
    const T=(s+7n)/8n+m;
    assert(10n*T>=s && 5n*T<s,'true root band');
    const X=[4n*s+T,4n*s-T], Y=[s+2n*T,s-2n*T];
    for(const u of [...X,...Y]){assert(u>0n&&u<8n*s&&!seen.has(String(u)),'literal disjoint positive root');seen.add(String(u));}
    assert(diff(X,Y,x=>x)===h && diff(X,Y,f)===t,'unknown fixed exact t,h');
    assert(diff([...A,...X],[...B,...Y],x=>x)===8n*s,'fixed total ordinary defect');
    assert(diff([...A,...X],[...B,...Y],f)===0n,'exact scalar collision');
    assert(4n*t-h**3n-8n*h===288n*s*s*s,'unknown terminal nonzero');
    const P=9n*s*s-T*T, Q=s*s-T*T;
    assert(cross(X,Y)===9n*P*Q,'unknown peer resultant');
    assert(cross(A,Y)===16n*P*Q&&cross(X,B)===(T*T-v*v)**2n,'both cross factors');
    assert(cross([...A,...X],[...B,...Y])===known*(12n*P*Q*(T*T-v*v))**2n,'constant full sf through exact identity');
    assert((T*T-5n*s*s)**2n-P*Q===16n*s**4n,'same norm for varying unknown sf');
    const gp=x=>f(x)-f(x-h)-t;
    const gm=y=>f(y+h)-f(y)-t;
    for(let i=0;i<2;i++) assert(gp(X[i])===-3n*sum(Y)*prod(Y.map(y=>X[1-i]-y)),'complement positive unary identity');
    for(let i=0;i<2;i++) assert(gm(Y[i])===3n*sum(X)*prod(X.map(x=>x-Y[1-i])),'complement negative unary identity');
    if(row<2)classes.add(String(sfFactors([3n*s-T,3n*s+T,s-T,s+T])));
  }
  if(row<2)assert(classes.size>1,'varied small witness families');
  console.log('s',String(s),'unknown quartets',String(N),'positive raw set',seen.size);
}
