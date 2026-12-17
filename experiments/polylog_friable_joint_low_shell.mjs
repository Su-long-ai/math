// Finite algebra/geometry checks for the double-mark low-shell receiver.
// The analytic exponent bound itself is not a finite assertion.
import assert from 'node:assert/strict';

function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function divisors(n){const out=[];for(let i=1;i<=n;i++)if(n%i===0)out.push(i);return out;}
function mobius(n){
  let m=1;
  for(let p=2;p*p<=n;p++) if(n%p===0){
    n/=p;m=-m;if(n%p===0)return 0;
  }
  return n>1?-m:m;
}
function add(map,k,v){map.set(k,(map.get(k)||0)+v);}
const trials=[[3,5,11],[6,5,13],[7,10,17],[9,14,19],[10,21,23]];
const primes=[2,3,5,7,11,13,17,19,23];
function squarefreeSmooth(n,y){
  for(const p of primes){if(p>y)break;if(n%p===0){n/=p;if(n%p===0)return false;}}
  return n===1;
}
function diffs(S){
  const out=new Map();
  for(const x of S)for(const y of S)add(out,x-y,1);
  return out;
}
function approx(num, den, height, R) {
  const out=[];
  for(let m=1;m<=R;m++){
    const a=Math.round(num*m/den);
    if(m*den+height*Math.abs(num*m-a*den)<=R*den)out.push([a,m]);
  }
  return out;
}
let centerChecks=0, numeratorChecks=0, gcdChecks=0, books=0, shifts=0, ramanujanChecks=0;
for(const [C,D,y] of trials){
  assert.equal(gcd(C,D),1);
  const den=6007, T=3000*C*D, U=T/C, V=T/D, R=9;
  assert(2*C*D*R*R<T);
  for(let i=0;i<den;i++){
    const As=approx(C*i,den,U,R), Bs=approx(D*i,den,V,R);
    for(const [a,m] of As)for(const [b,n] of Bs){
      assert.equal(a*D*n,b*C*m);centerChecks++;
      const g=gcd(a,C*m), d=C*m/g, m1=gcd(d,C),m2=gcd(d,D);
      // Use reduced denominators on each shore, regardless of m,n histories.
      assert(d%(m1*m2)===0);
      const k=d/(m1*m2);
      assert(m1*k<=R&&m2*k<=R);
      assert(Math.abs(i/den-(a/g)/d)<=R*Math.min(m1,m2)/(T*d)+1e-12);
    }
  }
  const X=Array.from({length:120},(_,i)=>i+1).filter(n=>squarefreeSmooth(n,y)&&gcd(n,D)===1);
  const Y=Array.from({length:135},(_,i)=>i+1).filter(n=>squarefreeSmooth(n,y)&&gcd(n,C)===1);
  const rX=diffs(X),rY=diffs(Y);
  const prod=new Map();
  for(const x of X) for(const y0 of Y) add(prod,C*x+D*y0,1);
  const throughRoots=new Map();
  for(const [a,n] of prod) for(const [b,m] of prod) add(throughRoots,a-b,n*m);
  const throughDiffs=new Map();
  for(const [h,r] of rX)for(const [j,s] of rY){
    const n=C*h+D*j;
    add(throughDiffs,n,r*s);books+=r*s;
    for(const m1 of divisors(C))for(const m2 of divisors(D)){
      assert.equal(gcd(m1*m2,n),gcd(m1,j)*gcd(m2,h));
      gcdChecks++;
    }
  }
  assert.equal(throughRoots.size,throughDiffs.size);
  for(const [k,v] of throughRoots){
    assert.equal(v,throughDiffs.get(k));numeratorChecks++;
  }
  let unproj=0;
  const J=new Map();
  for(const [h,r] of rX)if(h%D===0){
    const j=h/D, w=r*(rY.get(-C*j)||0);
    if(w>0)J.set(j,w);
    unproj+=w;
  }
  assert.equal(unproj,throughRoots.get(0));
  assert.equal(J.get(0),X.length*Y.length);
  for(const p of [5,7,11,29,31,899]){
    if(gcd(p,D)>1 || gcd(p,C)>1)continue;
    const projected=[...J].reduce((s,[j,v])=>j%p===0?s+v:s,0);
    // The exact sum of the p shifts over all frequencies is p times the zero
    // residue count; the a=0 phase contributes the unprojected integer mass.
    const phaseBuckets=new Map();
    for(const [j,v] of J)add(phaseBuckets,((D*j)%p+p)%p,v);
    assert.equal(projected,phaseBuckets.get(0));
    let real=0,imag=0;
    for(let a=1;a<p;a++) for(const [j,v] of phaseBuckets){
      const z=2*Math.PI*a*j/p;
      real+=Math.cos(z)*v;imag+=Math.sin(z)*v;
    }
    assert(Math.abs(real-(p*projected-unproj))<1e-5);
    assert(Math.abs(imag)<1e-5);shifts++;
  }
  for(const m1 of divisors(C))for(const m2 of divisors(D))for(let k=1;k<=7;k++){
    const d=m1*m2*k;
    for(const n of [1,2,7,17,C,D,C*D,C+D,3*C-2*D]){
      const exact=divisors(gcd(d,n)).reduce((s,e)=>s+e*mobius(d/e),0);
      let re=0,im=0;
      for(let b=0;b<d;b++) if(gcd(b,d)===1){
        const z=2*Math.PI*b*n/d;re+=Math.cos(z);im+=Math.sin(z);
      }
      assert(Math.abs(re-exact)<1e-7&&Math.abs(im)<1e-7);
      assert(Math.abs(exact)<=divisors(d).length*gcd(m1*m2,n)*gcd(k,n));
      ramanujanChecks++;
    }
  }
}
assert(centerChecks>0&&numeratorChecks>0&&gcdChecks>0&&shifts>0);
console.log(JSON.stringify({centerChecks,numeratorChecks,gcdChecks,books,shifts,ramanujanChecks}));
