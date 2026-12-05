const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const abs=a=>a<0n?-a:a;
function F(a,b=1n){
  if(!b) throw Error("zero denominator");
  const s=b<0n?-1n:1n,d=gcd(a,b);
  return [s*a/d,s*b/d];
}
const plus=([a,b],[c,d])=>F(a*d+b*c,b*d);
const minus=([a,b],[c,d])=>F(a*d-b*c,b*d);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const mod=(a,m)=>((a%m)+m)%m;
const C=Array.from({length:19},(_,i)=>BigInt(i+2));
function check(a,n){if(!a) throw Error(n);}
function factors(x){
  x=abs(x); const out=new Set();
  for(let p=2n;p*p<=x;p++) while(x%p===0n){out.add(p);x/=p;}
  if(x>1n)out.add(x);
  return out;
}
function psi([a,b]){return C.reduce((z,c)=>plus(z,F(b,a-c*b)),F(0n));}
function inv(x,m){
  let s=0n,t=1n,a=m,b=mod(x,m);
  while(b){const h=a/b; [a,b]=[b,a-h*b];[s,t]=[t,s-h*t];}
  check(a===1n,"inverse");return mod(s,m);
}
function recover(u,v,D,K){
  const forb=factors(D);
  for(const c of C) for(const p of factors(v[0]-c*v[1])) forb.add(p);
  for(const c of C) for(const d of C) if(c>d)for(const p of factors(c-d))forb.add(p);
  let a=0n,m=1n;
  for(const c of C){
    let q=1n;
    for(const p of factors(u[0]-c*u[1]))if(!forb.has(p))q*=p;
    check(K%q===0n&&gcd(q,m)===1n,"disjoint denominator factors");
    if(q>1n){a+=m*mod((c-a)*inv(m,q),q);m*=q;}
  }
  const H=[abs(u[0]),u[1],abs(v[0]),v[1]].reduce((a,b)=>a>b?a:b);
  check(m>2n*H*H,"CRT over height");
  let found=false;
  for(let x=-H;x<=H;x++)for(let y=1n;y<=H;y++){
    if(gcd(y,m)===1n&&mod(x-a*y,m)===0n){
      check(eq(F(x,y),u),"unique rational reconstruction"); found=true;
    }
  }
  check(found,"rational reconstruction exists"); return m;
}

// Original score records ((2,3),(5,10)) and ((1,4),(17,18)).
const [x,y,a,b,X,Y,A,B]=[2n,3n,5n,10n,1n,4n,17n,18n];
const dd=(x,y)=>x**3n-y**3n;
const D=dd(x,y)-dd(X,Y),label=(j,k)=>F(k,j-k);
check(D===44n&&D===dd(a,b)-dd(A,B),"true D");
check(dd(x,y)-dd(a,b)===856n&&dd(X,Y)-dd(A,B)===856n,"true t");
const gaps=[x-y,X-Y,B-A,b-a],r=label(...gaps.slice(0,2)),s=label(...gaps.slice(2));
check(eq(r,F(-3n,2n))&&eq(s,F(-5n,4n)),"recut orientation");
const Kraw=abs(gaps.reduce((l,j)=>l*j,D));
check(Kraw===660n&&gaps.every(j=>Kraw%abs(j)===0n),"raw product");
const f=minus(psi(r),psi(s)), Z=F(f[0],f[1]*D),K=Z[1];
const m1=recover(r,s,D,K),m2=recover(s,r,D,K);
check(m1===1333n&&m2===236009n&&K%(m1*m2)===0n,"both CRT packages");
const d=gcd(D,f[0]);
check(d===2n&&K%f[1]===0n&&(K/f[1])*d===D,"nontrivial numerator cancellation");
let total=0;
for(let u=-29n;u<=29n;u++)if(u)for(let v=1n;v<=29n;v++){
  const [a,b]=F(u,v);
  for(let D=-36n;D<=36n;D++)if(D){
    const K=F(a,b*D)[1], d=abs(D)/(K/b);
    check(K%b===0n&&abs(a)%d===0n&&d===gcd(a,D),"signed divisor receiver");
    total++;
  }
}
console.log({Z:Z.map(String),m1:String(m1),m2:String(m2),signedIdentities:total});

const c=100n*19n**5n;
const L1=r[0]-c*r[1],L2=s[0]-c*s[1],A0=r[1]*s[0]-s[1]*r[0];
const Kfar=F(A0,D*L1*L2)[1];
for(const [u,L] of [[r,L1],[s,L2]]){
  const Q=gcd(Kfar,L),H=72n;
  check(Q>2n*H*H && gcd(u[1],Q)===1n && mod(u[0]-c*u[1],Q)===0n,"one far pole");
}
console.log({farNumerator:String(A0),farExactDenominator:String(Kfar)});
