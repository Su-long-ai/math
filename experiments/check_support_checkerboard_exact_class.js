// Recover the real transverse lookup from just a rational checkerboard class.
const assert=require('node:assert/strict');
const raw=[15,54,6,39,52,34,58,23,36,64,66,73,106,156,169,225,447,465,249,327,369,276,214,313,24,33,51,19,10];
const A=raw.map(BigInt), e=[249n,34n], i=[54n,52n], c=[36n,369n], d=[327n,465n];
const pE=7517n,pF=58511n,q=14813n,s=47;
const f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y,score=([x,y])=>f(x)-f(y);
const N=([x,y],[u,v])=>(x-y)*Q(u,v)-(u-v)*Q(x,y);
const D=([x,y],[u,v])=>(u-x)*Q(v,y)-(v-y)*Q(u,x);
const t=score(e)-score(i);
assert.equal(t,score(c)-score(d));
const factors=new Map;
function add(value,sign){
 assert.notEqual(value,0n);
 if(value<0n)value=-value;
 for(let r=2n;r*r<=value;r++)while(value%r===0n){
  factors.set(r,(factors.get(r)||0)+sign);value/=r;
 }
 if(value>1n)factors.set(value,(factors.get(value)||0)+sign);
}
function phase(a,b,sgn){add(f(b[0])-f(a[0]),sgn);add(N(a,b),sgn);add(D(a,b),-sgn);}
phase(e,c,1);phase(i,d,1);phase(e,i,-1);phase(c,d,-1);
assert.equal(factors.get(pE),-1);
assert.equal(factors.get(pF),-1);
assert.equal(factors.get(q),1);
const assignedClass=[...factors].map(([r,e])=>[r,(e%s+s)%s]).filter(([r,e])=>e!==0);
const poss=[];
for(const [r] of assignedClass){
 if(r<=BigInt(raw.length)||((e[0]-e[1])%r===0n))continue;
 const choices=A.filter(y=>N(e,[c[0],y])%r===0n);
 for(const y of choices){
  const target=score([c[0],y])-t;
  for(const w of A)for(const z of A)if(score([w,z])===target)
      poss.push([r,y,w,z].map(String));
 }
}
assert(poss.some(xs=>xs.join(',')==='14813,369,327,465'));
console.log(JSON.stringify({t:String(t),order:s,trueMarks:[pE,pF,q].map(String),
 classSupport:assignedClass.map(([r,e])=>[String(r),e]),found:poss}));
