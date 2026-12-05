"use strict";
const ok=(b,m)=>{if(!b)throw Error(m);};
const abs=x=>x<0n?-x:x;
const mod=(x,p)=>((x%p)+p)%p;
const fr=(z,k)=>{const [a,v,b,u]=z.map(BigInt);
 return {a,v,b,u,d:a+v-b-u,Q:a*a+v*v-b*b-u*u,t:a**3n+v**3n-b**3n-u**3n+k*(a+v-b-u)};};
const coef=(E,F)=>[E.Q*F.d-F.Q*E.d,E.d*F.d*(E.d-F.d)];
const N=(E,F,l)=>{const [D,C]=coef(E,F);return D+l*C;};
const bound=(M,k)=>2n*(2n*128n*(1n+M)**3n)**BigInt(k)+2n;
const X=[[4,45,7,43],[6,118,61,112]], [e,f]=X.map(x=>fr(x,0n));
const qs=[149n,197n,443n,541n,71n,131n,167n,311n];
const ls=[7n,12n,13n,15n,17n,20n,21n,23n];
const D=qs.reduce((a,b)=>a*b,1n);
const inv=(x,p)=>{let z=1n;for(let j=p-2n;j;j>>=1n,x=x*x%p)if(j&1n)z=z*x%p;return z;};
const c=mod(qs.reduce((a,p,i)=>a+ls[i]*(D/p)*inv((D/p)%p,p),0n),D);
const L=c+D*(bound(118n,4)/D+1n);
const all=X.flat().map(BigInt);
for(let i=0;i<qs.length;i++){
 const p=qs[i];
 ok(mod(L,p)===mod(ls[i],p),'large lambda retains existing real lambda residue');
 ok(mod(N(e,f,L),p)===0n,'same physical congruence');
 ok(mod(coef(e,f)[1],p)!==0n,'not a locked basepoint');
 for(const fun of [x=>x,x=>x**3n]){
  const v=all.flatMap(x=>[mod(fun(x),p),mod(-fun(x),p)]);
  ok(!v.includes(0n)&&new Set(v).size===v.length,'real signed isolation');
 }
}
ok(e.t===11339n&&e.t===f.t&&N(e,f,L)!==0n,'nonzero true level and complete projector');

const m=[100,113,127,148,173,191,214,239];
const Z=m.map(u=>[u+81,12*u,9*u+1,10*u]);
ok(new Set(Z.flat()).size===Z.flat().length,'all actual test rows disjoint');
const rows=Z.map(x=>fr(x,3276n));
ok(rows.every(e=>e.t===793520n),'one independent exact real level');
function polyprod(es){let a=[1n];for(const [D,C] of es){const b=Array(a.length+1).fill(0n);
 for(let j=0;j<a.length;j++){b[j]+=D*a[j];b[j+1]+=C*a[j];}a=b;}
 return a;
}
const pres=(a,b)=>a.every((x,i)=>x===b[i])||a.every((x,i)=>x===-b[i]);
function sameRoots(A,B){
 const g=(x,y)=>y?g(y,x%y):abs(x);
 const tags=X=>X.map(([D,C])=>{let h=g(D,C);h=C<0n?-h:h;return `${D/h}/${C/h}`;}).sort().join(',');
 return tags(A)===tags(B);
}
let seed=1909, trials=0, wins=0;
const next=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%65521%m.length;};
for(const k of [2,3,4]) {
 const K=bound(12n*239n,k);
 for(let z=0;z<13000;z++){
  const A=Array.from({length:k},()=>next()),B=Array.from({length:k},()=>next());
  if(A.some((a,i)=>a===B[i]||A[(i+1)%k]===B[i]))continue;
  const left=A.map((a,i)=>coef(rows[a],rows[B[i]]));
  const right=A.map((_,i)=>coef(rows[A[(i+1)%k]],rows[B[i]]));
  const P=left.reduce((a,[D,C])=>a*(D+K*C),1n);
  const Q=right.reduce((a,[D,C])=>a*(D+K*C),1n);
  ok(P!==0n&&Q!==0n,'no large-lambda zero');
  ok((abs(P)===abs(Q))===pres(polyprod(left),polyprod(right)),'one large evaluation is exact');
  ok((P===Q)===((P-Q)%((1n<<1279n)-1n)===0n),'one large-modulus equality exact');
  if(abs(P)===abs(Q)){wins++;ok(sameRoots(left,right),'exact live secant multisets');}
  trials++;
 }
}
console.log(JSON.stringify({t:e.t.toString(),oldRealMarks:qs.map(String),oneLargeLambda:L.toString(),tIndependent:rows[0].t.toString(),trials,wins}));

