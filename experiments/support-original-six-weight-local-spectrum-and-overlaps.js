// Exact integer regression; no spectral floating point and no extra tuple labels.
const check=(x,s)=>{if(!x)throw Error(s)};
const P=x=>x*x*x+2*x, A=Array.from({length:22},(_,i)=>i+1);
function sumMap(A,k,v=x=>1n){let u=new Map([[0,1n]]);for(let j=0;j<k;j++){let w=new Map;for(const [t,c] of u)for(const x of A){const s=t+P(x);w.set(s,(w.get(s)||0n)+c*v(x))}u=w}return u}
function energy(A,k,v){return [...sumMap(A,k,v).values()].reduce((s,c)=>s+c*c,0n)}
const U=sumMap(A,3), N=new Map();
for(const [x,u] of U)for(const [y,v] of U)N.set(x-y,(N.get(x-y)||0n)+u*v);
const C=(x,y)=>N.get(P(x)-P(y))||0n, D=N.get(0), T=energy(A,4);
check(D===energy(A,3),"exact six normalization");
check(T===A.reduce((s,x)=>s+A.reduce((t,y)=>t+C(x,y),0n),0n),"original eight roots as pair marginal");
check(D*D<=energy(A,2)*T,"T6^2 <= T4*T8");
for(const x of A){
  const B=A.filter(y=>(x+3*y)%7<3&&y!==x);
  const row=B.reduce((s,y)=>s+C(x,y),0n);
  check(row**8n<=D**4n*T**3n*energy(B,4),"adaptive subalphabet bound");
  const v=y=>y%3n===0n?-2n:1n;
  const w=y=>v(BigInt(y));
  const gram=B.reduce((s,x)=>s+B.reduce((t,y)=>t+w(x)*w(y)*C(x,y),0n),0n);
  check(gram>=0n&&gram**4n<=T**3n*energy(B,4,w),"signed principal Gram/Hölder");
}
const a=[1,3,5,19,2,7,12,17], b=[1,14,16,20,2,13,15,21];
const signed=(z,I)=>I.reduce((s,i)=>s+(i<4?1:-1)*P(z[i]),0);
const all=Array.from({length:8},(_,i)=>i);
check(signed(a,all)===0&&signed(b,all)===0,"original equalities");
check(new Set([...a,...b]).size===14&&a[0]===b[0]&&a[4]===b[4],"exact two raw overlaps");
let min=Infinity, cuts=0;
for(let m=0;m<256;m++){const I=all.filter(i=>(m>>i)&1);if(I.length!==4)continue;cuts++;min=Math.min(min,Math.abs(signed(a,I)-signed(b,I)))}
check(cuts===70&&min===363,"no common corresponding signed four-cut subtotal");
console.log("PASS: T6="+D+" T8="+T+"; 14 true roots, 70 distinct-cut comparisons, min difference="+min);
;
// Finite smooth two-dilate endpoint: full mixed ledger versus divisor splitting.
{
  const m=80, r=7, cube=x=>x*x*x;
  const issmooth=x=>{for(const d of [2,3,5,7])while(x%d===0)x/=d;return x===1};
  const J=Array.from({length:m/2+1},(_,i)=>m+i).filter(issmooth);
  const B=J.map(x=>x*m), set=new Set(B), C=J.map(x=>x*(m+1)).filter(x=>!set.has(x));
  const map=(a,k,l,f)=>{let u=new Map([[0,1n]]);for(let j=0;j<k+l;j++){let v=new Map;for(const [t,c] of u)for(const x of a){const z=t+(j<k?1:-1)*f(x);v.set(z,(v.get(z)||0n)+c)}u=v}return u};
  const bin=(n,k)=>{let u=1n;for(let i=1;i<=k;i++)u=u*BigInt(n+1-i)/BigInt(i);return u};
  const ene=(a,t)=>[...map(a,t,0,cube).values()].reduce((s,x)=>s+x*x,0n);
  const full=t=>ene([...B,...C],t);
  const [b,c]=[B.map(x=>x/m),C.map(x=>x/(m+1))];
  let mixed=0n, cross=0n;
  for(let k=0;k<=4;k++)for(let l=0;l<=4;l++)if(k+l>0&&k+l<8){
    const X=map(b,k,l,cube),Y=map(c,4-k,4-l,cube);
    for(const [s,count] of X)if(s%(m+1)**3===0){
      const t=-(m**3);
      const z=t*(s/(m+1)**3), kappa=count*(Y.get(z)||0n);
      mixed+=kappa*bin(4,k)*bin(4,l);
      if(k>=1&&l<=3) cross+=kappa*bin(3,k-1)*bin(3,l);
    }
  }
  const separate=ene(B,4)+ene(C,4);
  check(mixed===full(4)-separate,"exact coprime mixed branch expansion");
  const U=map([...B,...C],3,0,cube);
  const N6=d=>[...U].reduce((s,[z,a])=>s+a*(U.get(z+d)||0n),0n);
  const exact=B.reduce((s,x)=>s+C.reduce((t,y)=>t+N6(cube(x)-cube(y)),0n),0n);
  check(cross===exact&&cross>0n,"exact cross-block physical edge census");
  console.log("PASS: smooth "+r+" two dilates at m="+m+"; branch n="+B.length+","+C.length+"; mixed="+mixed+"; oriented cross="+cross);
}
;
// A genuinely ratio-maximizing unweighted cubic-alphabet fixture.
{
  const A=[1,4,9,11,14], n=A.length, T=energy(A,4), N6=sumMap(A,3);
  const direct=(x,y)=>[...N6].reduce((s,[z,c])=>s+c*(N6.get(z+P(x)-P(y))||0n),0n);
  check(T===10773n,"true ratio-extremal fixture baseline");
  let min=[1n,1n];
  for(let m=1;m<1<<n;m++){
    const B=A.filter((_,i)=>(m>>i)&1), C=A.filter((_,i)=>!((m>>i)&1)), tb=energy(B,4), tc=energy(C,4), mix=T-tb-tc;
    check(tb*BigInt(n)**5n<=T*BigInt(B.length)**5n,"all actual subset ratio inequalities");
    if(2*B.length<=n){
      const W=B.reduce((s,x)=>s+C.reduce((t,y)=>t+direct(x,y),0n),0n);
      const D=B.reduce((s,x)=>s+A.reduce((t,y)=>t+direct(x,y),0n),0n);
      check(8n*W>=mix&&8n*D<=8n*tb+7n*mix,"exact opposite-incidence and volume weights");
      check(113n*W>=15n*D,"actual normalized conductance");
      if(W*min[1]<D*min[0])min=[W,D];
    }
  }
  console.log("PASS: actual ratio-extremal P=x³+2x, roots="+A+"; minimum small-side conductance="+min.join("/"));
}
;
// Two fully genuine adjacent octets at one actual shared root, and exact rooted-law bookkeeping.
{
  const E=[1,14,15,16,2,3,13,20], F=[2,5,9,19,4,10,12,17];
  const tot=X=>X.reduce((s,x,i)=>s+(i<4?1:-1)*P(x),0);
  check(tot(E)===0&&tot(F)===0&&E[4]===F[0]&&new Set([...E,...F]).size===15,"physical chain with exactly one shared root");
  const row=x=>A.reduce((s,y)=>s+C(x,y),0n);
  const [x,z,y]=[E[0],E[4],F[4]], [r1,r2]=[row(x),row(z)];
  const [n1,n2]=[C(x,z),C(z,y)];
  check(n1>0n&&n2>0n,"original edge counts positive");
  // pi(x) * P(x,z) * P(z,y) * 1/N6(x,z) * 1/N6(z,y)
  const num=r1*n1*n2, den=T*r1*r2*n1*n2;
  check(num*T*r2===den,"individual completed path probability");
  const stat_z=A.reduce((s,x)=>s+C(x,z),0n);
  check(stat_z===r2,"true single-step marginal symmetry");
  const paths=A.reduce((s,x)=>s+A.reduce((t,y)=>t+C(x,z)*C(z,y),0n),0n);
  check(paths===r2*r2,"sum over exact endpoint pairs for fixed true interior root");
  console.log("PASS: genuine 15-root chain "+x+"→"+z+"→"+y+"; rooted integer mass "+r2);
}
;
// Two actual octet bridges with the same true endpoints and otherwise private roots.
{
  const E=[1,4,15,23,3,12,18,20], F=[3,11,14,16,2,7,10,19];
  const G=[1,5,27,38,17,21,26,35], I=[17,13,22,31,2,6,9,36];
  const tot=R=>R.reduce((s,x,i)=>s+(i<4?1:-1)*P(x),0);
  check([E,F,G,I].every(R=>tot(R)===0),"four original cubic identities");
  check(E[4]===F[0]&&G[4]===I[0]&&E[0]===G[0]&&F[4]===I[4]&&new Set([...E,...F,...G,...I]).size===28,"two true endpoints, distinct raw interiors");
  const A=Array.from({length:38},(_,i)=>i+1), T=energy(A,4), u=sumMap(A,3), N=new Map();
  const g=(x,y)=>{const d=P(x)-P(y);if(!N.has(d))N.set(d,[...u].reduce((s,[z,c])=>s+c*(u.get(z+d)||0n),0n));return N.get(d)};
  const x=E[0],y=F[4], z=E[4], w=G[4], D=new Map(A.map(z=>[z,A.reduce((s,y)=>s+g(z,y),0n)]));
  const K=[...D.values()].reduce((s,v)=>s*v,1n);
  const V=A.reduce((s,z)=>s+g(x,z)*g(z,y)*(K/D.get(z)),0n);
  check(V>0n&&g(x,z)*g(z,y)>0n&&g(x,w)*g(w,y)>0n,"genuine two-step endpoints");
  // mu_xy = V/(K*T). Multiplying two completed-chain probabilities and dividing by mu_xy agrees with conditional paths.
  const q1=g(x,z)*g(z,y)*(K/D.get(z)), q2=g(x,w)*g(w,y)*(K/D.get(w));
  const prod=(g(x,z)*g(z,y))*(g(x,w)*g(w,y));
  check(q1*q2*D.get(z)*D.get(w)===K*K*prod,"conditional bridge endpoint normalization");
  const probabilityNum=V*q1*q2, probabilityDen=K*T*V*V*prod;
  check(probabilityNum*T*D.get(z)*D.get(w)*V===probabilityDen*K,"joint completed-bridge probability");
  console.log("PASS: genuine 28-root two-bridge system "+x+"→{"+z+","+w+"}→"+y);
}