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