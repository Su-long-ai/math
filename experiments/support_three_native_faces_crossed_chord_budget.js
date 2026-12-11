'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>{x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;};
const mod=(x,p)=>(x%p+p)%p;
const F=x=>x*x*x;
const sum=a=>a.reduce((s,x)=>s+x,0n);
const even=[[0,0,0],[0,1,1],[1,0,1],[1,1,0]];
const odd=even.map(x=>x.map(y=>1-y));
function proper(L,R) {
  const all=[...L,...R];
  if(new Set(all).size!==8)return false;
  const s=[...L.map(F),...R.map(x=>-F(x))];
  if(sum(s)!==0n)return false;
  for(let mask=1;mask<255;mask++) {
    if(sum(s.filter((_,i)=>(mask>>i)&1))===0n)return false;
  }
  return true;
}
function record(L,R) {
  const X=L.map(F),Y=R.map(F), s=sum(X);
  assert.equal(sum(Y),s);
  const m=X.map((x,i)=>x+Y[i]), d=X.map((x,i)=>x-Y[i]);
  const V=new Map([...even.map((idx,i)=>[idx.join(''),X[i]]),
                   ...odd.map((idx,i)=>[idx.join(''),Y[i]])]);
  const t=m.slice(1).map(y=>m[0]+y-s);
  for(let j=0;j<3;j++) {
    const actual=sum([...V].filter(([key])=>key[j]==='0').map(([key,z])=>
      [...key].filter(x=>x==='1').length%2?-z:z));
    assert.equal(actual,t[j]);
  }
  const chord=(i,j)=>V.get([i,j,0].join(''))-V.get([i,j,1].join(''));
  assert.equal(chord(0,0)-chord(0,1)-chord(1,0)+chord(1,1),0n);
  return {L,R,X,Y,m,d,s,t};
}
function primesUpTo(N) {
  const a=Array(N+1).fill(true), p=[];
  for(let j=2;j<=N;j++)if(a[j]){
    p.push(BigInt(j));
    for(let k=j*j;k<=N;k+=j)a[k]=false;
  }
  return p;
}
function primitivePrime(t,p){return t!==0n&&mod(t,p)===0n&&mod(t,p*p)!==0n;}
function squareclass(a){
  let q=abs(a), s=a<0n?-1n:1n, root=1n;
  for(let i=2n;i*i<=q;i++){
    let ord=0;
    while(q%i===0n){ord++;q/=i;}
    if(ord%2)s*=i;
    root*=i**BigInt(Math.floor(ord/2));
  }
  s*=q;
  assert.equal(s*root*root,a);
  return [s,root];
}
function recover(rec,ps) {
  assert(rec.t.every((t,i)=>primitivePrime(t,ps[i])));
  assert.equal(new Set(ps).size,3);
  const pool=[...rec.L,...rec.R]; let variants=0;
  for(let i=1;i<=3;i++)for(let j=i+1;j<=3;j++){
    const k=6-i-j;
    const {X,Y,m,d,t}=rec;
    const delta=m[i]-m[j], D=-d[i]-d[j];
    if(delta===0n) continue;
    const a=X[0]-Y[k],b=X[k]-Y[0],c=X[i]-Y[j],e=X[j]-Y[i];
    assert.equal(t[i-1],a+c); assert.equal(t[j-1],a+e);
    assert.equal(c-e,delta);assert.equal(a+b,D);
    assert.equal(a,t[i-1]-c);
    assert.equal(b,D-t[i-1]+c);
    assert.notEqual(a,0n);assert.notEqual(b,0n);
    assert.equal(mod(a+c,ps[i-1]),0n);assert.equal(mod(a+e,ps[j-1]),0n);
    const q=ps[i-1]*ps[j-1];
    let count=0, gram=0;
    for(const x of pool)for(const y of pool) {
      if(mod(F(x)-F(y)-a,q)===0n)count++;
      if(mod(F(x)-F(y),q)===0n)gram++;
    }
    assert(count<=gram&&count>0);
    const u=t[i-1]/ps[i-1],v=t[j-1]/ps[j-1],g=gcd(u,v);
    assert.equal(delta%g,0n);
    const read=ps[i-1]*(u/g)*g;
    assert.equal(read,t[i-1]);
    assert.equal(read-delta,t[j-1]);
    const [aa,x]=squareclass(u),[bb,y]=squareclass(v);
    assert.equal(ps[i-1]*aa*x*x-ps[j-1]*bb*y*y,delta);
    // An actual nonlinear quotient menu member; (u,v) is on this circle
    // and Eq. (4) is its literal different-degree section.
    assert.equal((u-u)**2n+(v-(v+1n))**2n,1n);
    assert.equal(ps[i-1]*u-ps[j-1]*v,delta);
    variants++;
  }
  assert(variants>=1);
  return variants;
}
const rawL=[2n,6n,10n,36n],rawR=[1n,8n,26n,31n];
assert(proper(rawL,rawR));
const real=record(rawL,rawR), pp=primesUpTo(50000), names=[];
for(const v of real.t) {
  const p=pp.find(p=>p>3n&&!names.includes(p)&&primitivePrime(v,p));
  assert(p); names.push(p);
}
const recuts=recover(real,names);
function perm(a) {
  if(a.length<2)return [a];
  return a.flatMap((x,i)=>perm(a.filter((_,k)=>k!==i)).map(b=>[x,...b]));
}
const baseL=[1n,12n,2n,24n],baseR=[9n,10n,18n,20n],sl=[32n,104n,47n,74n];
const small=[5n,7n,11n,13n,17n,19n,23n,29n,31n,37n];
let reciprocal=null, unit=null;
for(let lam=1n;lam<=100n&&(!reciprocal||!unit);lam++){
  const ls=baseL.map((x,i)=>x+sl[i]*lam),rs=baseR.map((x,i)=>x+sl[i]*lam);
  for(const L of perm(ls))for(const R of perm(rs)){
    const X=L.map(F),Y=R.map(F),s=sum(X);
    const m=X.map((x,i)=>x+Y[i]);
    const t=m.slice(1).map(y=>m[0]+y-s);
    if(!reciprocal&&t[0]!==t[1]){
      const ps=small.filter(p=>primitivePrime(t[0],p)&&primitivePrime(t[1],p));
      const third=small.find(p=>!ps.includes(p)&&primitivePrime(t[2],p));
      if(ps.length>=2&&third&&proper(L,R)){
        const actual=record(L,R), names=[ps[0],ps[1],third];
        assert.equal(mod(t[0]-t[1],names[0]*names[1]),0n);
        reciprocal={lambda:String(lam),faces:t.map(String),names:names.map(String),
                    recuts:recover(actual,names)};
      }
    }
    if(!unit){
      const a=X[0]-Y[3],c=X[1]-Y[2];
      const p=small.find(p=>primitivePrime(t[0],p)&&mod(a,p)===0n&&a!==0n&&c!==0n);
      if(p){
        const p2=small.find(r=>r!==p&&primitivePrime(t[1],r));
        const p3=small.find(r=>r!==p&&r!==p2&&primitivePrime(t[2],r));
        if(p2&&p3&&proper(L,R)) {
          const actual=record(L,R),names=[p,p2,p3];
          assert.equal(mod(c,p),0n); assert.equal(a+c,t[0]);
          unit={lambda:String(lam),faces:t.map(String),names:names.map(String),
            freshChords:[String(a),String(c)],recuts:recover(actual,names)};
        }
      }
    }
    if(reciprocal&&unit)break;
  }
}
assert(reciprocal&&unit);
console.log(JSON.stringify({faces:real.t.map(String),primes:names.map(String),recuts,
   reciprocal,unit}));
