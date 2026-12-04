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
 const crossed=(k===0n
   ?[[14557n,46273n],[7417n,67n],[14557n,7417n],[46273n,67n]]
   :[[3187n,9377n],[2213n,163n],[3187n,2213n],[9377n,163n]]);
 function result(base,b,c){return b*b-base*b*c+(base*base+k)*c*c;}
 const crossOrders=[];
 for(let i=0;i<4;i++){
  const c=chords[i],[x,y]=c, opp=i<2?[2,3]:[0,1];
  for(let j=0;j<2;j++){
   const r=crossed[i][j],owner=opp[j],a=chords[owner][0];
   assert(prime(r)&&r!==p&&r!==q&&t%r!==0n&&h%r!==0n);
   const vx=val(Q(a,x),r);
   assert(vx%2===1&&[a,x,a-x,a+x,3n*a*a+k,3n*x*x+k].every(v=>v%r!==0n));
   assert(chords.every(d=>score(d)%r!==0n));
   for(const l of opp){
    const d=chords[l],[b,v]=d,g0=f(a)-f(y),D=score(d);
    const b1=Q(b,v)*(y*y-a*a-k)-g0*(b-v);
    const c1=-Q(b,v)*(a+2n*y);
    const b2=(b*b-a*a-k)*(f(v)-f(y))-(v-y)**2n*(f(b)-f(a));
    const c2=-(2n*b+a)*(f(v)-f(y));
    const n1=result(a,b1,c1),n2=result(a,b2,c2);
    assert(n1>0n&&n2>0n&&n1%r!==0n&&n2%r!==0n);
    assert([g0,D,Q(a,y),Q(a,b),v-y].every(z=>z%r!==0n));
    const [tn,td]=theta(c,d), order=val(tn,r)-val(td,r)+val(score(c),r);
    assert.equal(order,l===owner?vx:0);
    crossOrders.push([i,owner,l,String(r),order]);
   }
  }
 }
 // Genuine off-source cancellation at a valid owner prime: the
 // gauge-free crossed 2×2 monomial has even valuation at 409.
 // This tests why the single-common-source statement must not
 // silently become the full checkerboard product.
 let offSourceAt409=null;
 if(k===0n){
   const r=409n, own=chords[3], d=chords[1];
   assert.equal(val(Q(own[0],d[0]),r),1);
   function ord(c,d){const [an,ad]=theta(c,d);return val(an,r)-val(ad,r)+val(score(c),r);}
   const o21=ord(chords[3],chords[0]),o22=ord(chords[3],chords[1]);
   const o11=ord(chords[2],chords[0]),o12=ord(chords[2],chords[1]);
   assert(o21===0&&o22===1&&o11===0&&o12===-1);
   offSourceAt409={owner:o22,sameSourceOther:o21,otherSourceSameTarget:o12,checkerboard:o11+o22-o21-o12};
 }
 output.push({k:String(k),t:String(t),h:String(h),basePrimes:[p,q].map(String),
    fresh:fresh.map(String),orders,crossOrders,offSourceAt409});
}
console.log(JSON.stringify(output));
