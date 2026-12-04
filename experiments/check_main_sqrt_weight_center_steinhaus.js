#!/usr/bin/env node
"use strict";

// Regression for notes/main-sqrt-weight-center-steinhaus-fourth-bridge.md.
// Fourth roots of unity are enough to reproduce the Steinhaus moments
// E z = E z^2 = 0, E |z|^2 = E |z|^4 = 1.

const roots = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

function cadd(a,b){ return [a[0]+b[0],a[1]+b[1]]; }
function cmul(a,b){ return [a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]]; }
function cscale(a,s){ return [a[0]*s,a[1]*s]; }
function cexp(t){ return [Math.cos(t),Math.sin(t)]; }
function abs2(a){ return a[0]*a[0]+a[1]*a[1]; }
function abs4(a){ const x=abs2(a); return x*x; }
function close(a,b,msg){
  if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(a),Math.abs(b))){
    throw new Error(msg+": "+a+" != "+b);
  }
}

const p=5;
// Three centers, two physical boundaries.  A center occurs at most once
// inside each boundary, exactly as on a root-private canonical book.
const data = [
  {b:0,r:0,w:1.00,Z:0,Q:1},
  {b:0,r:1,w:0.50,Z:1,Q:2},
  {b:0,r:2,w:1.50,Z:3,Q:4},
  {b:1,r:0,w:0.25,Z:2,Q:3},
  {b:1,r:2,w:0.75,Z:4,Q:2},
];

const boundaries=[0,1];
const centers=[0,1,2];

function modPow(a,e,m){
  let x=1;
  while(e){ if(e&1)x=(x*a)%m; a=(a*a)%m; e>>=1; }
  return x;
}
// Primitive root 2 mod 5.
const dlog=new Map();
let q=1;
for(let k=0;k<p-1;k++){ dlog.set(q,k); q=(q*2)%p; }

function modePhase(z,chiIndex,Q){
  const add=cexp(2*Math.PI*z/p);
  const mult=cexp(2*Math.PI*chiIndex*dlog.get(Q)/(p-1));
  return cmul(add,mult);
}

function K(assign,xi,chi,b){
  let s=[0,0];
  for(const x of data){
    if(x.b!==b) continue;
    const ph=modePhase((xi*x.Z)%p,chi,x.Q);
    const term=cmul(assign[x.r],ph);
    s=cadd(s,cscale(term,Math.sqrt(x.w)));
  }
  return s;
}

let Cpos=0;
let diag2=0;
for(const b of boundaries){
  const ws=data.filter(x=>x.b===b).map(x=>x.w);
  const P=ws.reduce((a,v)=>a+v,0);
  Cpos += P*P;
  diag2 += ws.reduce((a,v)=>a+v*v,0);
}

let assignments=0;
const sums = new Map();
for(let a0=0;a0<4;a0++) for(let a1=0;a1<4;a1++) for(let a2=0;a2<4;a2++){
  const assign=[roots[a0],roots[a1],roots[a2]];
  assignments++;
  for(let xi=0;xi<p;xi++) for(let chi=0;chi<p-1;chi++){
    let v=0;
    for(const b of boundaries) v+=abs4(K(assign,xi,chi,b));
    const key=xi+"|"+chi;
    sums.set(key,(sums.get(key)||0)+v);
  }
}

const predicted=2*Cpos-diag2;
for(let xi=0;xi<p;xi++) for(let chi=0;chi<p-1;chi++){
  const got=sums.get(xi+"|"+chi)/assignments;
  close(got,predicted,"mode-independent fourth expectation");
}

let mixNormExpectation=0;
for(let xi=1;xi<p;xi++) for(let chi=1;chi<p-1;chi++){
  mixNormExpectation += sums.get(xi+"|"+chi)/assignments;
}
mixNormExpectation /= p*(p-1);
const predictedMix=((p-1)*(p-2))/(p*(p-1))*predicted;
close(mixNormExpectation,predictedMix,"double-nontrivial normalization");

if(predicted < Cpos-1e-12) throw new Error("diagonal lower failed");

console.log("PASS sqrt-weight center-Steinhaus fourth bridge");
console.log(JSON.stringify({
  p,
  Cpos,
  diag2,
  predictedPerMode: predicted,
  mixNormExpectation,
  lowerRequired: ((p-2)/p)*Cpos
},null,2));
