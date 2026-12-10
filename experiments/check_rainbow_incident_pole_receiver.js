"use strict";
const assert=require("node:assert/strict");
const f=x=>x*x*x,mod=(x,p)=>(x%p+p)%p;
const abs=x=>x<0n?-x:x;
function inv(x,m){let a=mod(x,m),b=m,u=1n,v=0n;while(b){const d=a/b;[a,b]=[b,a-d*b];[u,v]=[v,u-d*v];}assert.equal(a,1n);return mod(u,m);}
function vp(x,p){x=abs(x);if(!x)return Infinity;let k=0;while(x%p===0n){x/=p;k++;}return k;}
function rat(x,y,p){const j=vp(y,p);assert(vp(x,p)>=j);const d=p**BigInt(j);return mod((x/d)*inv(y/d,p),p);}
function center(x,p){const u=mod(x,p);return 2n*u>p?u-p:u;}
function crt(a,p,b,q){return mod(a+p*mod((b-a)*inv(p,q),q),p*q);}
function read(E,F){
  const [a,y,A,Z]=E,[b,v,B,V]=F;
  const U=f(a)-f(y),U1=f(b)-f(v),R=f(A)-f(Z),R1=f(B)-f(V);
  assert.equal(U-R,U1-R1);
  const l=a-b,e=y-v,r=A-B,s=Z-V,d1=l-r,d2=e-s;
  const G=f(a)-f(b)-f(A)+f(B), N=G*(l*e-r*s),D=d1*d2;
  return {C:U-R,t:U-U1,l,e,r,s,d1,d2,N,D,G};
}
function factors(x){
  x=abs(x);const a=[];
  for(let p=2n;p*p<=x;p++)if(x%p===0n){a.push(p);while(x%p===0n)x/=p;}
  if(x>1n)a.push(x);return a;
}
function proper(E,F) {
  function half(x){
    const h=new Map();
    for(let mask=0;mask<81;mask++){
      let q=mask,s=0n,k=0;
      for(const a of x){const d=q%3-1;q=(q-q%3)/3;s+=BigInt(d)*f(a);k+=Math.abs(d);}
      if(!h.has(s))h.set(s,[]);
      h.get(s).push(k);
    }
    return h;
  }
  if(new Set([...E,...F]).size!==8)return false;
  const ef=half(F);
  for(const [s,ks] of half(E)) for(const k of ks)for(const l of ef.get(-s)??[])if(k+l>0&&k+l<8)return false;
  return true;
}
function marks(E,F){
  if(!proper(E,F))return [];
  const o=read(E,F);
  if(!o.t||!o.D)return [];
  return factors(o.t).filter(p=>p>16n&&o.C%p&&o.D%p&&
    new Set([...E,...F].flatMap(x=>[mod(x,p),mod(-x,p)])).size===16&&
    new Set([...E,...F].flatMap(x=>[mod(f(x),p),mod(-f(x),p)])).size===16);
}
const E=[61n,52n,47n,26n],Y=[58n,15n,99n,92n],p0=53n,q=11n;
const o=read(E,Y);
assert(marks(E,Y).includes(p0));
assert(vp(o.D,q)>vp(o.N,q)&&o.d1%q===0n&&o.d2%q);
const chords=new Map();
const limit=140n;
for(let a=1n;a<=limit;a++)for(let b=1n;b<=limit;b++)if(a!==b){
  const d=f(a)-f(b);if(!chords.has(d))chords.set(d,[]);chords.get(d).push([a,b]);
}
const E2=[];
for(const [d,A1] of chords)for(const aa of A1)for(const rr of chords.get(d-o.C)??[]){
  const W=[...aa,...rr];
  if(new Set([...W,...E,...Y]).size!==12)continue;
  E2.push(W);
}
let witness;
outer:for(const X of E2){
  const v=read(X,Y);
  if(!v.D||v.d1%q||!v.d2||v.d2%q===0n||vp(v.D,q)<=vp(v.N,q))continue;
  const early=(E[0]-E[2])-(X[0]-X[2]);
  if(!early||early%q)continue;
  for(const p1 of marks(Y,X))if(p1!==p0){
    for(const Z of E2){
      if(new Set([...E,...Y,...X,...Z]).size!==16)continue;
      for(const p2 of marks(X,Z))if(p2!==p0&&p2!==p1)
        for(const p3 of marks(Z,E))if(p3!==p0&&p3!==p1&&p3!==p2){
          witness={X,Z,early,primes:[p0,p1,p2,p3]};break outer;
        }
    }
  }
}
assert(witness,"true four-row fixture and same-axis pole should exist");

// Native late receipt: one actual upper head b and literal original H'.
// Enumerate the provably degree-bounded residue candidates exact by formula.
const [a,y,A,Z]=E,[b,v,B,V]=Y,p=p0,U=f(a)-f(y),R=U-o.C;
const h=rat(o.N,o.D,p), native=new Set();
for(let v0=0n;v0<p;v0++)if(mod(f(b)-f(v0)-U,p)===0n){
  const l=mod(a-b,p),e=mod(y-v0,p);
  if(!l||!e)continue;
  let per=0;
  for(let r=0n;r<p;r++){
    if(mod(l-r,p)===0n)continue;
    const xi=mod(f(a)-f(b)-f(A)+f(A-r),p);
    if(!xi){
      native.add(mod(b-(A-r),p));per++;continue;
    }
    const den=mod(r*xi-h*(l-r),p);
    if(!den)continue;
    const s=mod(e*(l*xi-h*(l-r))*inv(den,p),p);
    if(mod(e-s,p)&&mod(f(A-r)-f(Z-s)-R,p)===0n){
      native.add(mod(b-(A-r),p));per++;
    }
  }
  assert(per<=18);
}
const target=b-B;
assert(native.has(mod(target,p)));

// The two true incident edges share the same-axis reduced pole. Its name
// and raw axis digit are early, with no need to reveal a leading digit.
const Q=q;
const M=[...E,...Y,...witness.X,...witness.Z].map(abs).reduce((x,y)=>x>y?x:y);
assert(p*Q>4n*M);
const usingShared=[...native].map(x=>center(crt(x,p,mod(a-A,Q),Q),p*Q));
assert(usingShared.includes(target));

// One separate true leading digit upgrades the same axis, using only b.
const j=vp(o.d1,q),qj=q**BigInt(j), eta=rat(qj*o.N,o.D,q);
const B0=mod(b-(a-A),q), g0=mod(f(a)-f(b)-f(A)+f(B0),q);
assert(eta&&g0&&mod(o.l,q));
const value=mod(a-A-qj*g0*o.l*inv(eta,q),qj*q);
assert.equal(value,mod(target,qj*q));
const lead=[...native].map(x=>center(crt(x,p,value,qj*q),p*qj*q));
assert(lead.includes(target));
console.log(JSON.stringify({verification:"PASS",trueC:String(o.C),
  originalRoots:[E,Y,witness.X,witness.Z].map(R=>R.map(String)),
  trueLagPrimes:witness.primes.map(String),actualCommonPole:String(q),
  earlyAxisDifference:String(witness.early),nativeCandidates:[...native].map(String),
  exactTargetAxis:String(target),noLeadingModulus:String(p*Q),
  leadingModulus:String(p*qj*q),fullEighthOrAngularUpperClaim:false}));
