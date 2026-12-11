'use strict';
const assert = require('node:assert/strict');
const b = -502n, c = 3834n, p = 71n;
const P = [-24n,-20n,-11n,-23n], Q = [31n,15n,4n,12n];
const V = [3n,-3n,1n,-1n], Z = P.map((x,i)=>x+Q[i]), d=Q.map((y,i)=>y-P[i]);
const sum = xs=>xs.reduce((a,x)=>a+x,0n);
const f = x=>x*x*x+b*x;
const mod = x=>((x%p)+p)%p;
assert.equal(sum(P.map(f)),c);
assert.equal(sum(Q.map(f)),c);
assert.equal(c%p,0n);
const physical=P.concat(Q).map((x,i)=>i%4<2?x:-x);
assert.equal(new Set(physical).size,8);
assert.equal(new Set(physical.map(mod)).size,8);
assert.equal(new Set(physical.map(x=>mod(f(x)))).size,8);
const A=sum(d.map(x=>x**3n)), B=3n*sum(d.map((x,i)=>P[i]*x*x)), C=sum(d.map((x,i)=>(3n*P[i]**2n+b)*x));
assert.notEqual(A,0n);assert.equal(2n*C,A);assert.equal(2n*B,-3n*A);
assert(Z.every(z=>z%2n!==0n));
assert.equal(sum(Z.map(z=>z**3n+4n*b*z)),8n*c);
assert.equal(sum(V),0n);assert.equal(sum(V.map(v=>v**3n)),0n);
assert.equal(sum(V.map((v,i)=>Z[i]*v*v)),0n);
assert.equal(sum(V.map((v,i)=>(3n*Z[i]**2n+4n*b)*v)),0n);
for(let m=-11n;m<=11n;m++){
  const Zm=Z.map((z,i)=>z+2n*m*V[i]);
  assert.equal(sum(Zm.map(z=>z**3n+4n*b*z)),8n*c);
}
const S1=(Z[0]+Z[1])/2n,S2=(Z[2]+Z[3])/2n;
const Delta1=(Z[0]-Z[1])/2n,Delta2=(Z[2]-Z[3])/2n;
assert.deepEqual([S1,S2,Delta1,Delta2],[1n,-9n,6n,2n]);
const H=S1+S2;
assert.equal((H**3n+4n*b*H-4n*c)/(3n*H),S1*S2);
const abs = x=>x<0n?-x:x;
const N=4n*c, pairs=[];
for(let k=-abs(N);k<=abs(N);k++){
  if(k===0n || N%k!==0n) continue;
  const disc=k*k-4n*(k*k+4n*b-N/k)/3n;
  if ((k*k+4n*b-N/k)%3n!==0n || disc<0n) continue;
  let h=0n;while(h*h<disc) h++;
  if(h*h!==disc || (k+h)%2n!==0n) continue;
  pairs.push([(k-h)/2n,(k+h)/2n]);
}
assert(pairs.some(([s,t])=>s===-9n && t===1n));
console.log(JSON.stringify({c:c.toString(),oldPrime:p.toString(),physical:physical.map(String),originalScoreResidues:physical.map(x=>mod(f(x)).toString()),secantABC:[A,B,C].map(String),thirdTwice:Z.map(String),pairSums:[S1,S2].map(String),total:H.toString(),binaryDivisorPairs:pairs.map(pair=>pair.map(String)),fixedLevelLineParametersTested:23}));
