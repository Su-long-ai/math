#!/usr/bin/env node
'use strict';

// Exact finite regression for two alternating physical six-cycles in one
// common-(p,t,T,eta) cell. The cycles are deliberately overlap-heavy and
// low-height: this is a noncommutativity witness, not an asymptotic saving.

const p = 20231;
const t = 40462;
const P = x => x*x*x + x;
const mod = x => ((x % p) + p) % p;
const gcd = (a,b) => { a=Math.abs(a); b=Math.abs(b); while(b){const r=a%b;a=b;b=r;} return a; };
const inv = x => {
  x=mod(x);
  if(!x) throw new Error('nonunit');
  let [r0,r1,s0,s1]=[p,x,0,1];
  while(r1){const q=Math.floor(r0/r1);[r0,r1]=[r1,r0-q*r1];[s0,s1]=[s1,s0-q*s1];}
  if(r0!==1) throw new Error('nonunit');
  return mod(s0);
};
const assert = (ok,msg) => { if(!ok) throw new Error(msg); };
const q = (u,v) => u*u+u*v+v*v+1;

const cycles = [
  [
    [[25,79,87,52], true],
    [[25,167,168,39], false],
    [[143,167,140,99], true],
    [[143,107,161,180], false],
    [[48,107,105,14], true],
    [[48,79,83,53], false],
  ],
  [
    [[25,79,87,52], true],
    [[25,167,168,39], false],
    [[240,167,15,209], true],
    [[240,107,91,237], false],
    [[48,107,105,14], true],
    [[48,79,83,53], false],
  ],
];

function height(num,den) {
  const alpha=mod(num*inv(den));
  let best=p;
  for(let k=1;k<=Math.floor(Math.sqrt(p))+1;k++){
    let m=mod(k*alpha);
    if(m>Math.floor(p/2))m-=p;
    m=Math.abs(m);
    if(m && gcd(k,m)===1) best=Math.min(best,Math.max(k,m));
  }
  return best;
}

function edgeData(edge) {
  const [D,C,A,B]=edge;
  const s=A+D, r=B+C;
  const aa=A*A-A*D+D*D+1, bb=B*B-B*C+C*C+1;
  assert(gcd(s,r)===1 && gcd(aa,bb)===2,'common gcd normalization (1,2)');
  assert([s,r,aa,bb].every(x=>mod(x)!==0),'primitive entries are p-units');
  assert(P(A)-P(B)-P(C)+P(D)===t,'exact common t');
  const residues=[A,D,B,C].map(x=>mod(P(x)));
  const etaNumerator=residues[0]+residues[1]-residues[2]-residues[3];
  assert(etaNumerator===0,'common borrow eta=0');
  const etaLift=Math.floor(P(A)/p)+Math.floor(P(D)/p)-Math.floor(P(B)/p)-Math.floor(P(C)/p);
  assert(etaLift===2,'common lifted shift second coordinate 2');

  const alpha=mod((A-B)*inv(C-D));
  const L=mod((B-D)*inv(C-D));
  const A1=mod(2*alpha*L+alpha*alpha-1);
  const A2=mod(3*alpha*L*L+3*alpha*alpha*L+alpha**3-1);
  const W=mod(3*D), Wp=mod(3*C), Delta=mod(Wp-W);
  const mu=mod(Wp*inv(W));
  const Q=mod(A2*(mu-1)**2+3*A1*(mu-1)+3*(alpha-1));
  const Qp=mod(2*A2*(mu-1)+3*A1);
  assert(Qp!==0,'finite tangent chart');
  const ell=mod(mu-2*Q*inv(Qp));
  const g=mod(P(A)-P(B)), cross=mod(P(C)-P(A));
  const Omega=(A-B)*q(C,D)-(C-D)*q(A,B);
  const phase=mod(Omega*inv(g));
  const beta=mod((L+alpha-1)*inv(L));

  const h=D-C-B+A;
  const AA=(D-C)*(A-B);
  const BB=(D-B)*(A-C);
  const CC=(D+A)*(C+B);
  const R=AA*BB;
  const N=(D-C)*(D+C)*(D+C)+(A-B)*(A+B)*(A+B);

  const conic=mod(A2*Delta*Delta+3*A1*W*Delta+3*(alpha-1)*(W*W+3));
  assert(conic===0,'actual point lies on switch conic');
  const c10=mod(-2*A2*Delta+3*A1*(-W+Delta)+6*(alpha-1)*W);
  const c01=mod(2*A2*Delta+3*A1*W);
  const c20=mod(A2-3*A1+3*(alpha-1));
  const c11=mod(-2*A2+3*A1), c02=A2;
  assert(c01!==0,'unramified local graph branch');

  return {edge,alpha,L,A1,A2,W,Wp,Delta,mu,Q,Qp,ell,g,cross,Omega,phase,beta,
    h,A:AA,B:BB,C:CC,R,N,c10,c01,c20,c11,c02,
    heights:[height(A-B,C-D),height(A-C,B-D)]};
}

function mul(a,b,N) {
  const out=Array(N+1).fill(0);
  for(let i=0;i<=N;i++) for(let j=0;i+j<=N;j++) out[i+j]=mod(out[i+j]+a[i]*b[j]);
  return out;
}
function compose(g,f,N) {
  const out=Array(N+1).fill(0);
  let power=[1,...Array(N).fill(0)];
  for(let k=0;k<=N;k++){
    for(let i=0;i<=N;i++) out[i]=mod(out[i]+g[k]*power[i]);
    power=mul(power,f,N);
  }
  return out;
}
function inverseSeries(f,N) {
  assert(f[1]!==0,'invertible germ');
  const g=Array(N+1).fill(0);
  g[1]=inv(f[1]);
  for(let d=2;d<=N;d++){
    const current=compose(f,g,N);
    g[d]=mod(-current[d]*inv(f[1]));
  }
  return g;
}
function localGerm(data,N=5) {
  const a=Array(N+1).fill(0);
  a[1]=mod(-data.c10*inv(data.c01));
  for(let d=2;d<=N;d++){
    let square=0;
    for(let i=1;i<d;i++) square=mod(square+a[i]*a[d-i]);
    const rhs=mod((d===2?data.c20:0)+data.c11*a[d-1]+data.c02*square);
    a[d]=mod(-rhs*inv(data.c01));
  }
  assert(a[1]===data.ell,'local derivative equals tangent color');
  return a;
}
function actualTraversal(edge,back) {
  const [D,C,A,B]=edge;
  return back ? [C,D,A,B] : [D,C,B,A];
}
function cycleInfo(cycle) {
  const data=cycle.map(([edge])=>edgeData(edge));
  const roots=new Set(cycle.flatMap(([e])=>e));
  assert(roots.size===18,'each six-cycle has 18 distinct physical roots');
  const left=[...new Set(cycle.map(([e])=>e[0]))];
  const right=[...new Set(cycle.map(([e])=>e[1]))];
  assert(left.length===3 && right.length===3,'three left and three right graph vertices');
  assert(left.every(x=>!right.includes(x)),'physical left/right graph roots disjoint');

  for(const label of ['g','cross','phase','beta','alpha','ell','A','B','C','R','Omega','N']){
    assert(new Set(data.map(d=>d[label])).size===6,label+' rainbow');
  }
  assert(new Set(data.map(d=>String(d.phase)+':'+String(d.ell))).size===6,'tangent-refined phase rainbow');
  const hValues=data.map(d=>d.h);
  assert(new Set(hValues).size===5,'the A05 h-color has exactly one collision');

  const tr=cycle.map(([e,back])=>actualTraversal(e,back));
  const levels=tr.map(([x,y,c,d])=>P(x)-P(y)-P(c)+P(d));
  assert(levels.join(',')===(-t)+','+t+','+(-t)+','+t+','+(-t)+','+t,'alternating exact traversal levels');
  const Sigma=tr.map(([x,y,c,d])=>P(x)+P(y)-P(c)-P(d));
  const turns=tr.map((_,i)=>P(tr[i][3])-P(tr[(i+1)%6][2]));
  assert(turns.every(x=>x!==0 && mod(x)!==0),'turns are nonzero p-units');
  for(let i=0;i<6;i++) assert(Sigma[(i+1)%6]-Sigma[i]===2*turns[i],'exact adjacent-turn identity');
  assert(turns.reduce(gcd,0)===2,'common turn gcd is 2');

  let germ=[0,1,0,0,0,0];
  for(let i=0;i<6;i++){
    const g=localGerm(data[i],5);
    const step=cycle[i][1]?inverseSeries(g,5):g;
    germ=compose(step,germ,5);
  }
  return {cycle,data,roots,left,right,hValues,heights:data.map(d=>d.heights),turns,germ};
}

function isPrime(n){for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
assert(isPrime(p),'p is prime');
const [Finfo,Ginfo]=cycles.map(cycleInfo);
const F=Finfo.germ, G=Ginfo.germ;
const comm=compose(inverseSeries(F,5),compose(inverseSeries(G,5),compose(F,G,5),5),5);
assert(F.join(',')==='0,16723,8158,7837,17237,1803','first return germ');
assert(G.join(',')==='0,9101,12294,8833,5775,13226','second return germ');
assert(comm.join(',')==='0,1,10664,15358,14756,3336','commutator series');
assert(comm[2]!==0,'nonzero quadratic commutator coefficient');

const rootIntersection=[...Finfo.roots].filter(x=>Ginfo.roots.has(x)).sort((a,b)=>a-b);
const sharedEdges=cycles[0].filter(([e,b])=>cycles[1].some(([f,c])=>b===c&&e.join(',')===f.join(','))).length;
const graphIntersection=[...new Set([...Finfo.left,...Finfo.right])].filter(x=>[...Ginfo.left,...Ginfo.right].includes(x));
assert(rootIntersection.length===13,'physical root overlap count');
assert(sharedEdges===4,'four shared native traversal edges');
assert(graphIntersection.length===5,'five shared bipartite graph vertices');

console.log(JSON.stringify({
  p, polynomial:'X^3+X', t, K:2, g0:1, h0:2, T:p, eta:0, commonLiftShift:[0,2],
  cycles:[Finfo,Ginfo].map(info=>({
    edges:info.cycle, left:info.left, right:info.right,
    roots:[...info.roots].sort((a,b)=>a-b), h:info.hValues,
    switchHeights:info.heights, turns:info.turns, returnGerm:info.germ
  })),
  overlaps:{physicalRoots:rootIntersection,physicalRootCount:rootIntersection.length,
    sharedTraversalEdges:sharedEdges,sharedGraphVertices:graphIntersection},
  commutator:comm, quadraticCoefficient:comm[2],
  scope:'Exact finite even-cycle witness only. The cycles overlap in 13 roots and four edges, each has low switch heights, and each has one repeated A05 h-color. No root-private packing, high-height family, aggregate saving, or scalar-eighth closure.'
},null,2));
console.log('Integrator alternating even-cycle commutator regression: PASS');
