// Run: node experiments/check_support_near_half_two_horizontal_curls.js
"use strict";
function ok(a,msg){if(!a)throw Error(msg);}
const t=786968n;
const f=x=>x*x*x;
const m=(x,n)=>(x%n+n)%n;
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function R(a,b=1n){ok(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b;}let d=gcd(a,b);return [a/d,b/d];}
const add=(x,y)=>R(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const sub=(x,y)=>R(x[0]*y[1]-x[1]*y[0],x[1]*y[1]);
const mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
function md(q,p){let e=p-2n,r=1n,x=m(q[1],p);ok(x!==0n,"bad modular denom");while(e){if(e&1n)r=m(r*x,p);x=m(x*x,p);e>>=1n;}return m(q[0]*r,p);}
const score=(x,y)=>f(x)-f(y);
const tags=([x,y,u,v])=>[x-y,u-v,score(x,y)];
const cut=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]].map(tags);
const H=([j,k,G],[r,s,g])=>R((g-G)*(r*s-j*k),(r-j)*(s-k));
function payload(S,T){return [1,2].flatMap(a=>S[0].map((E,i)=>sub(H(E,T),H(S[a][i],T))));}
function axis(S,z,which){return [1,2].flatMap(a=>S[0].map((E,i)=>{
 const F=S[a][i], K=E[which], L=F[which];
 const g=which===1?0n:t;
 return add(R((g-E[2])*K,z-K),R((F[2]-g)*L,z-L));
}));}
const A=Array.from({length:240},(_,i)=>BigInt(i+1));
let pairs=new Map;
for(const x of A)for(const y of A)if(x!==y){
 const g=score(x,y);if(!pairs.has(g))pairs.set(g,[]);pairs.get(g).push([x,y]);
}
const rows=[];
for(const [g,P] of pairs)for(const q of (pairs.get(g-t)||[]))for(const p of P){
 const w=[...p,...q];if(new Set(w).size!==4)continue;
 const u=cut(w), j=new Set(u.map(z=>z[0])), k=new Set(u.map(z=>z[1]));
 if(j.size!==4||k.size!==4||!u.every(z=>z[0]&&z[1]&&z[2])||u[0][0]===u[0][1])continue;
 rows.push(w);
}
let refs=[];
for(const E of rows){
const C=cut(E);
if(refs.some(F=>F.some(a=>C.some(b=>a[0]===b[0]||a[1]===b[1]))))continue;
refs.push(C);if(refs.length===3)break;
}
ok(refs.length===3,"three genuine refs");
for(const S of refs){
const h=S[0][0]-S[0][1];
ok(h!==0n,"nonzero ordinary t defect");
ok(S.every(z=>z[0]-z[1]===h),"all true recuts share exact deviation");
ok(S[0][2]+S[2][2]===t&&S[1][2]+S[3][2]===t,"exact reversal, not zero-mod shortcut");
}
function rank(v,p){
 let a=v.map(r=>r.map(x=>m(x,p))),i=0;
 for(let j=0;j<a[0].length;j++){
  let piv=a.findIndex((r,k)=>k>=i&&r[j]);if(piv<0)continue;
  [a[i],a[piv]]=[a[piv],a[i]];
  const z=md(R(1n,a[i][j]),p);
  a[i]=a[i].map(x=>m(x*z,p));
  for(let k=i+1;k<a.length;k++){let c=a[k][j];a[k]=a[k].map((x,l)=>m(x-c*a[i][l],p));}
  i++;
 }
 return i;
}
for(const b of [0,1]){
 const Q=refs.flat().map(E=>{const a=E[b],g=E[2];return [1n,a,a*a,-g,-g*a,-g*a*a];});
 ok(rank(Q,1009n)===6,"no quadratic J/G or K/G interpolator in actual fixture");
}
let hits=0,checked=0,fibres=new Map;
const primes=[7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n,83n,89n,97n,101n,103n,107n,109n,113n,127n,131n,137n,139n,149n,151n,157n,163n,167n,173n,179n,181n,191n,193n,197n,199n,211n,223n,227n,229n,233n,239n];
const all=refs.flat(), maxxs=new Set;
for(const w of rows){
const T=tags(w);if(all.some(([j,k,g])=> T[0]===j||T[1]===k||T[2]===g||T[0]*T[1]===j*k))continue;
const h=payload(refs,T);const key=h.join("|");fibres.set(key,(fibres.get(key)||0)+1);maxxs.add(w[0]);
for(const q of primes)for(const b of [0,1]){
if(T[b]%q!==0n || all.some(([j,k,g])=>j%q===0n||k%q===0n||g%q===0n ||
 m(T[0]-j,q)===0n||m(T[1]-k,q)===0n))continue;
 const ax=axis(refs,T[1-b],1-b);
 ok(h.every((x,i)=>md(x,q)===md(ax[i],q)),"true gap divisor axis reduction");
 hits++;
}
checked++;
}
ok(checked>=10&&hits>=2,"nonempty exact/CRT regression");
const F=rows.find(w=>all.every(([j,k])=>tags(w)[0]!==j&&tags(w)[1]!==k));
const T=tags(F);const exact=payload(refs,T);
ok(exact.some(x=>x[0]!==0n),"actual nonzero increment vector");
// CRT coefficient guards: dead denominators of valuation at most J are never cancelled illegally.
const p=23n,q=47n,J=3n; const mod=p**(J+1n)*q**(J+1n);
function crt(a,b){const U=p**(J+1n),V=q**(J+1n);let s=0n,r=V,ss=1n,rr=U;while(rr){let Q=r/rr;[s,ss]=[ss,s-Q*ss];[r,rr]=[rr,r-Q*rr];}return a+U*m(s*(b-a),V);}
const L1=crt(1n,0n),L2=crt(0n,1n);
const r1=R(5n,q**J),r2=R(7n,p**J);
const u=add(mul(R(L1+mod*3n),r1),mul(R(L2+mod*4n),r2));
ok(md(u,p)===md(r1,p)&&md(u,q)===md(r2,q),"CRT inactive pole guards");
const sq=(u)=>mul(u,u);
function sat(a,u){const z=add(R(a*a),sq(u));return R(u[0]*z[1],u[1]*z[0]);}
const S=[1n,2n,3n,4n];
const zset=Array.from({length:9},(_,i)=>R(BigInt(i-4),2n));
let satChecks=0,circlePairs=0;
for(const a of zset)for(const b of zset)for(const c of zset)for(const d of zset){
 if(S.every(j=>eq(sub(sat(j,a),sat(j,b)),sub(sat(j,c),sat(j,d))))) {
 ok(eq(sub(a,b),sub(c,d)),"four saturation observations retain exact additive curl");
 satChecks++;
 }
}
for(const p of [23n,47n]){
 const U=Array.from({length:Number(p)},(_,i)=>BigInt(i));
 for(const a of U)for(const j of S){
  let z=sat(j,R(a));md(z,p);
  ok(md(sat(j,R(1n,p**12n)),p)===0n,"inactive literal pole saturates to zero");
 }
 for(const a of U)for(const b of U)if(a!==b)
  ok(S.some(j=>md(sat(j,R(a)),p)!==md(sat(j,R(b)),p)),"saturated vector injective");
 const V=U.map(u=>[md(R(u*u-1n,u*u+1n),p),md(R(-2n*u,u*u+1n),p)]);V.push([1n,0n]);
 const key=z=>z.join(",");
 const E=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const Neg=(z)=>[m(-z[0],p),m(-z[1],p)];
 const diff=new Map;
 ok(new Set(V.map(key)).size===V.length,"all norm circle points have different values");
 for(const a of V)for(const b of V)if(!E(a,b)){
  ok(m(a[0]**2n+a[1]**2n,p)===1n&&m(b[0]**2n+b[1]**2n,p)===1n,"norm-one list");
  const r=key([m(a[0]-b[0],p),m(a[1]-b[1],p)]);
  if(!diff.has(r)) diff.set(r,[]);
  diff.get(r).push([a,b]);circlePairs++;
 }
 for(const P of diff.values()){
  ok(P.length<=2,"circle difference cross-fibre bound");
  if(P.length===2)ok(E(P[1][0],Neg(P[0][1]))&&E(P[1][1],Neg(P[0][0])),"only antipodal reflected branch");
 }
}
console.log("OK",JSON.stringify({rows:rows.length,check:checked,axisPrimeHits:hits,maxFibre:Math.max(...fibres.values()),actualHeads:maxxs.size,satChecks,circlePairs}));
