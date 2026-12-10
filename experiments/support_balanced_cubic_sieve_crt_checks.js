'use strict';
function assert(ok,msg){if(!ok)throw Error(msg);}
const mod=(x,p)=>(x%p+p)%p;
function pow(x,k,p){let a=1;for(;k;k>>=1,x=x*x%p)if(k&1)a=a*x%p;return a;}
function grades(p){
  const r=Array.from({length:p-2},(_,j)=>j+2).find(x=>x*x*x%p===1);
  assert(r!==undefined,'missing cube root of unity');
  return Array.from({length:p},(_,n)=>n===0?-1:[1,r,r*r%p].indexOf(pow(n,(p-1)/3,p)));
}
function charBank(P,sgn){
  const T=P.map(grades);
  return x=>{let a=0;for(let j=0;j<P.length;j++){const b=T[j][mod(x,P[j])];if(b<0)return -1;a+=sgn[j]*b;}return mod(a,3);};
}
const multiply=P=>P.reduce((a,b)=>a*b,1);
function norm2(a){return a[0]**2+a[1]**2+a[2]**2-a[0]*a[1]-a[1]*a[2]-a[2]*a[0];}
function r(Q,d){const c=new Map();for(const x of Q)c.set(mod(x,d),1+(c.get(mod(x,d))||0));return [...c.values()].reduce((a,b)=>a+b*b,0);}
function autocorr(Q,P,sgn){
  const m=multiply(P),ch=charBank(P,sgn); let auto=0, formula=0;
  for(let s=0;s<m;s++){const a=[0,0,0];for(const z of Q){const c=ch(s+z);if(c>=0)a[c]++;}auto+=norm2(a);}
  for(let b=0;b<2**P.length;b++){let d=1,sign=1;for(let j=0;j<P.length;j++){if(b&(1<<j))d*=P[j];else sign=-sign;} formula+=sign*d*r(Q,d);}
  assert(auto===formula,'CRT autocorrelation mismatch');return auto;
}
const grid=(H,D)=>Array.from({length:H*H},(_,j)=>j%H+D*Math.floor(j/H));
const tests=[
  [grid(4,1087),[19,31],[1,-1]],
  [grid(4,494),[13,19],[1,1]], // one stride vanishes mod both primes
  [grid(6,8111),[19,31],[-1,1]],
  [grid(3,318),[7,13,19,31],[1,-1,-1,1]],
  [grid(4,2531),[7,13,19,31],[1,1,-1,1]],
];
const values=tests.map(([Q,P,sgn])=>autocorr(Q,P,sgn));
const Q=grid(3,318),P=[7,13,19],X=multiply(P),pairs=[[7,13],[7,19],[13,19]];
for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++){
  const ci=charBank(pairs[i],[1,-1]),cj=charBank(pairs[j],[1,-1]);
  const gradeCount=[0,0,0];for(let s=0;s<X;s++)for(const z of Q)for(const v of Q){
    const a=ci(s+z),b=cj(s+v);if(a>=0&&b>=0)gradeCount[mod(a-b,3)]++;
  }
  assert(norm2(gradeCount)===0,'two different reduced conductors must be orthogonal');
}
// Verify literal nonproper residue pairs are accepted by the exact identity.
assert(tests.some(([T,P])=>r(T,multiply(P))>T.length),'missing nonproper fixture');
console.log(JSON.stringify({tests:tests.length,crtNormNumerators:values,orthogonalDistinctPairs:3}));
// One literal high-translation, large-stride box passing the actual no-cube test.
const H=4,Qg=grid(H,1087),Pg=[19,31,37,43],mods=[];
for(let i=0;i<Pg.length;i++)for(let j=i+1;j<Pg.length;j++){
  const pp=[Pg[i],Pg[j]];
  assert(r(Qg,multiply(pp))===H*H,'expected proper large-span fixture');
  mods.push(charBank(pp,[1,-1]));
}
let witness;
for(let s=H**6;s<=2*H**6;s++){
  if(Qg.some(z=>Math.round(Math.cbrt(s+z))**3===s+z))continue;
  const norms=mods.map(ch=>{const c=[0,0,0];for(const z of Qg){const a=ch(s+z);if(a>=0)c[a]++;}return norm2(c);});
  const l2=norms.reduce((a,b)=>a+b,0);
  if(!witness||l2>witness.l2)witness={s,l2,norms};
}
assert(witness&&witness.l2>=mods.length*H*H,'no cube-free critical-span test witness');
console.log(JSON.stringify({cubeFreeCriticalSpan:witness,span:Qg.at(-1),H}));
// Direct Fourier-vs-CRT check at actual shifted coefficient numerators.
const cprod=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const conj=a=>[a[0],-a[1]];
const root=t=>[Math.cos(2*Math.PI*t),Math.sin(2*Math.PI*t)];
const unit=e=>e<0?[0,0]:root(e/3);
function gauss(ch,v,t){
  let z=[0,0];
  for(let x=0;x<v;x++){const w=cprod(unit(ch(x)),root(t*x/v));z=[z[0]+w[0],z[1]+w[1]];}
  return z;
}
for(const [p,q,d,t] of [[31,37,1087,11],[19,43,3203,17],[37,43,1087,2]]){
  const m=p*q, cp=charBank([p],[1]), cq=charBank([q],[1]);
  const cm=charBank([p,q],[1,-1]), dl=d*t-Math.round(d*t/m)*m;
  assert(cp(d)>=0&&cq(d)>=0&&cm(t)>=0&&cm(dl)>=0,'bad exact D/t local fixture');
  const actual=gauss(cm,m,-t);
  const factors=[gauss(cp,p,1),conj(gauss(cq,q,1)),unit(cp(q)),conj(unit(cq(p))),
    conj(unit(cp(dl))),unit(cq(dl)),unit(cp(d)),conj(unit(cq(d)))];
  const expect=factors.reduce(cprod,[1,0]);
  assert(Math.hypot(actual[0]-expect[0],actual[1]-expect[1])<1e-9,'CRT arc phase mismatch');
}
console.log(JSON.stringify({literalCRTGaussArcs:3}));
