"use strict";

function gcd(a,b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a,b] = [b,a%b];
  return a;
}
function rat(n,d=1n) {
  if (d<0n) {n=-n; d=-d;}
  const g=gcd(n,d);
  return [n/g,d/g];
}
function add(x,y){ return rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]); }
function sub(x,y){ return rat(x[0]*y[1]-y[0]*x[1],x[1]*y[1]); }
function mul(x,y){ return rat(x[0]*y[0],x[1]*y[1]); }
function div(x,y){ return rat(x[0]*y[1],x[1]*y[0]); }
function eq(x,y){ return x[0]===y[0] && x[1]===y[1]; }

function moment(c,d) {
  const [x,y]=c, [z,w]=d;
  const j=x-y, S=x+y, k=z-w, T=z+w;
  const A=k-j;
  const B=k*T-j*S;
  return {A, rho:rat(BigInt(B),BigInt(A))};
}
function sec(P,Q) {
  return div(sub(Q.rho,P.rho),rat(BigInt(Q.A-P.A)));
}
function Plambda(s) {
  return mul(mul(s,add(s,rat(1n))),add(s,rat(2n)));
}
function squareInt(n) {
  if (n<0n) return false;
  let lo=0n, hi=1n;
  while (hi*hi<n) hi*=2n;
  while (lo+1n<hi) {
    const m=(lo+hi)>>1n;
    if (m*m<n) lo=m; else hi=m;
  }
  return hi*hi===n || lo*lo===n;
}
function squareRat(x) {
  return x[0]>0n && squareInt(x[0]) && squareInt(x[1]);
}

const E = {
  E02: moment([39,27],[29,2]),
  E03: moment([39,26],[30,8]),
  E12: moment([32,27],[3,13]),
  E13: moment([32,26],[1,4])
};

const expected = {
  E02:{A:15,rho:rat(3n)},
  E03:{A:9,rho:rat(-1n)},
  E12:{A:-15,rho:rat(91n,3n)},
  E13:{A:-9,rho:rat(121n,3n)}
};
for (const k of Object.keys(E)) {
  if (E[k].A!==expected[k].A || !eq(E[k].rho,expected[k].rho))
    throw new Error("moment dictionary mismatch "+k);
}

const parts = [
  [["E02","E03"],["E12","E13"],rat(63108556280n,7625597484987n)],
  [["E02","E12"],["E03","E13"],rat(1990450000n,387420489n)],
  [["E02","E13"],["E03","E12"],rat(39284596736n,10460353203n)]
];

for (const [L,R,want] of parts) {
  let prod=rat(1n);
  const slopes=[];
  for (const a of L) for (const b of R) {
    const s=sec(E[a],E[b]);
    slopes.push(s);
    prod=mul(prod,Plambda(s));
  }
  if (!eq(prod,want)) throw new Error("product mismatch");
  if (squareRat(prod)) throw new Error("unexpected rational square");
  console.log(JSON.stringify({
    left:L,right:R,
    slopes:slopes.map(x=>x[0].toString()+"/"+x[1].toString()),
    product:prod[0].toString()+"/"+prod[1].toString(),
    rationalSquare:false
  }));
}
