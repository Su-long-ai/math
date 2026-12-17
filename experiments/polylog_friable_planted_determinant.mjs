// Exact integer replay of the planted determinant model.
// It checks finite encodings, not the asymptotic probability bounds.
import assert from 'node:assert/strict';

const T=10_000_000_000, low=3*T/4;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function inv(a,m){
  let r=m,s=a%m,x=0,y=1;
  while(s){const q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y];}
  assert.equal(r,1);
  return ((x%m)+m)%m;
}
function isPrime(p){for(let q=2;q*q<=p;q++) if(p%q===0)return false;return p>=2;}
function primeFactors(n){
  const out=[];
  for(let p=2;p*p<=n;p++) while(n%p===0){out.push(p);n/=p;}
  if(n>1)out.push(n);return out;
}
const primes=Array.from({length:113},(_,i)=>i).filter(isPrime);
function menu(ps){
  const out=[];
  for(let i=0;i<ps.length;i++) for(let j=i+1;j<ps.length;j++)
    for(let k=j+1;k<ps.length;k++){
      const d=ps[i]*ps[j]*ps[k];
      if(d>=16000&&d<=34000) out.push(d);
    }
  return [...new Set(out)].sort((a,b)=>a-b);
}
const A=menu(primes.filter((p,i)=>p<89&&i%2===0)),
      C=menu(primes.filter((p,i)=>p<89&&i%2===1));
assert(A.length>=10&&C.length>=10);
let state=0x3a51eea;
function rnd(n){state=(Math.imul(1664525,state)+1013904223)>>>0;return state%n;}
function choose(xs,n){
  const v=xs.slice();
  for(let i=0;i<n;i++){const j=i+rnd(v.length-i);[v[i],v[j]]=[v[j],v[i]];}
  return v.slice(0,n);
}
const sqf = n => {const f=primeFactors(n);return new Set(f).size===f.length;};
const rough = n => primeFactors(n).some(p=>p>112);
const R=Math.min(21,A.length,C.length);
let trials=0, planted=0, verified=0, badLabels=0, matrixHits=0;
for(const [D,P] of [[89*97,127],[97*103,131],[89*107,137]]) {
  const Q=D*P;
  for(let j=0;j<24;j++){
    const k=79+30*j; // k is coprime to the toy primorial 30
    const h=2*Q*k;
    assert(gcd(k,30)===1&&h%Q===0&&h>0&&h<T/4);
    const aa=choose(A,R),cc=choose(C,R);
    const cofsU=new Set(),cofsV=new Set(), good=new Set();
    const steps=[[],[],[]];
    for(let i=0;i<R;i++){
      const a=aa[i],c=cc[i],d=a*c;
      assert(gcd(a,c)===1&&gcd(d,Q)===1&&sqf(d));
      let base=a*((h*inv(a,c))%c);
      if(base%2===0)base+=d;
      const period=2*d;
      const jMin=Math.ceil((low-base)/period),jMax=Math.floor((T-base)/period);
      assert(jMin<=jMax);
      const x=base+period*(jMin+rnd(1+jMax-jMin)),y=x-h,u=x/a,v=y/c;
      assert(low<=x&&x<=T&&T/2<y&&y<T&&x%2===1&&y%2===1);
      assert(Number.isSafeInteger(u)&&Number.isSafeInteger(v));
      assert(a*u-c*v===h);
      steps[0].push(2*a);steps[1].push(2*c);steps[2].push(period);
      verified++;
      if(gcd(x,y)===1 && sqf(a*u) && sqf(c*v) && rough(u) && rough(v)){
        good.add([a,c,u,v].join(','));cofsU.add(u);cofsV.add(v);
      }
    }
    for(const ds of steps){
      assert.equal(new Set(ds).size,ds.length);
      for(const J of [1,3,20,75,350,4000]){
        for(const q of [...aa.slice(0,5),...cc.slice(0,5),Q,...ds.slice(0,4)]){
          const cert=new Set();
          for(const d of ds){
            const b=gcd(d,q);
            if(b*J>=d){
              const z=d/b, tag=[b,z].join(',');
              assert(q%b===0&&z<=J&&primeFactors(z).every(p=>p<=112));
              assert(!cert.has(tag));cert.add(tag);badLabels++;
            }
          }
        }
      }
    }
    const scan=new Set(),twice=new Map();
    for(const a of A) for(const c of C) {
      const uRes=(h*inv(a,c))%c;
      for(const u of cofsU) {
        if(u%c!==uRes) continue;
        const v=(a*u-h)/c;
        if(cofsV.has(v)&&gcd(u,v)===1){
          assert(a*u-c*v===h);
          scan.add([a,c,u,v].join(','));matrixHits++;
          const col=[u,v].join(',');
          twice.set(col,(twice.get(col)||0)+1);
        }
      }
    }
    for(const key of good) assert(scan.has(key));
    // Distinct primitive solutions for a fixed column are spaced by (v,u).
    if([...cofsV].every(v=>v>A.at(-1)-A[0])&&[...cofsU].every(u=>u>C.at(-1)-C[0])){
      for(const val of twice.values()) assert.equal(val,1);
    }
    planted+=good.size; trials++;
  }
}
assert(verified>0&&planted>30&&badLabels>0&&matrixHits>=planted);
console.log(JSON.stringify({trials,verified,planted,badLabels,matrixHits,A:A.length,C:C.length}));
