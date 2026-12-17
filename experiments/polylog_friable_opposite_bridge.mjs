// Exact finite checks for the real opposite-edge bridge cut and mixed menus.
// This is not a finite test of the asymptotic S01 bound.
import assert from 'node:assert/strict';

let seed = 718339;
function rng() { seed=(Math.imul(seed, 1664525)+1013904223)>>>0; return seed; }
function gcd(a,b) { while(b) [a,b]=[b,a%b]; return a<0n?-a:a; }
function fib(n, ps) {
  let x=n;
  for (const p of ps) if (x%p===0) { x/=p; if (x%p===0) return false; }
  return x===1;
}
function mat(n, f) { return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j))); }
function mul(A,B) {
  return mat(A.length,(i,j)=>A[i].reduce((s,a,k)=>s+a*B[k][j],0n));
}
function tr(A) { return A.reduce((s,row,i)=>s+row[i],0n); }
function deg(A) { return A.reduce((m,row)=>Math.max(m,Number(row.reduce((s,a)=>s+a,0n))),0); }
function bideg(A) { return Math.max(deg(A),deg(mat(A.length,(i,j)=>A[j][i]))); }

let cutChecks=0, cutDegenerate=0, positives=0, adaptiveChecks=0;
for(let round=0;round<28;round++) {
  const n=8+(rng()%6), ps=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79];
  const step=35, C=5, D=7;
  const stock=(label,other)=>Array.from({length:5000},(_,i)=>i+step+1)
    .filter(u=>u%label===0 && u%other!==0 && fib(u,ps) && fib(u-step,ps));
  const left=stock(C,D), right=stock(D,C);
  const off=round%4;
  const physical=Array.from({length:n},(_,i)=>BigInt((i%2===0?left:right)[Math.floor(i/2)+off]));
  const A=mat(n,()=>0n);
  for(let i=0;i<n;i++) for(let j=i+1;j<n;j++)
    if ((i-j)%2 && rng()%5<4) A[i][j]=A[j][i]=1n;
  const P=[mat(n,(i,j)=>i===j?1n:0n)];
  for(let k=1;k<=14;k++) P.push(mul(P[k-1],A));
  const delta=BigInt(deg(A)), W=tr(P[14]);
  const compare=(u,v,p,q,M)=>{
    const g=(v-u)*p*q-(q-p)*u*v;
    return M===0n ? g===0n : g%M===0n;
  };
  // An independently adaptive reference edge, including asymmetric criteria.
  let F=0n,S=0n;
  for(let x=0;x<n;x++) for(let y=0;y<n;y++) {
    if(!A[x][y]) continue;
    const mode=(x+y+round)%4;
    const test=mat(n,(z,w)=> A[z][w] && (
      mode===0 ? compare(physical[w],physical[z],physical[x],physical[y],0n) :
      mode===1 ? compare(physical[w]-35n,physical[z]-35n,physical[x],physical[y],31n) :
      mode===2 ? (z+2*w+x+3*y)%13===0 :
      (physical[w]-physical[y])*(physical[z]-physical[x])===0n) ? 1n : 0n);
    const d=BigInt(bideg(test)); if (d>S) S=d;
    for(let z=0;z<n;z++) for(let w=0;w<n;w++)
      F+=P[6][y][z]*test[z][w]*P[6][w][x];
  }
  assert(F<=S*delta*tr(P[12]));
  assert(F<=W);
  if(F>0n) positives++;
  cutChecks++;
  // All admissible arc splits, with a genuinely vertex-dependent section.
  for(const b of [1,2]) for(let a=1;a<=7;a++) {
    const c=14-a-b;
    if(c<1 || c>7) continue;
    let count=0n,S=0n;
    for(let x=0;x<n;x++) {
      const section=mat(n,(y,z)=>(physical[y]+2n*physical[z]-physical[x])%17n===0n?1n:0n);
      const d=BigInt(bideg(section)); if(d>S) S=d;
      for(let y=0;y<n;y++) for(let z=0;z<n;z++)
        count+=P[a][x][y]*P[b][y][z]*P[c][z][x]*section[y][z];
    }
    assert(count*count<=S*S*delta**BigInt(2*(b-1))*tr(P[2*a])*tr(P[2*c]));
    assert(count<=W);
    cutChecks++;
  }
  // A full true reference subwalk, with the coefficient using interior roots.
  for (const [r,b] of [[2,1],[3,2]]) {
    const a=Math.floor((14-r-b)/2), c=14-r-b-a;
    let sum=0n, S=0n;
    function visit(path) {
      const x=path[0], y=path.at(-1);
      if(path.length<r+1) {
        for(let z=0;z<n;z++) if(A[y][z]) visit([...path,z]);
        return;
      }
      const ref=path.reduce((s,u,i)=>s+BigInt(i+1)*physical[u],0n);
      const relation=mat(n,(u,v)=>(2n*physical[u]+physical[v]-ref)%31n===0n?1n:0n);
      const d=BigInt(bideg(relation)); if(d>S) S=d;
      for(let u=0;u<n;u++) for(let v=0;v<n;v++)
        sum+=P[a][y][u]*P[b][u][v]*P[c][v][x]*relation[u][v];
    }
    for(let x=0;x<n;x++) visit([x]);
    assert(sum*sum<=S*S*delta**BigInt(2*(r+b-1))*tr(P[2*a])*tr(P[2*c]));
    assert(sum<=W);
    adaptiveChecks++;
  }
  // Nonzero four-variable polynomial with two live degenerate sections.
  const R=physical.map(u=>[u,u-35n]);
  const eq=(x,y)=>R[x][0]*R[y][1]===R[y][0]*R[x][1];
  for(let x=0;x<n;x++) for(let y=0;y<n;y++) {
    const raw=mat(n,(z,w)=>eq(y,z)||eq(x,w)||R[z][0]*R[w][0]===R[z][1]*R[w][1] ? 1n : 0n);
    const trimmed=mat(n,(z,w)=>raw[z][w]&&!eq(y,z)&&!eq(x,w)?1n:0n);
    assert(bideg(trimmed)<=1);
    cutDegenerate++;
  }
}
assert(positives>0);

let collisions=0n, menuChecks=0;
const ps=[2,3,5,7,11,13];
for(let round=0;round<48;round++) {
  const T=100+rng()%130, C=1+rng()%11;
  const D1=[2,3,5,6,7,10,11].filter(()=>rng()%4!==0);
  const D2=[2,3,5,6,7,10,13].filter(()=>rng()%4!==0);
  const S=Array.from({length:T},(_,i)=>i+1).filter(u=>fib(u,ps));
  const L=d=>S.filter(u=>u*d<=T).map(u=>d*u);
  let a=0n,b=0n;
  for(const d of D1) for(const e of D2) {
    const X=L(d),Y=L(e);
    const table=new Map();
    for(const x of X) for(const y of Y) {
      const key=[x-y,x%C].join(':');
      table.set(key,(table.get(key)??0n)+1n);
    }
    for(const m of table.values()) a+=m*(m-1n);
  }
  const ledger=D=>{
    const map=new Map();
    for(const d of D) {
      const X=L(d);
      for(const x of X) for(const v of X) if(x!==v&&(x-v)%C===0)
        map.set(x-v,(map.get(x-v)??0n)+1n);
    }
    return map;
  };
  const A=ledger(D1),B=ledger(D2);
  for(const [k,u] of A) b+=u*(B.get(k)??0n);
  assert.equal(a,b);
  collisions+=a;
  menuChecks++;
}

let modSlices=0, nonunit=0, properCongruences=0;
for(const j of [6n,10n,15n,17n,19n,23n,47n,53n,59n]) {
  const T=j<47n?225n:1100n;
  const primes=j<47n?ps:[2,3,5,7,11,13,17,19,23,29,31,37,41,43];
  const roots=Array.from({length:Number(T-j)},(_,i)=>i+Number(j)+1)
    .filter(u=>fib(u,primes)&&fib(u-Number(j),primes)).map(BigInt);
  const G=roots.reduce((m,x)=>gcd(x,j)>m?gcd(x,j):m,1n);
  let M=j; while(M<=T*G**3n) M*=j;
  for(const p of roots) for(const q of roots) for(const v of roots) {
    const A=q-p,B=p*q, coeff=B+A*v, g=gcd(coeff,M);
    let hits=0;
    if(g>1n) nonunit++;
    for(const u of roots) {
      const z=B*v-coeff*u;
      if(z%M===0n) {
        assert.equal(B*v%g,0n);
        assert(g<=gcd(B*v,M)&&g<=G**3n);
        assert(M/g>T);
        if(z!==0n) properCongruences++;
        hits++;
      }
    }
    assert(hits<=1);
    modSlices++;
  }
}
assert(nonunit>0);
assert(properCongruences>0);
console.log(JSON.stringify({cutChecks,adaptiveChecks,cutDegenerate,positiveFourCuts:positives,menuChecks,collisions:collisions.toString(),modSlices,nonunit,properCongruences}));
