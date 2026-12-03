
"use strict";
// Run: node experiments/check_support_anchored_flat_exact_crt_cycle.js
const p=101n,q=107n,P=p*q;
const mod=(a,m)=>(a%m+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const assert=(v,s)=>{if(!v)throw Error(s);};
const inv=(a,m)=>{for(let u=1n;u<m;u++)if(mod(a*u,m)===1n)return u;throw Error("nonunit");};
const crt=(a,b)=>a+p*mod((b-a)*inv(p,q),q);
function frac(a,b=1n) {assert(b,"zero denominator"); const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g];}
const add=([a,b],[c,d])=>frac(a*d+b*c,b*d), neg=([a,b])=>[-a,b];
const sub=(a,b)=>add(a,neg(b)), mul=([a,b],[c,d])=>frac(a*c,b*d);
const div=([a,b],[c,d])=>frac(a*d,b*c), sq=a=>mul(a,a);
const eq=([a,b],[c,d])=>a===c&&b===d;
const residue=([a,b],m)=>mod(a*inv(mod(b,m),m),m);
const n2=frac(2n);
const f=(x)=>mul(x,mul(x,x)), S=([x,y])=>add(f(x),f(y));
const mid=(x,y)=>div(add(x,y),n2), half=(x,y)=>div(sub(x,y),n2);

function sum(xs){return xs.reduce(add,frac(0n));}
function dot(xs,ys){return sum(xs.map((x,i)=>mul(x,ys[i])));}
const D=[12n,1n,-9n,-10n].map(z=>frac(z));
function involute(zz,K){
 const den=dot(zz,K.map(sq));
 for(const m of [p,q])assert(residue(den,m),"Fermat secant unit");
 const t=neg(div(dot(zz.map(sq),K),den));
 return zz.map((z,i)=>add(z,mul(t,K[i])));
}
const Wden=P*10n**9n+1n, wcrt=crt(16n,3n);
const Wtarget=-1730062036858501n*Wden/10n**15n;
const w=frac(Wtarget+mod(wcrt-Wtarget,P),Wden);
const direction=[frac(1n),sub(frac(-144n),mul(frac(81n),w)),w,frac(0n)];
assert(eq(dot(D.map(sq),direction),frac(0n)),"tangent direction");
const ell=div(mul(frac(-3n),dot(D,direction.map(sq))),sum(direction.map(f)));
const E=D.map((x,i)=>add(x,mul(ell,direction[i])));
assert(eq(sum(D.map(f)),frac(0n))&&eq(sum(E.map(f)),frac(0n)),"Fermat directions");
const seedsP=[3n,4n,5n,6n], seedsQ=[31n,86n,62n,65n];
const wantQ=[51n,87n,102n,67n], cst=[1n,1n,2n,2n];
const basePair=[frac(1n),frac(2n)], T=S(basePair);
const split=seedsP.map((xp,i)=>{
 const x0=frac(crt(xp,seedsQ[i])), c=frac(cst[i]);
 const tmp=involute(involute([x0,c,neg(x0),neg(c)],D),E);
 assert(eq(sum(tmp.map(f)),frac(0n))&&tmp[1][0]>0n,"exact Fermat surface and positive normalization");
 const sc=div(c,tmp[1]),[x,_,negG,negH]=tmp.map(u=>mul(sc,u)),g=neg(negG),h=neg(negH);
 assert([x,g,h].every(a=>a[0]>0n),"positive exact splits");
 assert(eq(add(f(x),f(c)),add(f(g),f(h))),"exact split identity");
 assert(residue(x,p)===xp&&residue(g,p)===xp&&residue(h,p)===cst[i],"p split");
 assert(residue(x,q)===wantQ[i]&&residue(g,q)===cst[i]&&residue(h,q)===wantQ[i],"q split");
 return {x,g,h};
});
const ij=[[0,2],[0,3],[1,2],[1,3]];
const row=ij.map(([i,j])=>[split[i].g,split[j].g]), col=ij.map(([i,j])=>[split[i].h,split[j].h]);
const int=ij.map(([i,j])=>[split[i].x,split[j].x]);
const alt=xs=>add(sub(xs[0],xs[1]),sub(xs[3],xs[2]));
assert(eq(alt(row.map(S)),frac(0n))&&eq(alt(col.map(S)),frac(0n)),"exact real flatness by private vertex potentials");
for(let i=0;i<4;i++)assert(eq(add(S(row[i]),S(col[i])),add(T,S(int[i]))),"original exact cube total");
function field(m) {
 const md=x=>mod(x,m), ii=x=>inv(md(x),m), cb=(a,b)=>md(a**3n+b**3n);
 function addP(A,B){
  if(!A)return B;if(!B)return A;
  const [x,y]=A,[u,v]=B;let dx,dy,t;
  if(x===u&&y===v){
   dx=md(y*y);dy=md(-x*x);const d=cb(dx,dy);if(!d)return null;
   t=md(-3n*(x*dx*dx+y*dy*dy)*ii(d));
  } else {
   dx=md(u-x);dy=md(v-y);const d=cb(dx,dy);if(!d)return null;
   t=md(3n*(x*x*dx+y*y*dy)*ii(d));
  }
  return [md(y+t*dy),md(x+t*dx)];
 }
 function multiples(A) {
  const seq=[null,A],s=cb(...A);assert(s,"smooth Fermat reduction");
  for(let j=2n;j<=m+1n;j++){
   const B=addP(seq[seq.length-1],A);seq.push(B);
   if(!B){assert((m+1n)%j===0n,"order divides group cardinal");return seq;}
   assert(cb(...B)===s,"finite-field secant stays on the same curve");
  }
  throw Error("no group order in range");
 }
 return {md,cb,multiples};
}
const K=[2,4,5,5,8,8,7,14];
const ord=[],rpts={};
for(const prime of [p,q]){
 const C=field(prime),r=z=>residue(z,prime),rr=xs=>xs.map(r), rootres=rr([...basePair,...split.map(a=>a.x)]);
 assert(new Set([T,...int.map(S)].map(r)).size===5,"four strict doubly rainbow edge scores");
 rpts[prime]=[];
 for(let i=0;i<8;i++){
  const pts=(i%2===0?row:col)[i>>1], seq=C.multiples(rr(pts)),n=seq.length-1,R=seq[K[i]%n];
  assert(R&&C.cb(...R)===r(S(pts)),"chosen multiple preserves group-arm score and is finite");
  rootres.push(...R);rpts[prime].push(R);
  if(!ord[i])ord[i]=[];
  ord[i].push(n);
 }
 const raws=rootres.flatMap(a=>[a,mod(-a,prime)]);
 assert(rootres.length===22&&new Set(raws).size===44&&!raws.includes(0n),"global sign-clean roots and cube scores");
 for(let i=0;i<4;i++){
  const [A,B]=rpts[prime].slice(2*i,2*i+2),I=rr(int[i]);
  assert(C.md(A[0]+A[1]+B[0]+B[1]-3n-I[0]-I[1]),"ordinary off-diagonal");
  const a=C.cb(...A),b=C.cb(...B),v=C.cb(...I);
  assert(C.md(a+b-9n-v)===0n,"CRT chart carries");
  assert(prime===p?(a===v&&b===9n):(a===9n&&b===v),"correct two native score axes");
 }
}
assert(ord.every(a=>a.some(v=>6%v!==0)),"all eight rational arm points nontorsion via good reduction");
console.log(JSON.stringify({p:String(p),q:String(q),exactCoreSplit:4,exactArmVoltage:"0",ord,ordinaryOffDiagonalAtBothPrimes:4,positiveArmLifts:"real connected elliptic density in prescribed congruence classes (proved in note)"}));
