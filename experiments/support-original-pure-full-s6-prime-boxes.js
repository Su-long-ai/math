undefined

// Independently find one genuinely integral proper secant, not just its
// compatible CRT residues, which carries the same three local certificates.
function simpleRealFixture(){
  const primes=[];
  for(let p=11;p<=151;++p)if(p%3===2&&prime(p))primes.push(p);
  const N=38, pairs=[];
  for(let a=1;a<=N;++a)for(let b=a+1;b<=N;++b)pairs.push([a,b]);
  const seen=new Map();
  const score=v=>v.reduce((s,x)=>s+x**3,0);
  function test(P,Q,c){
    if(new Set([...P,...Q].map(Math.abs)).size!==8)return null;
    const d=Q.map((x,j)=>x-P[j]), A=score(d);
    if(!A)return null;
    const B=3*P.reduce((s,x,j)=>s+x*d[j]**2,0), b0=-A-B;
    if(!b0||b0===A)return null;
    const U=P.map((x,i)=>BigInt(A)*BigInt(x)+BigInt(b0)*BigInt(d[i]));
    assert.equal(U.reduce((s,x)=>s+x**3n,0n),BigInt(c)*BigInt(A)**3n);
    const reduced=p=>{
      const ia=inv(A,p);
      return U.map(x=>mod(Number(x%BigInt(p))*ia,p));
    };
    let hard=null;
    for(const p of primes){
      if(c%p!==0||c%(p*p)===0||A%p===0)continue;
      const r=reduced(p);
      if(!r.every(Boolean))continue;
      const u=r.map(x=>F([x],p));
      if(u.some((x,i)=>u.some((y,j)=>i<j&&mod(x+y,p)===0)))continue;
      if(pow(r.reduce((w,x)=>mod(w*x,p),1),(p-1)/2,p)!==p-1)continue;
      hard={p,r};break;
    }
    if(!hard)return null;
    let five=null,two=null;
    for(const p of primes)if(c%p!==0&&A%p!==0){
      const r=reduced(p);
      if(!r.every(Boolean))continue;
      const ty=directions(r,p)?.join(',');
      if(!five&&ty==='5,1')five={p,r,type:ty};
      if(!two&&ty==='2,1,1,1,1')two={p,r,type:ty};
      if(five&&two)return {P,Q,c,t:[b0,A],R:[U.map(String),A],hard,five,two};
    }
    return null;
  }
  for(const pos of pairs)for(const neg of pairs){
    if(neg.some(x=>pos.includes(x)))continue;
    const P=[...pos,...neg.map(x=>-x)], c=score(P);
    if(!c||!primes.some(p=>c%p===0&&c%(p*p)!==0))continue;
    const rest=seen.get(c)??[];
    for(const Q of rest){const win=test(P,Q,c);if(win)return win;}
    rest.push(P);seen.set(c,rest);
  }
  throw new Error('no proper integral octet with all three local certificates');
}
console.log(JSON.stringify({integralOctet:simpleRealFixture()}));
