// Exact finite tests of the marked primitive-row majorant, not the S01 theorem.
function run(){
  const gcd=(a,b)=>b===0?a:gcd(b,a%b);
  const divs=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
  const primes=[2,3,5,7,11,13,17,19], T=300;
  const S=Array.from({length:T},(_,i)=>i+1).filter(n=>primes.reduce((m,p)=>m%p===0?m/p:m,n)===1);
  const tau=Math.max(...Array.from({length:T},(_,i)=>divs(i+1).length)), tags=[primes,primes.flatMap((p,i)=>primes.slice(i+1).map(q=>p*q))];
  const weights=[x=>1n,x=>BigInt(x%7+1),x=>BigInt((x%5)**3)];
  let rows=0, primitive=0, nontrivial=0, cases=0;
  for(const w of weights)for(const labels of tags)for(const floor of [0,24,93]){
    const catalog=new Map();
    for(const x of S)for(const y of S){if(x<=y)continue;const h=x-y;for(const D of labels){if(h%D||gcd(x*y,D)!==1)continue;const g=gcd(x,y);if(x/g<=floor)continue;
      const key=`${D}:${h}`;
      if(!catalog.has(key))catalog.set(key,new Map());
      const groups=catalog.get(key);
      if(!groups.has(g))groups.set(g,[]);
      groups.get(g).push([x,y,w(x)*w(y)]);
    }}
    let raw=0n, expanded=0n, weighted=0n, maxRatioNum=0n,maxRatioDen=1n;
    for(const [key,groups] of catalog){
      const [D,h]=key.split(":").map(Number);
      let linear=0n, diagonal=0n, counted=0;
      for(const [g,edges] of groups){
        const k=h/g;if(k%D)throw Error("lost mark");
        const R=S.filter(u=>u<=T/g&&u>floor&&u>k&&S.includes(u-k)&&gcd(u,k)===1).length;
        if(R<edges.length)throw Error("primitive injection");
        for(const [x,y] of edges){if(gcd(x/g,y/g)!==1||x/g-y/g!==k)throw Error("wrong normalized pair");primitive++;}
        const under=edges.reduce((s,e)=>s+e[2],0n);
        const squares=edges.reduce((s,e)=>s+e[2]*e[2],0n);
        if(under**2n>BigInt(R)*squares)throw Error("row Schwarz");
        linear+=under;diagonal+=BigInt(R)*squares;counted++;
        if(BigInt(R)*maxRatioDen>maxRatioNum*BigInt(g)){maxRatioNum=BigInt(R);maxRatioDen=BigInt(g);}
      }
      if(linear**2n>BigInt(divs(h).length)*diagonal)throw Error("gcd Schwarz");
      if(counted>1)nontrivial++;
      raw+=linear**2n;expanded+=BigInt(divs(h).length)*diagonal;rows++;
    }
    for(const x of S)for(const y of S){if(x<=y)continue;const g=gcd(x,y);weighted+=(w(x)*w(y))**2n*BigInt(g);}
    if(raw>expanded||raw*maxRatioDen>BigInt(tau)**2n*maxRatioNum*weighted)throw Error("weighted envelope");
    cases++;
  }
  if(!nontrivial||!primitive||!rows)throw Error("empty coverage");
  return {cases,rows,primitive,nontrivial};
}
console.log(run());
