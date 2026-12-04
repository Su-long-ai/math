// Exact BigInt check for actual two-axis quartets and fresh native port poles.
const assert=require('node:assert/strict');
const fixtures=[
  {k:0n, X:[227n,329n,125n,77n], Y:[138n,307n,203n,210n],
   p:201673n,q:478433n,fresh:[31n,547n,37n,373n]},
  {k:-1n,X:[125n,313n,24n,81n],Y:[192n,384n,255n,336n],
   p:11987n,q:173617n,fresh:[25453n,227n,83n,659n]}
];
const prime=r=>{if(r<2n)return false; for(let s=2n;s*s<=r;s++)if(r%s===0n)return false;return true;};
const signedPrivate=(xs,f,p)=>new Set(xs.flatMap(x=>[f(x),-f(x)].map(y=>(y%p+p)%p))).size===2*xs.length;
const val=(x,p)=>{assert.notEqual(x,0n);let v=0;while(x%p===0n){x/=p;v++;}return v;};
const output=[];
for(const {k,X,Y,p,q,fresh} of fixtures){
 const f=x=>x*x*x+k*x, Q=(x,y)=>x*x+x*y+y*y+k;
 const coords=X.concat(Y), chords=[[X[0],X[1]],[X[2],X[3]],[Y[0],Y[1]],[Y[2],Y[3]]];
 assert.equal(new Set(coords).size,8);
 const score=([a,b])=>f(a)-f(b);
 const [G,I,H,J]=chords.map(score), t=G-I,h=G-H,K=G+J;
 assert.equal(t,H-J);assert.equal(h,I-J);assert.equal(K,I+H);
 assert(t!==0n&&h!==0n&&K!==0n);
 assert(prime(p)&&prime(q)&&t%p===0n&&h%p!==0n&&h%q===0n&&t%q!==0n);
 for(const s of [p,q])assert(signedPrivate(coords,x=>x,s)&&signedPrivate(coords,f,s));
 assert.equal(new Set(fresh).size,4);
 function theta(c,d){
  const [x,y]=c,[a,v]=d, G=score(c),j=x-y,q=a-v,U=f(a)-f(x);
  const h=j-q;
  assert(h!==0n);
  const den=j*G*((a-x)*Q(v,y)-(v-y)*Q(a,x));
  const num=U*(j*j*Q(a,v)-G*q);
  assert(den!==0n&&num!==0n);
  return [num,den];
 }
 const orders=[];
 for(let i=0;i<4;i++){
  const r=fresh[i],c=chords[i],[x,y]=c,dc=score(c);
  assert(prime(r)&&r!==p&&r!==q);
  assert(val(Q(x,y),r)%2===1&&val(dc,r)===val(Q(x,y),r));
  assert(t%r!==0n&&h%r!==0n&&K%r!==0n);
  assert([x,y,x-y,x+y,3n*x*x+k,3n*y*y+k].every(v=>v%r!==0n));
  if(k===0n)assert.equal(r%3n,1n);
  assert(chords.every((d,j)=>j===i||score(d)%r!==0n));
  for(let j=0;j<4;j++) if((i>=2)!==(j>=2)){
   const d=chords[j],[a,v]=d,D=score(d),U=f(a)-f(x);
   const a0=(a-x)**2n*(f(v)-f(x))-U*(v*v-x*x-k),a1=U*(2n*v+x);
   const Res=a0*a0-x*a0*a1+(x*x+k)*a1*a1;
   assert(Res>0n&&Res%r!==0n);
   assert([U,a-x,Q(x,v),Q(x,x-a+v)].every(z=>z%r!==0n));
   const [aN,aD]=theta(c,d),[bN,bD]=theta(d,c);
   assert.equal(bN*aD*D,-dc*aN*bD);
   const first=val(aN,r)-val(aD,r), reverse=val(bN,r)-val(bD,r);
   assert.equal(first,-val(dc,r));
   assert.equal(reverse,0);
   orders.push([i,j,first,reverse]);
  }
 }
 output.push({k:String(k),t:String(t),h:String(h),basePrimes:[p,q].map(String),
    fresh:fresh.map(String),orders});
}
console.log(JSON.stringify(output));
