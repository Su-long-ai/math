'use strict';
const check=(b,label)=>{if(!b)throw Error(label)};
const mod=(x,m)=>((x%m)+m)%m;
const f=x=>x**3+2*x, df=x=>3*x*x+2;
const fc=x=>x**3-3*x, dc=x=>3*x*x-3;
const p=13,Q=p*p,A=Array.from({length:35},(_,i)=>i+1);
const E=[1,2,8,26], F=[6,14,27,34];
const S=(a,b)=>f(a)-f(b), L=([a,b,c,d],score=f)=>score(a)-score(b)-score(c)+score(d);
const t=S(E[0],E[1])-S(F[0],F[1]);
check(new Set([...E,...F]).size===8&&L(E)===L(F),"eight true original roots/level");
check(t===2535&&t%Q===0&&mod(L(E),p)!==0&&mod(S(E[0],E[1]),p)!==0,"real square-step units");
check(mod((E[0]-E[1])-(F[0]-F[1]),p)!==0&&mod((E[2]-E[3])-(F[2]-F[3]),p)!==0,"both ordinary poles live");
const labels=[
 [(x,y)=>x-y, (x,y)=>df(y)-df(x)],
 [(x,y)=>x+y, (x,y)=>df(x)+df(y)],
 [(x,y)=>x*y, (x,y)=>x*df(x)+y*df(y)],
];
const inc=(M,k)=>M.set(k,(M.get(k)||0)+1);
for(const [B,J] of labels){
  const R=new Map;
  for(const a of A)for(const b of A)if(mod(J(a,b),p))inc(R,mod(S(a,b),Q)+":"+mod(B(a,b),Q));
  check(Math.max(...R.values())<=6,"regular square-depth pair bound");
  check(mod(J(F[0],F[1]),p)!==0,"witness target regular for all pair labels");
  let n=0;for(const a of A)for(const b of A)if(mod(J(a,b),p)&&mod(S(a,b)-S(E[0],E[1]),Q)===0&&mod(B(a,b)-B(F[0],F[1]),Q)===0)n++;
  check(n>0&&n<=6,"literal complete-source label receiver");
}
let cuts=0, max=0;
for(const x of A)for(const z of A){
  let R=new Map();
  for(const y of A)for(const w of A){
    const lag=f(x)+f(y)-f(z)-f(w), K=x*x+y*y-z*z-w*w;
    if(lag===0||mod(lag,Q)!==0||!mod(2*y*df(w)-2*w*df(y),p))continue;
    inc(R,mod(K,Q));cuts++;
  }
  for(const v of R.values())max=Math.max(max,v);
}
check(cuts>0&&max<=6,"same-four separable transverse tag");
console.log("PASS: genuine regular p="+p+", t="+t+", C="+L(E)+", separable hits="+cuts+", fixed-two max="+max);

const q=11,q2=q*q;
const plus=Array.from({length:q},(_,i)=>(q+i)*q+1), minus=plus.map(x=>x-2);
const all=new Set([...plus,...minus,...plus.map(x=>-x),...minus.map(x=>-x),...Array.from({length:q},(_,i)=>i+2)]);
let count=0;
for(const a of plus)for(const d of plus)if(a!==d)for(const b of minus)for(const c of minus)if(b!==c){
  const E=[a,b,c,d],F=[-c,-a,-d,-b],t=fc(c)-fc(b);
  check(new Set([...E,...F]).size===8&&[...E,...F].every(v=>all.has(v))&&L(E,fc)===L(F,fc),"actual endpoint octets");
  check(t!==0&&mod(t,q2)===0&&mod(L(E,fc),q)!==0&&mod(fc(a)-fc(b),q)!==0,"actual nonzero endpoint p² lag");
  check([...E,...F].every(x=>mod(dc(x),q)===0)&&mod(c-b,q)===0,"explicit regular chart failures");
  count++;
}
check(count===q*q*(q-1)**2,"exact single-prime collision family size");
console.log("PASS: singular true endpoint p="+q+", n="+all.size+", "+count+" distinct physical deep octets (not regular).");

{
  const p=29,q=p*p,f=x=>x*x*x,E=[40,50,49,51],F=[3,73,2,70];
  const [a,y,A,Y]=E,[b,v,B,V]=F;
  const U=f(a)-f(y),V0=f(b)-f(v),W=f(A)-f(Y),R=f(B)-f(V),C=U-W,t=U-V0;
  const sign=x=>Math.min(mod(x,p),mod(-x,p));
  const all=[...E,...F], used=new Set(all.map(sign));
  check(all.every(x=>mod(x,p)!==0)&&used.size===8,"all physical signed residues unique");
  for(let r=1;r<=(p-1)/2;r++)if(!used.has(r))all.push(6*p+r);
  check(all.length===14&&new Set(all.map(sign)).size===14&&new Set(all.map(x=>sign(f(x)))).size===14,"positive near-linear signed-injective whole palette");
  check(C===L(F,f)&&C===-45998&&t===327990&&mod(t,q)===0&&mod(t/q,p)!==0&&W-R===t,"true pure-cubic equality, exactly v_p=2");
  const [j,r,k,s]=[a-y,A-Y,b-v,B-V], hnum=f(a)-f(A)-f(b)+f(B), N=(b-a)*(v-y)-(B-A)*(V-Y);
  check([C,U,V0,W,R,j,r,k,s,j-r,k-s,j*k-r*s,(a-b)-(A-B),(y-v)-(Y-V),hnum,N].every(x=>mod(x,p)!==0),"all actual native H-prime/I unit gates");
  console.log("PASS: pure regular signed-clean p=29; t=29²·"+(t/q)+", C="+C+", N="+N+", |A|="+all.length);
}