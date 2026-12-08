// Exact integer certificates for six-root palette and moving-packet counts.
const assert=(x,msg)=>{if(!x)throw Error(msg||'assertion');};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){const c=a%b;a=b;b=c;}return a;};
const q=(x,y)=>x*x+x*y+y*y;
const score=(x,y)=>x*x*x-y*y*y;
function factors(N){N=abs(N);let out=[];for(let p=2n;p*p<=N;p++){if(N%p===0n){out.push(p);while(N%p===0n)N/=p;}}if(N>1n)out.push(N);return out;}
const val=(n,p)=>{let v=0;while(n%p===0n){n/=p;v++;}return v;};
function removeSupported(n,S){for(;;){const g=gcd(n,S);if(g===1n)return n;n/=g;}}
const off=[5n,-5n,10n,-10n,11n,-2n,2n,-11n];
const pairs=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)pairs.push([i,j]);
const pol=([i,j])=>[3n*(off[i]+off[j]),q(off[i],off[j])];
let bad=new Set([2n,3n]);
function add(N){for(const p of factors(N))bad.add(p);}
for(const [i,j] of pairs)add(off[i]-off[j]);
for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++){
 const [U,V]=pol(pairs[i]),[W,Z]=pol(pairs[j]),du=U-W,dv=V-Z;
 const r=du!==0n?3n*dv*dv-U*du*dv+V*du*du:dv;
 assert(r!==0n);add(r);
}
const base=1000n;
let period=1n;
for(const p of bad){
 let max=0;for(const [i,j] of pairs)max=Math.max(max,val(q(base+off[i],base+off[j]),p));
 period*=p**BigInt(max+1);
}
const plen=xs=>{let d=0n,A=xs[0],B=A;for(const x of xs){d=gcd(d,x-xs[0]);if(x<A)A=x;if(x>B)B=x;}return d?1n+(B-A)/d:1n;};
const agree=(u,v)=>{let z=0n;for(const x of u)z+=x**3n;for(const x of v)z-=x**3n;return z;};
const pairs3=[[0,4],[1,5],[2,6]];
const det=(a,b,c,d)=>a*d-b*c;
const PQ=pairs3.map(pol);
assert(3n*det(PQ[1][0]-PQ[0][0],PQ[1][1]-PQ[0][1],PQ[2][0]-PQ[0][0],PQ[2][1]-PQ[0][1])===10107n);
let isolate=0, loops=0;
const ratios=[];
for(const j of [1n,2n,7n,23n]){
 const M=base+j*period, x=off.map(a=>a+M);
 assert(new Set(x).size===8&&agree(x.slice(0,4),x.slice(4))===0n);
 const packet=([i,k])=>{
  let r=q(x[i],x[k]);for(const p of bad)while(r%p===0n)r/=p;return r;
 };
 for(const e of pairs){
  const N=packet(e);assert(N>M+11n);
  for(const h of pairs)if(e!==h){assert(gcd(N,score(x[h[0]],x[h[1]]))===1n);isolate++;}
 }
 const peer=pairs3.map(([a,b])=>{
   const seen=pairs3.filter(([c,d])=>a!==c&&b!==d).flat();
   let S=1n;for(let i=0;i<seen.length;i++)for(let k=i+1;k<seen.length;k++)S*=score(x[seen[i]],x[seen[k]]);
   return removeSupported(q(x[a],x[b]),S);
 });
 assert(peer.every(u=>u>M+11n));
 assert(gcd(peer[0],peer[1])===1n&&gcd(peer[0],peer[2])===1n&&gcd(peer[1],peer[2])===1n);
 const P=plen(peer);
 assert(P>=M/100000000n);
 ratios.push([M.toString().length,P.toString().length]);
 const gaps=pairs3.map(([a,b])=>x[a]-x[b]);
 const D=gcd(gaps[1]-gaps[0],gaps[2]-gaps[0]);
 const k3=(gaps[1]-gaps[0])/D,k1=(gaps[2]-gaps[1])/D,k2=-k3-k1;
 assert(k1*gaps[0]+k2*gaps[1]+k3*gaps[2]===0n);
 assert((gaps[0]-gaps[1])%k3===0n&&abs(k3)<plen(gaps));
 loops++;
}
const z=[1n,3n,6n,4n,13n,11n,2n,10n];
assert(new Set(z).size===8);
const d=[0,2,4,6].map(i=>z[i]-z[i+1]), u=[0,2,4,6].map(i=>z[i]+z[i+1]);
const C0=score(z[0],z[1])+score(z[2],z[3]);
assert(score(z[4],z[5])+score(z[6],z[7])===-C0&&C0!==0n);
assert(d[2]**3n+d[3]**3n===-4n*C0&&d[2]*u[2]**2n+d[3]*u[3]**2n===0n);
text({loops,isolate,ratios,zeroNormFixture:true});