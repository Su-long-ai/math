import assert from 'node:assert/strict';

const f=(x,k=0)=>x*x*x+BigInt(k)*x;
const score=(X,k=0)=>X.reduce((a,x)=>a+f(x,k),0n);
const residues=(u,p)=>Number(((u%BigInt(p))+BigInt(p))%BigInt(p));
const perms=A=>A.length===0?[[]]:A.flatMap((x,i)=>perms(A.filter((v,j)=>i!==j)).map(P=>[x,...P]));
const modKey=(X,p)=>X.map(x=>residues(x,p)).sort((a,b)=>a-b).join(',');
function proper(X,Y,k=0){
  if(new Set(X.concat(Y)).size!==8)return false;
  const a=X.map(x=>f(x,k)).concat(Y.map(y=>-f(y,k))), M=[0n];
  for(let j=1;j<255;j++){const l=j&-j,i=31-Math.clz32(l);M[j]=M[j-l]+a[i];if(M[j]===0n)return false;}
  return M[15]+M[240]===0n;
}
const colorExp=(X,Y,P)=>{
  let c=0;
  for(const p of P){
    const K=new Map();
    for(const U of [X,Y])for(let i=0;i<4;i++){
      const r=residues(U[i],p);
      if(K.has(r)&&K.get(r)!==i)return -1;
      K.set(r,i);
    }
    c+=K.size;
  }
  return c;
};
function differentMatching(){
  const x=1n,z=67n,y=2n,w=79n;
  const a=w*w-y*y,b=x*x-z*z;
  const X=[a+x,a-x,b+y,b-y],Y=[a+z,a-z,b+w,b-w],P=[11,13];
  assert.equal(score(X),score(Y));
  assert.equal(score(X,-3),score(Y,-3));
  assert.ok(proper(X,Y));
  for(const p of P){assert.equal(modKey(X,p),modKey(Y,p));assert.equal(new Set(X.map(u=>residues(u,p))).size,4);}
  const pi=P.map(p=>Y.map(v=>X.findIndex(w=>residues(v,p)===residues(w,p))));
  assert.notDeepEqual(pi[0],pi[1]);
  for(const U of perms(X))for(const V of perms(Y))assert.equal(colorExp(U,V,P),-1);
  console.log(JSON.stringify({differentMatchingPureAndNonpure:true,P,X:X.map(String),Y:Y.map(String),score:String(score(X)),pi,permutationPairsRemoved:576}));
}
differentMatching();

function poly(X){
  let p=[1n];
  for(const x of X){
    const q=Array(p.length+1).fill(0n);
    for(let i=0;i<p.length;i++){q[i]+=p[i];q[i+1]-=x*p[i];}
    p=q;
  }
  return p;
}
function disc(X,Y){
  const x=poly(X),y=poly(Y);
  const [a,b,c,d]=x.slice(1).map((v,i)=>v-y[i+1]);
  return b*b*c*c-4n*a*c*c*c-4n*b*b*b*d-27n*a*a*d*d+18n*a*b*c*d;
}
const leg=(v,p)=>{
  const a=residues(v,p);if(a===0)return 0;
  for(let i=1;i<p;i++)if((i*i)%p===a)return 1;
  return -1;
};
function actualAverage(){
  const X=[15n,1n,12n,18n],Y=[6n,22n,4n,2n];
  assert.equal(score(X),score(Y));assert.ok(proper(X,Y));
  const A=perms(X).concat(perms(Y));
  const weighted=(U,V)=>((U[0]+2n*V[1])%2n===0n?1n:-1n)*((U[3]+V[0])%3n===0n?1n:-1n);
  const c=4n,P=[23,29];
  assert.notEqual(leg(disc(X,Y),P[0])*leg(disc(X,Y),P[1]),0);
  const objective=(U,V)=>BigInt(leg(disc(U,V),P[0])*leg(disc(U,V),P[1]))*weighted(U,V);
  let raw=0n,averageNormalized=0n,exactError=0n,exactOverlap=0,nonzeroResidueBad=0,ordGood=0;
  for(const U of A)for(const V of A){
    assert.equal(score(U),score(V));
    const v=objective(U,V), actualDistinct=new Set(U.concat(V)).size===8;
    const clean=actualDistinct&&P.every(p=>new Set(U.concat(V).map(x=>residues(x,p))).size===8);
    const k=colorExp(U,V,P), probNormalize=k<0?0n:c**BigInt(16-k);
    raw+=v;averageNormalized+=probNormalize*v;
    if(clean){assert.equal(k,16);ordGood++;}
    else{if(actualDistinct)nonzeroResidueBad++;else exactOverlap++;exactError+=(1n-probNormalize)*v;}
  }
  assert.equal(raw,averageNormalized+exactError);
  // Add a physically different finite prime bank to detect nonzero raw collisions.
  const alt=[5,7,11,13];
  let collisions=0;
  for(const p of alt) for(const U of A)for(const V of A)
    if(new Set(U.concat(V)).size===8&&new Set(U.concat(V).map(x=>residues(x,p))).size<8)collisions++;
  assert.ok(collisions>0); assert.ok(ordGood>0); assert.ok(exactOverlap>0);
  console.log(JSON.stringify({actualScore:String(score(X)),properEightDistinct:proper(X,Y),P,signDisc:P.map(p=>leg(disc(X,Y),p)),fullWeighted:String(raw),normalizedExactColorAverage:String(averageNormalized),directCollisionCorrection:String(exactError),ordGood,exactOverlap,nonzeroResidueBad,testOtherDyadPairs:collisions}));
}
actualAverage();

function endpoints(){
  const p=11,q=13,n=p*q*64,d=n+1;
  const B=Array.from({length:p},()=>Array(q).fill(0n));
  for(let x=1;x<=n;x++){const u=d*x;B[u%p][u%q]++;}
  assert.ok(B.flat().every(v=>v===64n));
  const m=Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>B.reduce((z,v)=>z+v[i]*v[j],0n)));
  const mul=(X,Y)=>X.map(U=>Y[0].map((_,i)=>U.reduce((z,v,j)=>z+v*Y[j][i],0n)));
  const c=mul(mul(m,m),m).flat().reduce((a,b)=>a+b,0n);
  const Kp=B.map(r=>r.reduce((a,b)=>a+b,0n)).reduce((a,b)=>a+b*b,0n);
  const Kpq=B.flat().reduce((a,b)=>a+b*b,0n);
  assert.equal(c,Kp*Kpq*Kpq);
  const R=113;
  const U=[...new Map(Array.from({length:R-1},(_,i)=>BigInt(i+1)).map(x=>[residues(x*x,R),x])).values()];
  const seen=new Set();
  for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){
    const X=[U[i],-U[i],U[j],-U[j]];
    assert.equal(score(X),0n);
    assert.equal(new Set(X).size,4);
    const pol=poly(X);assert.equal(pol[1],0n);assert.equal(pol[3],0n);
    seen.add(pol.map(v=>residues(v,R)).join(','));
  }
  assert.equal(seen.size,U.length*(U.length-1)/2);
  console.log(JSON.stringify({literalAP:{p,q,n,rawHeight:d*n,Kp:String(Kp),Kpq:String(Kpq),actualAlternatingPath:String(c)},irreducibleNormRayleighObstruction:{prime:R,actualSameScore:0,leadingCubicDifference:0,independentLabels:seen.size,allQuartersHaveZeroSubsum:true}}));
}
endpoints();
console.log('PASS literal residue colors align different prime permutations on actual score layers');

function matchingSuccess(){
  const P=[11,13,17],R=P.reduce((u,p)=>u*BigInt(p),1n);
  const x=1n,z=1n+R,y=2n,w=2n+2n*R;
  const a=w*w-y*y,b=x*x-z*z;
  const X=[a+x,a-x,b+y,b-y],Y=[a+z,a-z,b+w,b-w];
  assert.equal(score(X),score(Y));assert.equal(score(X,-3),score(Y,-3));assert.ok(proper(X,Y));
  for(const p of P){
    assert.equal(modKey(X,p),modKey(Y,p));
    assert.deepEqual(X.map(u=>residues(u,p)),Y.map(u=>residues(u,p)));
    assert.equal(new Set(X.map(u=>residues(u,p))).size,4);
  }
  assert.equal(colorExp(X,Y,P),12);
  console.log(JSON.stringify({genuineAlignedThreePrimeWord:true,P,R:String(R),score:String(score(X)),keptColorDenom:String(4n**12n),exactNonzeroCorrespondingChords:X.map((u,i)=>String(f(u)-f(Y[i])))}));
}
matchingSuccess();
