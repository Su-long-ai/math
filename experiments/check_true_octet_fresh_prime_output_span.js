// True disjoint equal cubic sums: arbitrary-step modular width and exact determinant certificate.
const f=x=>x*x*x+x,gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),mod=(a,p)=>(a%p+p)%p;
let quad=new Map,oct=[];for(let a=1;a<=22;a++)for(let b=a+1;b<=22;b++)for(let c=b+1;c<=22;c++)for(let d=c+1;d<=22;d++){
let at=[a,b,c,d],v=at.reduce((t,x)=>t+f(x),0);let lower=quad.get(v)||[];for(let u of lower)if(oct.length<180&&u.every(x=>!at.includes(x)))oct.push([...u,...at]);lower.push(at);quad.set(v,lower)}
let P=[43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109],K=11,total=0,fit=0,det=0,refdiv=0,exact=0;
for(let r of oct){let v=r.map(f),d=v.slice(1).map(x=>x-v[0]),w=(Math.max(...v)-Math.min(...v))/d.reduce(gcd,0);
for(let p of P){total++;let seen=false; for(let inv=1;inv<p;inv++){let u=v.map(x=>mod(x*inv,p)),a=[...new Set(u)].sort((x,y)=>x-y),j0=-1;
for(let j=0;j<a.length;j++)if((a[(j+1)%a.length]-a[j]+p)%p>=p-K||a.length===1){j0=a[(j+1)%a.length];break}
if(j0<0)continue;let k=u.map(x=>mod(x-j0,p));if(k.some(x=>x>K))throw Error("bad circular width");let J=k.slice(1).map(x=>x-k[0]);fit++;seen=true;
if(w<=2*K){exact++;break}if(d[0]%p===0){refdiv++;break}let tag=d.map((x,j)=>x*J[0]-d[0]*J[j]).find(z=>z!==0&&z%p===0);if(!tag)throw Error('missing exact tag');det++;break}
}}
if(!oct.length||!det||fit!==det+refdiv+exact)throw Error('empty checks');
console.log(JSON.stringify({actualEqualSumOctets:oct.length,primeOctetTests:total,arbitraryStepFits:fit,primitiveWidthExceptions:exact,referencePrimeDivisors:refdiv,nonzeroIntegerCertificates:det}));