'use strict';
const assert = require('node:assert/strict');
const abs = x => x < 0n ? -x : x;
function gcd(x,y) { x=abs(x); y=abs(y); while(y) [x,y]=[y,x%y]; return x; }
function det([a,b,c],[d,e,f],[g,h,i]) { return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g); }
const jets=[[108n,60n,24n],[-63n,-64n,-58n],[-27n,-96n,-42n]];
assert.equal(det(...jets),-272160n);
const Q=2003n, u=1n-Q, directionHeight=4n;
for(let d=2n;d*d<=Q;d++) assert.notEqual(Q%d,0n);
for(let i=0;i<3;i++) assert(Q > directionHeight * jets.reduce((a,row)=>a+abs(row[i]),0n));
const D=Q*(16n*Q+36n*u);
const c=-9n*u*u+80n*u*Q+42n*Q*Q, d=2n*c+u*(16n*Q+36n*u);
const normal = D<0n?-1n:1n;
const slopes=[11n*D-4n*c,20n*D-4n*d,c,d].map(x=>x*normal);
for (let i=0;i<3;i++) assert.equal(slopes[i]-slopes[i+1],normal *
  (jets[i][0]*u*u+jets[i][1]*u*Q+jets[i][2]*Q*Q));
const [a,b,c1,d1]=slopes;
assert.equal(-20n*a+11n*b-80n*c1+44n*d1,0n);
assert.equal(-4n*a*a+b*b-8n*c1*c1+2n*d1*d1,0n);
const L=[1n,12n,2n,24n], R=[9n,10n,18n,20n];
let main;
for(let lambda=1000n;lambda<=2000n;lambda++) {
  const l=L.map((v,i)=>v+lambda*slopes[i]);
  const r=R.map((v,i)=>v+lambda*slopes[i]);
  const gaps=l.map((v,i)=>v-r[(i+1)%4]);
  if([gcd(gaps[0],gaps[1]),gcd(gaps[0],gaps[2]),gcd(gaps[1],gaps[2])].every(x=>x<=10n)) {
    main={l,r,gaps,lambda}; break;
  }
}
assert(main);
const {l,r,gaps,lambda}=main, plant=[...l,...r];
const cube=x=>x*x*x;
const scores=[...l.map(cube),...r.map(x=>-cube(x))];
assert.equal(scores.reduce((a,b)=>a+b,0n),0n);
for(let mask=1;mask<255;mask++) {
  assert.notEqual(scores.reduce((a,x,i)=>a+(((mask>>i)&1)?x:0n),0n),0n);
}
function strictSidon(s) {
  assert.equal(new Set(s).size,s.length);
  const seen=new Set();
  for(const x of s) for(const y of s) if(x!==y) {
    assert(!seen.has(x-y)); seen.add(x-y);
  }
  return seen.size;
}
assert.equal(strictSidon(plant),56);
let checked=0;
for(let x=-directionHeight;x<=directionHeight;x++)
for(let y=-directionHeight;y<=directionHeight;y++)
for(let z=-directionHeight;z<=directionHeight;z++) if(x||y||z) {
  const mi=jets[0].map((_,i)=>jets[0][i]*x+jets[1][i]*y+jets[2][i]*z);
  assert(mi.some(Boolean));
  assert.notEqual(mi[0]*u*u+mi[1]*u*Q+mi[2]*Q*Q,0n);
  assert.notEqual(x*gaps[0]+y*gaps[1]+z*gaps[2],0n);
  checked++;
}
for(let i=0;i<3;i++) for(let j=i+1;j<3;j++) {
  assert((abs(gaps[i])>abs(gaps[j])?abs(gaps[i]):abs(gaps[j]))/gcd(gaps[i],gaps[j])>1000000n);
}
// Plant one real conflict, then remove only literal background vertices.
// The proof handles the critical asymptotic size; this small fixture audits the workflow.
const p=101n;
let B=Array.from({length:Number(p)},(_,i)=>{const I=BigInt(i);return 2n*p*I+(I*I%p);});
strictSidon(B);
const offset=plant[0]+B[0]-B[1]-B[2];
B=B.map(x=>x+offset).filter(x=>!plant.includes(x));
assert(B.every(x=>x>0n));
assert.equal(plant[0]+B[0],B[1]+B[2]);
const S=[...plant,...B], pairs=new Map(), deletion=new Set();
let conflicts=0;
for(let i=0;i<S.length;i++) for(let j=i;j<S.length;j++) {
  const sum=S[i]+S[j], bin=pairs.get(sum)||[];
  for(const [k,m] of bin) if(![i,j,k,m].some(h=>deletion.has(h))) {
    const toDelete=[i,j,k,m].find(h=>h>=plant.length);
    assert.notEqual(toDelete,undefined);
    deletion.add(toDelete); conflicts++;
  }
  bin.push([i,j]); pairs.set(sum,bin);
}
assert(conflicts>=1);
const final=S.filter((_,i)=>!deletion.has(i));
assert(final.length>=30);
assert.equal(strictSidon(final),final.length*(final.length-1));
const small=[-13,-8,-5,-3,0,2,4,6,9,17].map(BigInt), freq=new Map();
for(const x of small) for(const y of small) if(x!==y) freq.set(x-y,(freq.get(x-y)||0)+1);
const repeat=[...freq.values()].reduce((s,r)=>s+r*(r-1),0);
assert(repeat>0);
let sparseCheck=0;
for(const predicate of [(h,k)=>abs(h)<=2n*gcd(h,k)&&abs(k)<=2n*gcd(h,k),
                        (h,k)=>gcd(h,k)>=3n,
                        (h,k)=>k===h*h||h===k*k]) {
  let unweighted=0, lifts=0;
  const rows=new Map(), cols=new Map();
  for(const [h,r1] of freq) for(const [k,r2] of freq) if(predicate(h,k)) {
    unweighted++; lifts+=r1*r2;
    rows.set(h,(rows.get(h)||0)+1); cols.set(k,(cols.get(k)||0)+1);
  }
  assert(unweighted>0);
  const delta=Math.max(...rows.values(),...cols.values());
  assert(lifts<=unweighted+2*delta*repeat);
  sparseCheck+=lifts;
}
console.log(JSON.stringify({checked,sparseCheck, lambda:String(lambda), activePhysicalRoots:plant.length,
  gaps:gaps.map(String), gcds:[gcd(gaps[0],gaps[1]),gcd(gaps[0],gaps[2]),gcd(gaps[1],gaps[2])].map(String),
  conflicts, strictSidonAlphabet:final.length}));

// Whole conic: all physical pairings, not only the cyclic chart above.
const C=plant.map(x=>2n*x), centers=[], tt=[], eps=[1n,1n,-1n,-1n];
for(let i=0;i<4;i++) {
  centers.push((C[2*i]+C[2*i+1])/2n);
  tt.push((C[2*i]-C[2*i+1])/2n);
}
assert.equal(new Set(centers).size,4);
const diagonal=centers.map((x,i)=>x*eps[i]);
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0n);
const product=(a,b)=>dot(diagonal,a.map((x,i)=>x*b[i]));
assert.notEqual(centers.reduce((z,x,i)=>z+eps[i]*cube(x),0n),0n);
assert.equal(3n*product(tt,tt)+centers.reduce((z,x,i)=>z+eps[i]*cube(x),0n),0n);
const edges=[];
for(let i=0;i<8;i++) for(let j=i+1;j<8;j++) edges.push([i,j,(1<<i)|(1<<j)]);
const pairIndices=[], tripleIndices=[];
for(let i=0;i<edges.length;i++) for(let j=i+1;j<edges.length;j++) {
  if(edges[i][2]&edges[j][2]) continue;
  pairIndices.push([i,j]);
  for(let k=j+1;k<edges.length;k++)
    if(!((edges[i][2]|edges[j][2])&edges[k][2])) tripleIndices.push([i,j,k]);
}
assert.equal(pairIndices.length,210); assert.equal(tripleIndices.length,420);
const res2=(p,q)=>{
  // Full homogeneous Sylvester resultant, including the two infinity slots.
  const A=[[...p,0n],[0n,...p],[...q,0n],[0n,...q]];
  return A[0].reduce((s,v,i)=>
    s+(i%2?-1n:1n)*v*det(...A.slice(1).map(r=>r.filter((_,j)=>i!==j))),0n);
};
let rand=20261211n;
const sample=()=>{rand=(1103515245n*rand+12345n)&2147483647n; return (rand/8192n)%31n-15n;};
const primitive=v=>{const h=v.reduce((q,r)=>gcd(q,r),0n);return h?v.map(x=>x/h):v;};
let certificate=null;
for(let iteration=1;iteration<=2000;iteration++) {
  const raw=Array.from({length:4},sample), w=Array.from({length:4},sample);
  const g=diagonal.map((x,i)=>x*tt[i]);
  const v=primitive(raw.map((x,i)=>x*g[3]-(i===3?dot(g,raw):0n)));
  assert.equal(dot(g,v),0n);
  const B=2n*product(tt,w), D0=product(v,v), D1=2n*product(v,w), D2=product(w,w);
  if(!B||!D0) continue; // Guarantees smooth section with a live tangent at the seed.
  const W=[D0,D1,D2];
  const rawPolys=C.map((x,i)=> {
    const j=i>>1, s=i%2?-1n:1n;
    return [x*D0,x*D1-s*B*v[j],x*D2-s*B*w[j]];
  });
  const gapPolys=edges.map(([i,j])=>rawPolys[i].map((x,k)=>x-rawPolys[j][k]));
  if(pairIndices.some(([i,j])=>res2(gapPolys[i],gapPolys[j])===0n)) continue;
  if(tripleIndices.some(triple=>det(...triple.map(i=>gapPolys[i]))===0n)) continue;
  certificate={rawPolys,gapPolys,W,iteration}; break;
}
assert(certificate);
const {rawPolys,gapPolys,W,iteration}=certificate;
const bound=gapPolys.flat().reduce((s,x)=>s+abs(x),0n), q2=(1n<<521n)-1n;
assert(q2>1000n*bound);
const hom=([a,b,c])=>a*q2*q2+b*q2+c;
const sign=hom(W)>0n?1n:-1n;
const whole=rawPolys.map(x=>sign*hom(x)), wholeGaps=gapPolys.map(x=>sign*hom(x));
strictSidon(whole);
assert(whole.every(x=>x>0n));
const wholeScores=whole.map((x,i)=>(i<4?1n:-1n)*cube(x));
assert.equal(wholeScores.reduce((a,b)=>a+b,0n),0n);
for(let mask=1;mask<255;mask++)
  assert.notEqual(wholeScores.reduce((a,x,i)=>a+(((mask>>i)&1)?x:0n),0n),0n);
for(const [i,j] of pairIndices) {
  assert.equal(res2(gapPolys[i],gapPolys[j])%gcd(wholeGaps[i],wholeGaps[j]),0n);
}
let tripleChecks=0;
for(const [i,j,k] of tripleIndices) for(let a=-2n;a<=2n;a++) for(let b=-2n;b<=2n;b++)
for(let c=-2n;c<=2n;c++) if(a||b||c) {
  assert.notEqual(a*wholeGaps[i]+b*wholeGaps[j]+c*wholeGaps[k],0n);
  tripleChecks++;
}
console.log(JSON.stringify({iteration, testedDisjointPairResultants:pairIndices.length,
  testedDisjointTripleDeterminants:tripleIndices.length, tripleChecks, rawBits:whole[0].toString(2).length}));
