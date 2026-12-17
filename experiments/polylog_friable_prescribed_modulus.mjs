// Finite companion to prescribed-modulus localization; not an asymptotic test.
function verifyCells(){
  const gcd=(a,b)=>b?gcd(b,a%b):a, primes=[2,3,5,7,11,13], N=420;
  const split=n=>{let c=n,u=1,z=1;for(const p of primes){let e=0;while(c%p===0){c/=p;e++}u*=p**(e%2);z*=p**Math.floor(e/2)}return {c,u,z}};
  const stock=Array.from({length:N},(_,i)=>i+1).filter(n=>n>N/2&&n%2===0&&split(n).c===1);
  function counts(A,B){const r=new Map();for(const x of A)for(const y of B)r.set(x+y,(r.get(x+y)||0n)+1n);return r}
  const sq=m=>[...m.values()].reduce((s,z)=>s+z*z,0n);
  const e=sq(counts(stock,stock));
  let cases=0,cross=0,parts=0,primitive=0;
  for(const M of [2,3,7,8])for(const P of [17,19,23]){
    let bins=new Map();
    for(const n of stock){
      const j=Math.ceil((2*n-N)*M/N)-1,a=n%P,key=j+":"+a;
      if(!bins.has(key))bins.set(key,[]);bins.get(key).push(n);
      const {z,u}=split(n);const top=N*(M+j+1); // divided by 2*M
      if(gcd(z,P)!==1||z*z*u%P!==a||!(u*2*M*M*z*z>=(M-1)*top&&u*2*M*z*z<=top))throw Error("squarepart window");parts++;
    }
    let C=0n;const slots=new Map();
    for(const A of bins.values())for(const B of bins.values()){
      const r=counts(A,B),b=sq(r); if(b*b>sq(counts(A,A))*sq(counts(B,B)))throw Error("mixed Schwarz");C+=b;cross++;
      for(const k of r.keys())slots.set(k,(slots.get(k)||0)+1);
    }
    const U=Math.max(...slots.values());
    if(U>3*M*P||e>BigInt(U)*C)throw Error("compatible cell-sum budget");
    for(const xs of bins.values())for(const n of xs)for(const m of xs){if(n<=m)continue;const g=gcd(n,m);
      if(gcd(g,P)!==1||(n/g-m/g)%P)throw Error("lost prescribed rough prime");
      if(M*(n-m)>n)throw Error("lost relative width");
      primitive++;
    }
    cases++;
  }
  if(!primitive)throw Error("empty primitive coverage");
  return {cases,cross,parts,primitive};
}
console.log(verifyCells());
function verifyBank(){
 const gcd=(a,b)=>b?gcd(b,a%b):a,S=[1,2,3,5,6,7,10,11,13,14,15,21,22,26,30,33,35,39,42,55,65,66,70,77,78,91,105,110,130,143,154,165,182,195,210,231,273,286,330,385,390,429,455,462],testWeights=[x=>1n,x=>BigInt(1+x%11),x=>BigInt((x%5)**2)], primes=[17,19,23],labels=[2,3,5,6,7,11,13,15];
 let checked=0,positive=0;for(const w of testWeights)for(const D of labels){const B=S.filter(x=>gcd(x,D)===1),r=new Map();
 for(const x of B)for(const y of B)if((x-y)%D===0){const h=(x-y)/D;r.set(h,(r.get(h)||0n)+w(x)*w(y));}
 const diagonal=r.get(0)**2n;let W=0n;for(const [m,v] of r)if(m)W+=v*v;
 for(const P of [...primes,17*19]){let WP=0n;for(const [m,v] of r)if(m&&m%P===0)WP+=v*v;
 if(BigInt(P)*WP<W-BigInt(P-1)*diagonal)throw Error("failed positive-definite projection");
 if(WP)positive++;checked++;}
 }if(!positive)throw Error("no genuine external multiples");return {checked,positive};
}
console.log(verifyBank());
