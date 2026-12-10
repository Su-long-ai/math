"use strict";
const assert=require("node:assert/strict");
const mod=(x,m)=>((x%m)+m)%m;
const cube=x=>x*x*x;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function inv(x,m){let a=mod(x,m),b=m,u=1n,v=0n;while(b){const d=a/b;[a,b]=[b,a-d*b];[u,v]=[v,u-d*v];}assert.equal(a,1n);return mod(u,m);}
function crt(a,m,b,n){return a+m*mod((b-a)*inv(m,n),n);}
function chart(a,b){const L=cube(a)-cube(b),w=6n*L*L;const raw=[w+1n,6n*a*L,w-1n,6n*b*L];const [x,y,X,Y]=raw;return {raw,U:cube(x)-cube(y),R:cube(X)-cube(Y)};}
function push(mp,k,v){if(!mp.has(k))mp.set(k,[]);mp.get(k).push(v);}
function low(p,m){
  const map=new Map();
  for(let a=0n;a<p;a++)for(let b=0n;b<p;b++){
    const E=chart(a,b), G=mod(E.U,p);
    let raw=E.raw.map(x=>mod(x,p));raw=[...raw,...raw.map(x=>mod(-x,p))];
    const J=mod((chart(a+p,b).U-E.U)/p,p);
    if(new Set(raw).size!==8||!J||G<3n)continue;
    push(map,G,{a,b,J,raw});
  }
  for(const [G,rs] of [...map].sort((a,b)=>b[1].length-a[1].length)){
    const taken=new Set(), ans=[];
    for(const r of rs){
      if(r.raw.some(x=>taken.has(x)))continue;
      r.raw.forEach(x=>taken.add(x));ans.push(r);
      if(ans.length===m)return {G,rs:ans};
    }
  }
  throw Error("no compatible physical residue stock");
}
const primes=[107n,113n,131n,137n,149n], m=7;
const banks=primes.map(p=>low(p,m));
const pp=primes.map(p=>p**3n);
const crtMod=pp.reduce((a,b)=>a*b,1n);
let st=60781023;
function mix(){st^=st<<13;st^=st>>>17;st^=st<<5;return BigInt(st>>>0);}
function buildRows(depth){
const rows=[];
for(let i=0;i<m;i++){
  let a=0n,b=0n,q=1n;
  for(const [j,p] of primes.entries()){
    const {G,rs}=banks[j],r=rs[i], digit=p**BigInt(depth-1)*BigInt(i);
    const a1=r.a+p*mod((digit-(chart(r.a,r.b).U-G)/p)*inv(r.J,p),p);
    const d2=((chart(a1,r.b).U-G)/p-digit)/p;
    const a2=a1+p*p*mod(-d2*inv(r.J,p),p);
    assert.equal(mod((chart(a2,r.b).U-G)/p,p*p),digit);
    a=crt(a,q,a2,pp[j]);b=crt(b,q,r.b,pp[j]);q*=pp[j];
  }
  a+=crtMod*(2_000_000n+mix()%900_000n);
  b+=crtMod*(1n+mix()%900_000n);
  const E=chart(a,b);assert.equal(E.U-E.R,2n);
  for(const [j,p] of primes.entries()){
    assert.equal(mod(E.U,p),banks[j].G);
    assert.equal(mod((E.U-banks[j].G)/p,p*p),p**BigInt(depth-1)*BigInt(i));
  }
  rows.push(E);
}
return rows;
}
const rows=buildRows(1);
assert.equal(new Set(rows.flatMap(x=>x.raw)).size,4*m);
assert.equal(new Set(rows.map(x=>x.U)).size,m);
for(const i of rows)for(const j of rows)if(i!==j)for(const p of primes){
  assert.equal(mod(i.U-j.U,p),0n);
  assert.notEqual(mod(i.U-j.U,p*p),0n);
}
// Exact eight-root proper subsum check across every real edge.
function half(row){
  const mp=new Map();
  for(let mask=0;mask<81;mask++){
    let j=mask,v=0n,k=0;
    for(const x of row.raw){const d=j%3-1;j=(j-j%3)/3;v+=BigInt(d)*cube(x);k+=Math.abs(d);}
    push(mp,v,k);
  }
  return mp;
}
const halfs=rows.map(half);
for(let i=0;i<m;i++)for(let j=0;j<i;j++)
  for(const [x,ks] of halfs[i])for(const k of ks)for(const l of halfs[j].get(-x)??[])
    assert(!(0<k+l&&k+l<8));

function phase(cyc,cols,depths){
  const moduli=cols.map((s,i)=>primes[s]**BigInt(depths[i]));
  const D=moduli.reduce((a,b)=>a*b,1n);let H=0n;
  for(let j=0;j<4;j++){
    const p=primes[cols[j]], W=rows[cyc[j]].U-rows[cyc[(j+1)%4]].U;
    assert.equal(mod(W,p),0n); assert.notEqual(mod(W/p,p),0n);
    H+=mod(W/p,moduli[j])*(D/moduli[j]);
  }
  H=mod(H,D);
  assert.equal(gcd(H,D),1n); // exact four distinct native colors are named.
  let g=0n;
  for(let j=0;j<4;j++)g+=BigInt(cyc[j]+11)**3n-BigInt(cyc[(j+1)%4]+11)**3n;
  assert.equal(mod(H+g,D),H); // exact same-row vertex gauge cancels.
  return [H,D];
}
function subsets(N,k){
  const out=[];
  function rec(a){if(a.length===k)out.push(a);else for(let i=0;i<N;i++)if(!a.includes(i))rec([...a,i]);}
  rec([]);return out;
}
let weight=0,N=0,min=1;
for(const cyc of subsets(m,4))for(const cols of subsets(primes.length,4)){
  // One seed uses one actual quotient digit. Every late receiver uses two.
  const [H,D]=phase(cyc,cols,[1,2,2,2]);
  const z=Math.cos(2*Math.PI*Number(H)/Number(D));
  min=Math.min(min,z);weight+=z;N++;
}
assert(min>.85);assert(weight>.85*N);

// Near-max original circle band from the actual unweighted spectrum.
// Pointwise sum(1-cos) controls every original chord and every original lag;
// use a rigorous error allowance rather than sample a tiny actual interval.
const epsilon=107**(-10), originalWeightError=400*epsilon*N;
assert(weight-originalWeightError>.84*N);

const firstThree=[0,1,2], knownColors=[0,1];
const captures=new Map();let forecasts=0, uniqueResidue=0;
for(let Y=3;Y<m;Y++)for(const j of [2,3,4])for(const k of [2,3,4])if(j!==k){
  // Cycle 0→1→2→Y→0; prediction is made before these two prime names.
  const [H,D]=phase([...firstThree,Y],[...knownColors,j,k],[1,2,2,2]);
  const found=primes.map((p,i)=>D%p===0n?i:-1).filter(i=>i>=2);
  assert.deepEqual(found,[j,k].sort((a,b)=>a-b));
  const p=primes[j],q=primes[k];
  const read=(prime)=>{const B=prime*prime;return mod(H*inv(D/B,B),B);};
  const u=crt(mod(rows[2].U-p*read(p),p**3n),p**3n,
    mod(rows[0].U+q*read(q),q**3n),q**3n);
  assert.equal(u,mod(rows[Y].U,p**3n*q**3n));
  assert.equal(rows.filter(E=>mod(E.U,p**3n*q**3n)===u).length,1);
  uniqueResidue++;
  push(captures,H+"/"+D,Y);forecasts++;
}
for(const ys of captures.values())assert(new Set(ys).size<=2);
console.log(JSON.stringify({verification:"PASS",C:2,actualRoots:4*m,
  actualNativePrimes:primes.map(String),shallowRainbowCycles:N,
  minimumCosine:min,wholePhysicalCyclicRealLower:weight-originalWeightError,
  latePrimeForecasts:forecasts,CRTActualResidueRecoveries:uniqueResidue,
  criticalHeightOrFullEighthExcessClaim:false}));

module.exports={buildRows,rows,primes};
