'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const ir=n=>Array.from({length:n},(_,i)=>i+1);
const add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const cube=x=>x*x*x;
const eps=1e-9;
function conv(a,b){
  const out=new Map();
  for(const [x,v] of a)for(const [y,w] of b)add(out,x+y,v*w);
  return out;
}
function hist(a){const m=new Map();for(const v of a)add(m,v);return m;}
const energy=m=>[...m.values()].reduce((s,v)=>s+v*v,0);
const rev=m=>new Map([...m].map(([x,w])=>[-x,w]));
const mom=(scores,m)=>{const H=hist(scores),S=conv(H,H);return energy(m===2?S:conv(S,S));};
const fourth=scores=>{const H=hist(scores),P=conv(H,H);return conv(P,rev(P));};
function mixed(f,g){
  let total=0;const aliases=[];
  for(const [t,a] of f)if(g.has(t)){total+=a*g.get(t);if(t)aliases.push(t);}
  return {total,aliases};
}
function inspectCoreGroup(name,cores){
  const roots=cores.flat();assert.equal(new Set(roots).size,roots.length);
  let sumCore=0,sumMixed4=0,aliasTotal=0;
  const flags={dominant:0,spread:0},pairs=[];
  const K=cores.length;
  const X=cores.map(A=>A.map(cube));
  const F=X.map(s=>fourth(s));
  for(let i=0;i<K;i++)sumCore+=mom(X[i],4);
  for(let i=0;i<K;i++)for(let j=i+1;j<K;j++){
    const a=mixed(F[i],F[j]);
    // Independent complete 4-slot range on the joint sum side.
    const h=conv(hist(X[i]),hist(X[j]));
    assert.equal(a.total,energy(conv(h,h)));
    sumMixed4+=2*a.total**.25;
    aliasTotal+=a.aliases.length;
    pairs.push({i,j,aliases:a.aliases.length,mixed:a.total,diagonal:F[i].get(0)*F[j].get(0)});
  }
  const whole=mom(roots.map(cube),4);
  assert(whole<=256*sumCore+16*sumMixed4**4+.001);
  // Pointwise split checked on the actual signals, without phase changes.
  for(let a=0;a<997;a++){
    const theta=a/997;
    let rr=0,ii=0;
    const w=X.map(s=>{
      let r=0,i=0;
      for(const y of s){
        const t=2*Math.PI*((a*(y%997))%997)/997;
        r+=Math.cos(t);i+=Math.sin(t);
      }
      rr+=r;ii+=i;
      return Math.hypot(r,i);
    });
    const v=Math.hypot(rr,ii);
    if(Math.max(...w)>=v/2){flags.dominant++;assert(v**8<=256*w.reduce((s,t)=>s+t**8,0)+eps);}
    else {
      flags.spread++;
      const q=w.reduce((s,t)=>s+t,0)**2-w.reduce((s,t)=>s+t*t,0);
      assert(v*v<=2*q+eps);
    }
  }
  assert(flags.dominant>0&&flags.spread>0);
  console.log(JSON.stringify({name,n:roots.length,k:K,whole,sumCore,sumMixed4,aliasTotal,flags,pairs}));
  return {pairs,aliasTotal};
}
const scales=[132,156,204,228], ms=[7,5,6,7];
const literal=scales.map((d,i)=>ir(ms[i]).map(x=>x*d));
const litResult=inspectCoreGroup('noncoprime literal disjoint scales',literal);
for(let i=0;i<scales.length;i++)for(let j=i+1;j<scales.length;j++){
  const g=gcd(scales[i],scales[j]), a=scales[i]/g,b=scales[j]/g;
  assert(b>ms[i]||a>ms[j]);
  assert(litResult.pairs.find(x=>x.i===i&&x.j===j).aliases<=2);
}
assert.equal(litResult.aliasTotal,0);
const truncated=[ir(12).map(x=>2*x),ir(12).map(x=>2*(x+12)),ir(5).map(x=>137*x)];
const cut=inspectCoreGroup('true disjoint roots but one nonorthogonal shifted pair',truncated);
assert(cut.pairs[0].aliases>0);
assert.equal(cut.pairs.slice(1).reduce((s,x)=>s+x.aliases,0),0);

let boundary=null;
const cache=new Map();
function get4(m){
  if(!cache.has(m))cache.set(m, fourth(ir(m).map(cube)));
  return cache.get(m);
}
outer: for(let mi=3;mi<=35;mi++)for(let b=mi+1;b<1.26*mi;b++){
  if(!get4(mi).has(cube(b)))continue;
  for(let a=2;a<=12;a++)if(gcd(a,b)===1){
    for(let mj=3;mj<=22;mj++)if(get4(mj).has(cube(a))){
      const g=15, A=ir(mi).map(x=>a*g*x),B=ir(mj).map(x=>b*g*x);
      assert.equal(new Set([...A,...B]).size,mi+mj);
      const u=mixed(fourth(A.map(cube)),fourth(B.map(cube)));
      assert.equal(u.aliases.length,2);
      boundary={a,b,mi,mj,g,...u};break outer;
    }
  }
}
console.log(JSON.stringify({literalPossibleNonzeroBoundaryAlias:boundary}));


function defects4(B){
  const S=[];
  for(const a of B)for(const b of B)S.push([cube(a)+cube(b),a+b]);
  const Q=[];
  for(const a of S)for(const b of S)Q.push([a[0]-b[0],a[1]-b[1]]);
  return Q;
}
function checkNonpureShortMix(){
  const p=11,q=13,kappa=-5,m=(q**3-1)/2,n=(p**3-1)/2;
  // Two genuine V=0 defects with equal nonzero score: U_i=-6q^3,U_j=-6p^3.
  const X=[m-2,m-1,m,m+1,m+2,m+3],Y=[n-1,n,n+1,n+2];
  assert(p>Math.max(...Y)-Math.min(...Y));
  assert(p*p>4*Math.abs(kappa)*(Math.max(...X)-Math.min(...X)));
  assert.equal(new Set([...X.map(x=>p*x),...Y.map(y=>q*y)]).size,X.length+Y.length);
  const f=z=>cube(z)+kappa*z;
  const F=fourth(X.map(x=>f(p*x))), G=fourth(Y.map(y=>f(q*y)));
  const h=mixed(F,G);
  assert(h.aliases.includes(6*p**3*q**3)&&h.aliases.includes(-6*p**3*q**3));
  const W=new Map();
  for(const [u,v] of defects4(X)){
    const s=p*(p*p*u+kappa*v);
    if(s===0)continue;
    const label=JSON.stringify([u,v]);if(W.has(s))assert.equal(W.get(s),label);
    W.set(s,label);
  }
  const r=defects4(Y).filter(([u,v])=>(q*(q*q*u+kappa*v))%p===0).length;
  assert(r<=3*Y.length**3);
  const mixedSums=conv(hist(X.map(x=>f(p*x))),hist(Y.map(y=>f(q*y))));
  assert.equal(h.total,energy(conv(mixedSums,mixedSums)));
  console.log(JSON.stringify({name:'nonpure translated private-prime cores',p,q,kappa,X,Y,congruentFourth:r,matchedNonzero:h.total-F.get(0)*G.get(0),...h}));
}
checkNonpureShortMix();


function checkAffinePrivatePrime(){
  const p=17,q=19,a=292,b=231,H=3,D=[-1,0,1,2], l=5;
  const f=x=>cube(x)+x*x-2*x;
  const der=x=>3*x*x+2*x-2;
  const X=D.map(x=>a+p*x),Y=D.map(y=>b+q*y);
  assert(p>4*H&&q>4*H);
  assert(der(a)%p&&der(b)%q&&a%p&&b%q);
  assert.equal(new Set([...X,...Y]).size,X.length+Y.length);
  const F=fourth(X.map(f)),G=fourth(Y.map(f)),h=mixed(F,G);
  const witness=2*(p*q)**2*l;
  assert(h.aliases.includes(witness)&&h.aliases.includes(-witness));
  for(const [A,step,base] of [[X,p,a],[Y,q,b]]){
    const W=new Map();
    for(let u=0;u<A.length;u++)for(let v=0;v<A.length;v++)
      for(let s=0;s<A.length;s++)for(let t=0;t<A.length;t++){
        const eta=f(A[u])+f(A[v])-f(A[s])-f(A[t]),V=D[u]+D[v]-D[s]-D[t];
        assert.equal(Math.abs(eta%step),0);
        assert.equal(Math.abs((eta/step-der(base)*V)%step),0);
        if(eta!==0){if(W.has(eta))assert.equal(W.get(eta),V);W.set(eta,V);}
      }
  }
  let modJ=0;
  for(const x of Y)for(const y of Y)for(const u of Y)for(const v of Y)
    if((f(x)+f(y)-f(u)-f(v))%p===0)modJ++;
  assert(modJ<=3*Y.length**3);
  console.log(JSON.stringify({name:'affine nonzero-residue private-prime cores',p,q,a,b,X,Y,witness,modJ,...h}));
}
checkAffinePrivatePrime();

function choose(n,k){
  if(k<0||k>n)return 0;
  let r=1;
  for(let i=1;i<=k;i++)r=r*(n-i+1)/i;
  return r;
}
function bits(x){let r=0;while(x){r++;x&=x-1;}return r;}
function testSample(name,f,sizes,base){
  // Fixed physical dictionary with genuine repeated divisors across charts.
  const starts=[5,6,7,8,9,10,11,12], length=starts.length,k=6;
  const D=starts.map((x,i)=>base[i].map(y=>x*y));
  const L=D.flatMap((raw,i)=>raw.map(x=>({score:f(x),mask:1<<i})));
  const combos=new Map();
  for(const a of L)for(const b of L){
    const s=a.score+b.score;
    if(!combos.has(s))combos.set(s,new Map());
    add(combos.get(s),a.mask|b.mask);
  }
  const groups=new Map();
  for(const [u,A] of combos)for(const [v,B] of combos){
    if(!groups.has(u+v))groups.set(u+v,new Map());
    const h=groups.get(u+v);
    for(const [x,rx] of A)for(const [y,ry] of B)add(h,x|y,rx*ry);
  }
  const labelled=Array(length+1).fill(0);
  for(const H of groups.values())for(const [x,s] of H)for(const [y,t] of H)labelled[bits(x|y)]+=s*t;
  let totalLabelled=0,totalPhysical=0,count=0,minPhysical=Infinity,maxPhysical=0;
  for(let mask=0;mask<(1<<length);mask++)if(bits(mask)===k){
    const mul=D.filter((_,j)=>mask&(1<<j)).flat();
    const A=[...new Set(mul)];
    const actual=mom(A.map(f),4), label=mom(mul.map(f),4);
    assert(actual<=label);
    count++;totalLabelled+=label;totalPhysical+=actual;
    minPhysical=Math.min(minPhysical,A.length);maxPhysical=Math.max(maxPhysical,A.length);
  }
  assert.equal(count,choose(length,k));
  const derived=labelled.reduce((s,v,i)=>s+v*choose(length-i,k-i),0);
  assert.equal(derived,totalLabelled);
  assert(labelled[6]>0&&labelled[7]>0);
  assert(totalPhysical<totalLabelled);
  console.log(JSON.stringify({name,pool:length,draw:k,sizes,count,labelled,totalLabelled,totalPhysical,minPhysical,maxPhysical}));
}
testSample('pure uniform full cores',cube,ir(8).map(()=>3),ir(8).map(()=>[1,2,3]));
const sparseMasks=[[1,2,3],[1,3],[1,2,3],[2,3],[1,2,3],[1,2,3],[1,2],[1,2,3]];
testSample('nonpure fixed dense core subsets',x=>x**3+2*x*x-x,sparseMasks.map(x=>x.length),sparseMasks);
console.log('PASS: physical disjoint many-core mixed moments, exact overlap lcms, and complete hypergeometric eight-tuple count.');
