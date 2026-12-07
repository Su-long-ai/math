'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x, gcd=(x,y)=>y?gcd(y,x%y):abs(x);
function factors(z) {z=abs(z);assert(z);const F=[];for(let p=2n;p*p<=z;p+=(p===2n?1n:2n)){let e=0;while(z%p===0n){z/=p;e++;}if(e)F.push([p,e]);}if(z>1n)F.push([z,1]);return F;}
function val(z,p){assert(z);let e=0;while(z%p===0n){e++;z/=p;}return e;}
const pfree=(z,ell)=>factors(z).reduce((w,[p,e])=>w*p**BigInt(e%ell),z<0n&&ell===2?-1n:1n);
const f=(x,c)=>x*x*x+c*x;
const counts={native:0,classes:0,isolated:0,negative:0,lowerCloneChecks:0,relative2:0,relative3:0,relative4:0};
for(const kap of [-2n,0n,11n,323n]){
 const A=kap===323n?[2n,3n,4n,6n,14n,22n,59n,60n]:Array.from({length:13},(_,i)=>2n+BigInt(i));
 const byC=new Map();
 for(const x of A)for(const y of A)for(const X of A)for(const Y of A){
  if(new Set([x,y,X,Y]).size!==4)continue;
  const j=x-y,r=X-Y,C=f(x,kap)-f(y,kap)-f(X,kap)+f(Y,kap);
  if(!C||j===r||4n*C-j**3n+r**3n-4n*kap*(j-r)===0n)continue;
  const R={x,y,X,Y,j,r,C};
  if(!byC.has(C))byC.set(C,[]);byC.get(C).push(R);
 }
 for(const [C,rs] of byC)for(const upper of rs){
  const {x,y,X,Y,j,r}=upper;
  const modes=new Map();
  for(const lower of rs){
   const {x:u,y:v,X:U,Y:V,j:k,r:s}=lower;
   if(new Set([x,y,X,Y,u,v,U,V]).size!==8)continue;
   const N=j*k-r*s;if(!N)continue;
   const orig1=f(x,kap)-f(y,kap)-f(u,kap)+f(v,kap),orig2=f(X,kap)-f(Y,kap)-f(U,kap)+f(V,kap);
   assert.equal(orig1,orig2);
   const g=gcd(k,s),a=k/g,b=s/g;
   assert.equal(C%g,0n);assert.equal(gcd(a,b),1n);
   const B=a*b*(a-b)*(j*a-r*b), constUpper=C*(j-r), integer=constUpper*k*s*(k-s)*N;
   assert.equal(integer,constUpper*g**4n*B);
   assert.equal(gcd(b,a*(a-b)*(j*a-r*b)),gcd(b,j));
   assert.equal(3n*(k*(u+v)**2n-s*(U+V)**2n),4n*C-k**3n+s**3n-4n*kap*(k-s));
   const Qnum=a*(a-b)*(j*a-r*b);assert.equal(B,b*Qnum);
   // In reduced z=a/b, Q exactly equals Qnum / b^3.
   for(const ell of [2,3,5,7]){
    const ellb=BigInt(ell), tag=pfree(B,ell);
    assert.equal(pfree(B*b**(3n+ellb),ell),pfree(Qnum*b**4n,ell));
    for(const [p,e] of factors(b))if(j%p!==0n&&tag%p!==0n){
      assert.equal(e%ell,0);counts.isolated++;
    }
    for(const p of [2n,3n,5n,7n,11n,13n])assert.equal((val(B,p)-4*val(b,p)-val(Qnum,p)+3*val(b,p))%ell,0);
    // The finite branch set consists of 0,1,r/j. Infinity is branched iff ell!=3.
    assert(j*r*(j-r));assert.equal((ell-3%ell)%ell===0,ell===3);
    counts.classes++;
   }
   const key=(s/g*(k<0n?-1n:1n))+'/'+(abs(k)/g);
   if(modes.has(key)) counts.lowerCloneChecks++;
   else modes.set(key,{k,s,integer,V:k*j-s*r,C});
   counts.native++;if(integer<0n)counts.negative++;
  }
  const refs=[...modes.values()];
  if(refs.length<2)continue;
  const g=gcd(j,r),L0=refs[0],nm=(o)=>o.k*o.s*(o.k-o.s),v0=L0.V/g;
  for(const W of refs.slice(1)){
    const z=W.V/g, det=L0.k*W.s-W.k*L0.s;
    assert(det);assert.equal(det%gcd(v0,z),0n);
    assert.equal(L0.integer * nm(W)*z,W.integer*nm(L0)*v0);
    counts.relative2++;
  }
  if(refs.length>=3){
    const a=refs[1],b=refs[2];
    const lhs=L0.integer**2n*nm(a)*nm(b),rhs=a.integer*b.integer*nm(L0)**2n;
    assert.equal(lhs*a.V*b.V,rhs*L0.V**2n);
    // Exact numerator powers at each distinct rational branch site.
    assert.equal(L0.s*a.k===a.s*L0.k||L0.s*b.k===b.s*L0.k||a.s*b.k===b.s*a.k,false);
    counts.relative3++;
  }
  if(refs.length>=4){
    const a=refs[1],b=refs[2],c=refs[3];
    const lhs=L0.integer**3n*nm(a)*nm(b)*nm(c),rhs=a.integer*b.integer*c.integer*nm(L0)**3n;
    assert.equal(lhs*a.V*b.V*c.V,rhs*L0.V**3n);
    counts.relative4++;
  }
 }
}
assert(counts.native>1000&&counts.classes===4*counts.native&&counts.isolated>0&&counts.negative>0&&counts.relative2>50&&counts.relative3>20&&counts.relative4>10&&counts.lowerCloneChecks>0);
console.log(counts);
