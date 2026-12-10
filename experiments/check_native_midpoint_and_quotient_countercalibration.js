"use strict";
const assert = require("node:assert/strict");

const mod = (x,m) => ((x%m)+m)%m;
const cube = x => x*x*x;
function chart(a,b) {
  const L=cube(a)-cube(b), w=6n*L*L;
  const x=w+1n, y=6n*a*L, X=w-1n, Y=6n*b*L;
  return {raw:[x,y,X,Y], U:cube(x)-cube(y), U2:cube(x)-cube(X)};
}
function inv(x,m) {
  let a=mod(x,m), b=m, u=1n,v=0n;
  while(b){const d=a/b; [a,b]=[b,a-d*b]; [u,v]=[v,u-d*v];}
  assert.equal(a,1n); return mod(u,m);
}
function crt([x,y],[q,r]) {return x+q*mod((y-x)*inv(q,r),r);}
function inc(map,x) {map.set(x,(map.get(x)??0)+1);}
function add(map,k,x) { if(!map.has(k))map.set(k,[]); map.get(k).push(x); }
function e(t,d) {
  const x=2*Math.PI*Number(mod(t,d))/Number(d);
  return [Math.cos(x),Math.sin(x)];
}

function lowerRows(p, count) {
  const cells=new Map();
  for(let a=0n;a<p;a++)for(let b=0n;b<p;b++){
    const E=chart(a,b), G=mod(E.U,p), W=mod(E.U2,p), raw=E.raw.map(x=>mod(x,p));
    if(new Set(raw).size!==4 || mod(cube(a)-cube(b),p)===0n ||
       G<3n || W===G || W===mod(2n-G,p))continue;
    const derivative=mod((chart(a+p,b).U-E.U)/p,p);
    if(!derivative)continue;
    add(cells,G,{a,b,raw,derivative});
  }
  for(const [G,rows] of [...cells].sort((a,b)=>b[1].length-a[1].length)) {
    const seen=new Set(), out=[];
    for(const r of rows) {
      if(r.raw.some(x=>seen.has(x)))continue;
      r.raw.forEach(x=>seen.add(x)); out.push(r);
      if(out.length===count)return [G,out];
    }
  }
  throw Error("no common good stock");
}

const primes=[107n,131n], m=10;
const M=primes.map(p=>p*p), crtM=M[0]*M[1];
const low=primes.map(p=>lowerRows(p,m));
let state=52179203;
function mix(){
  state^=state<<13; state^=state>>>17; state^=state<<5;
  return BigInt(state>>>0);
}
const q=primes.map((p)=>Array.from({length:m},()=>mix()%p));
const rows=[];
for(let i=0;i<m;i++){
  const lifted=primes.map((p,j)=>{
    const [G, rs]=low[j], {a,b,derivative}=rs[i];
    const cur=mod((chart(a,b).U-G)/p,p);
    return [a+p*mod((q[j][i]-cur)*inv(derivative,p),p),b];
  });
  const a=crt(lifted.map(x=>x[0]),M)+crtM*(2_000_000n+mix()%1_000_000n);
  const b=crt(lifted.map(x=>x[1]),M)+crtM*(1n+mix()%1_000_000n);
  const E=chart(a,b);
  for(const [j,p] of primes.entries()) {
    const [G]=low[j];
    assert.equal(mod(E.U,p),G);
    assert.equal(mod((E.U-G)/p,p),q[j][i]);
  }
  const [x,y,X,Y]=E.raw;
  assert.equal(cube(x)-cube(y)-cube(X)+cube(Y),2n);
  rows.push(E);
}
const A=rows.flatMap(E=>E.raw), n=A.length;
assert.equal(new Set(A).size,n);
const raw=new Map(), directed=new Map();
for(const x of A)for(const y of A) {
  inc(raw,x-y); add(directed,cube(x)-cube(y),[x,y]);
}
const rawE=[...raw.values()].reduce((s,x)=>s+x*x,0);
assert(rawE<=8*n*n);
assert.equal(raw.get(2n),m);

const cut=[];
for(const [U,heads] of directed)for(const [x,y] of heads)for(const [X,Y] of directed.get(U-2n)??[]){
  cut.push({raw:[x,y,X,Y],U});
}
assert.equal(cut.length,4*m);
assert.equal(new Set(cut.map(E=>E.U)).size,4*m);

function properSignedZero(E,F) {
  const x=[...E.raw,...F.raw].map(cube);
  function half(a){
    const mp=new Map();
    for(let mask=0;mask<81;mask++){
      let k=mask,t=0n,c=0;
      for(const v of a){const s=k%3-1; k=(k-k%3)/3; t+=BigInt(s)*v;c+=Math.abs(s);}
      add(mp,t,c);
    }
    return mp;
  }
  const hi=half(x.slice(4));
  for(const [x0, nl] of half(x.slice(0,4)))for(const l of nl)for(const h of hi.get(-x0)??[]){
    if(l+h>0&&l+h<8)return true;
  }
  return false;
}

const verdict=[];
for(const [j,p] of primes.entries()){
  const grid=new Map();
  for(const E of cut)add(grid,mod(E.U,p),E);
  const G=low[j][0], large=[G,mod(2n-G,p)];
  for(const g of large)assert.equal(grid.get(g).length,m);
  for(const [g,cell] of grid)if(!large.includes(g))assert(cell.length<=8);
  const proper=large.flatMap(g=>grid.get(g).flatMap(E=>grid.get(g).filter(F=>F!==E).map(F=>[E,F])));
  for(const [E,F] of proper){
    assert.equal(new Set([...E.raw,...F.raw]).size,8);
    assert(!properSignedZero(E,F));
    assert.notEqual(E.U,F.U);
    for(const r of primes)assert.equal(mod(E.U-F.U,r),0n);
  }
  const pairs=[...grid.values()].flatMap(cell=>cell.flatMap(E=>cell.map(F=>[E,F])));
  assert.equal(pairs.filter(([E,F])=>E.U===F.U).length,4*m);
  const delta=Number(p)**(-10), error=100*delta*pairs.length;
  assert(pairs.length-error>4*m+error);
  let max=0;
  for(let a=1n;a<p;a++){
    let s=0,z=0;
    for(const [E,F] of pairs){
      const [x,y]=e(a*(E.U-F.U)/p,p); s+=x; z+=y;
    }
    assert(Math.abs(z)<1e-8); assert(s>-1e-8); max=Math.max(max,s);
    // A separate check of the exact complete native Fourier energy identity.
    const check=[...grid.values()].reduce((sum,cell)=>{
      let u=0,v=0;
      for(const E of cell){
        const [x,y]=e(a*(E.U-cell[0].U)/p,p);u+=x;v+=y;
      }
      return sum+u*u+v*v;
    },0);
    assert(Math.abs(check-s)<1e-8);
  }
  verdict.push({p:String(p),nativeRows:4*m,principalPairs:pairs.length,
    originalSelf:4*m,eightDistinctProper:proper.length,maxNonzeroQuotient:max,
    certifiedBandWeightErrorUpper:error});
}

// Every assigned mark is genuine simultaneously. Test joint nonprincipal digits
// on the two big compatible score bins, directly using the same true integers.
const mp=new Map();
for(const E of cut)add(mp,primes.map(p=>mod(E.U,p)).join(","),E);
let crtMax=0;
for(let a=0n;a<primes[0];a++)for(let b=0n;b<primes[1];b++){
  if(!a&&!b)continue;
  let total=0;
  for(const cell of mp.values()){
    let x=0,y=0;
    for(const E of cell) {
      const t=E.U-cell[0].U, [p,r]=primes;
      assert.equal(mod(t,p*r),0n);
      const [u,v]=e(a*(t/p)*r+b*(t/r)*p,p*r);x+=u;y+=v;
    }
    total+=x*x+y*y;
  }
  crtMax=Math.max(crtMax,total);
}

// Verify on independent score/shift rows the exact complete Legendre Gram and
// verify on actual true measured chords the different, compelled square entry.
for(const p of primes){
  const sq=new Set(Array.from({length:Number(p-1n)},(_,i)=>mod(BigInt(i+1)**2n,p)));
  const chi=x=>{const a=mod(x,p);return a===0n?0:sq.has(a)?1:-1;};
  for(let d=0n;d<p;d++){
    let gram=0;
    for(let u=0n;u<p;u++)gram+=chi(u)*chi(u-d);
    assert.equal(gram,d===0n?Number(p-1n):-1);
  }
  for(const x of A)for(const y of A)if(mod(x-y,p)!==0n){
    const h=x-y,d=cube(x)-cube(y),s=x+y;
    const z=3n*h*(4n*d-cube(h));
    assert.equal(z,9n*h*h*s*s);
    assert.equal(chi(z),mod(s,p)===0n?0:1);
  }
}

console.log(JSON.stringify({n,rawE,criticalHeightClaim:false,fullC2Rows:cut.length,
  assignedPrimes:primes.map(String),verdict,crtMax,stage:"PASS"}));
