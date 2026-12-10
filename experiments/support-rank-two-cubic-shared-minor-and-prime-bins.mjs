import assert from 'node:assert/strict';
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
function egcd(a,b) {
  if(!b)return [a,1n,0n];
  const [g,x,y]=egcd(b,a%b);return [g,y,x-(a/b)*y];
}
function det(matrix) {
  const m=matrix.map(L=>L.slice());let prev=1n,sign=1n;
  for(let i=0;i<m.length-1;i++){
    let p=i;while(p<m.length&&m[p][i]===0n)p++;
    if(p===m.length)return 0n;
    if(p!==i){[m[p],m[i]]=[m[i],m[p]];sign=-sign;}
    for(let j=i+1;j<m.length;j++)for(let l=i+1;l<m.length;l++){
      const y=m[j][l]*m[i][i]-m[j][i]*m[i][l];
      assert(y%prev===0n);m[j][l]=y/prev;
    }
    prev=m[i][i];
  }
  return sign*m.at(-1).at(-1);
}
const binoms=x=>[1n,x,x*(x-1n)/2n,x*(x-1n)*(x-2n)/6n];
let shared=[];
for(const [b,c] of [[17n,19n],[1000000007n,1000000009n],[10n**40n+19n,10n**40n+21n]]){
  const [g,e,w]=egcd(b,c);assert.equal(g,1n);assert.equal(b*e+c*w,1n);
  const X=[0n,1n,2n,3n,4n],u=X.map(x=>e*x**3n+(x===4n?c:0n)),
    v=X.map(x=>w*x**3n-(x===4n?b:0n));
  for(let i=0;i<X.length;i++)assert.equal(b*u[i]+c*v[i],X[i]**3n);
  const u0=u.reduce((a,b)=>a<b?a:b),v0=v.reduce((a,b)=>a<b?a:b),f0=b*u0+c*v0;
  for(let i=0;i<X.length;i++)assert.equal(f0+b*(u[i]-u0)+c*(v[i]-v0),X[i]**3n);
  const D=det(X.map((x,i)=>[...binoms(x),u[i]-u0]));
  const E=det(X.map((x,i)=>[...binoms(x),v[i]-v0]));
  assert.equal(D,c);assert.equal(E,-b);assert.equal(b*D+c*E,0n);
  assert.equal(D/c,1n);assert.equal(E/b,-1n);
  shared.push({b:String(b),c:String(c),exactNormalizedMinor:[String(D/c),String(E/b)]});
}

const f=x=>x*x*x-7n*x;
const d1=11n**4n,d2=13n**4n,d=d1*d2,off=1n;
const T=Array.from({length:12},(_,i)=>BigInt(i));
const x=T.map(t=>off+d*t),U=T;
// Use exact integral coefficients without losing the t^2 term.
const VV=T.map(t=>d*t**3n+3n*t*t),a=f(off),b0=(3n*off*off-7n)*d,c0=d*d;
for(let i=0;i<x.length;i++){
  assert.equal(x[i]%d1,1n);assert.equal(x[i]%d2,1n);
  assert.equal(f(x[i]),a+b0*U[i]+c0*VV[i]);
}
const g=gcd(b0,c0),b=b0/g,c=c0/g,Diam=T.at(-1)-T[0];
assert(c>BigInt(U.length)*Diam**6n);
let minorCount=0;
for(let a=0;a<8;a++)for(let b=a+1;b<9;b++)for(let c=b+1;c<10;c++)
  for(let d=c+1;d<11;d++)for(let e=d+1;e<12;e++) {
    const l=[a,b,c,d,e];
    assert.equal(det(l.map(i=>[...binoms(T[i]),U[i]])),0n);
    assert.equal(det(l.map(i=>[...binoms(T[i]),VV[i]])),0n);
    minorCount++;
  }
console.log(JSON.stringify({sharedMinor:shared,nonpure:{cubic:'x^3-7x',rawRoots:x.length,genuineRawScale:String(d),scaledParameterSpan:String(Diam),primitiveSteps:[String(b),String(c)],verifiedProjectedMinors:2*minorCount}}));

function prime(p) {if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;}
function box(q,H) {
  assert(prime(q)&&q%3===2&&q<H&&H<q*q);
  const W=q*(1+Math.floor(H**3/q)),vals=[];
  assert(W>=H**3&&W<H**3+q&&Number.isSafeInteger(W));
  for(let x=1;x<=H;x++){const y=x**3,u=y%q,v=(y-u)/q;assert(u+q*v===y);vals.push({x,u,v});}
  const runs=[];
  for(let p=q;p<=2*q;p++)if(prime(p)) {
    const bins=new Map();
    for(const {x,u,v} of vals) {
      const key=u+','+(v%p);
      if(!bins.has(key))bins.set(key,[]);
      bins.get(key).push(x);
    }
    const maxOcc=Math.max(...[...bins.values()].map(X=>X.length));
    if(p===q)assert.equal(bins.size,H-Math.floor(H/q)+1);
    else {
      assert(maxOcc<=3);
      assert(bins.size>=H/3);
      if(p%3===2){assert.equal(maxOcc,1);assert.equal(bins.size,H);}
      for(const X of bins.values())for(const x of X)for(const y of X){
        assert((x-y)%q===0);
        assert((x**3-y**3)%p===0);
      }
    }
    runs.push({p,bins:bins.size,maxOcc,inert:p%3===2});
  }
  assert(runs.filter(z=>z.p!==q&&z.inert).length>4);

  const small=[];
  for(let p=2;p<=Math.floor(H/q);p++)if(prime(p)) {
    const C=new Set(Array.from({length:p},(_,x)=>(x**3)%p));
    const bins=new Set();
    for(const {u,v} of vals){
      const uu=u%p,vv=v%p;
      assert(C.has((uu+q*vv)%p));
      bins.add(uu+','+vv);
    }
    assert.equal(bins.size,p*C.size);
    assert(bins.size>=p*p/3);
    small.push([p,bins.size]);
  }
  assert(small.length>4);

  return {q,H,W,smallPrimeExactBins:small,primeCount:runs.length,inertInjective:runs.filter(z=>z.p!==q&&z.inert).length,minOrdinaryBinCount:Math.min(...runs.filter(z=>z.p!==q).map(z=>z.bins)),digitPrimeBinCount:runs[0].bins};
}
console.log(JSON.stringify({genuineProperMixedRadixCubeObstruction:[box(101,3000),box(137,4700),box(197,8100)],scope:'sharp W^1/3 stock, not a counterexample to the proposed upper'}));


// True strongly proper truncated digit box: every fully supported 5-term
// raw AP has zero fourth difference in each individual integer coordinate.
{
  const q=1013,H=33000,K=19,U=Math.floor(q/K),N=H+1;
  assert(prime(q)&&q%3===2&&8*U<q);
  const stock=new Map(),byDigit=new Map(),roots=[];
  for(let x=1;x<N;x++) {
    const y=x**3,u=y%q,v=(y-u)/q;
    if(u>=U)continue;
    stock.set(x,[u,v]);byDigit.set(u,(byDigit.get(u)||0)+1);roots.push(x);
    assert(u+q*v===y);
  }
  const W=U*(1+Math.floor(H**3/q)),maxRawPerDigit=Math.max(...byDigit.values());
  assert(maxRawPerDigit<=1+Math.floor(H/q));
  const w=[1,-4,6,-4,1];
  let ap=0,varied=0;
  for(let i=0;i<roots.length;i++)for(let j=i+1;j<roots.length;j++){
    const x=roots[i],d=roots[j]-x;if(x+4*d>H)break;
    if(!stock.has(x+2*d)||!stock.has(x+3*d)||!stock.has(x+4*d))continue;
    const L=w.map((_,l)=>stock.get(x+l*d));
    for(const slot of [0,1])assert(L.reduce((s,z,i)=>s+z[slot]*w[i],0)===0);
    if(new Set(L.map(z=>z[0])).size>1)varied++;
    ap++;
  }
  assert(varied>0);
  console.log(JSON.stringify({strongProperLocalCubic:{q,H,U,m:roots.length,W,primitiveStepToDigitRatio:q/U,nonemptyDigits:byDigit.size,maxRawPerDigit,fiveTermAPs:ap,withNonconstantFirstDigit:varied,curveFibreLedger:{a_generic_univariate_D_y_slice_bound:U,max_vertical_line_bound:maxRawPerDigit}}}));
}
