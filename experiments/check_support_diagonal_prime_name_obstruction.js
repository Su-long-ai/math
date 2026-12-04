// Exact arithmetic check of the fixed-diagonal prime-name obstruction.
// The finite fixture certifies the physical chart, not the asymptotic counts.
const assert = require('node:assert/strict');
const slope = [243n, 1600n, 484n, 1587n];
const offset = [0n, -6356119n, -2589340n, -6219840n];
const R = u => slope.map((a,j) => a*u + offset[j]);
const F = x => x*x*x;
const P = [[0,2],[4,6],[5,7],[1,3]];
const base = 20000n;
const I = u => { const r=R(u); return F(r[0])-F(r[2]); };
const H = u => { const r=R(u); return F(r[1])-F(r[3]); };
const G=I(base), J=H(base), K=G+J;
const mod = (x,p) => (x%p+p)%p;
function privateAt(rows,p,f) {
  const vals=rows.map(x=>mod(f(x),p));
  return vals.every(x=>x!==0n) && new Set(vals.flatMap(x=>[x,mod(-x,p)])).size===2*rows.length;
}
function chordIsolated(own, ambient, q) {
  const S=ambient.map(F);
  for (const [i,j] of P) {
    const g=F(own[i])-F(own[j]);
    for (let k=0;k<S.length;k++) for (let l=0;l<S.length;l++) if(k!==l) {
      const g2=S[k]-S[l];
      if(g2!==g && mod(g-g2,q)===0n) return false;
    }
  }
  return true;
}
const p0=229n, u0=69n, w0=118n;
const x0=R(base).concat(R(u0)), y0=R(base).concat(R(w0));
assert.equal(mod(G-I(u0),p0),0n);
assert.equal(mod(G-H(w0),p0),0n);
assert.notEqual(u0,mod(base,p0));
assert.notEqual(mod(G-J,p0),0n);
for(const a of [x0,y0])assert(privateAt(a,p0,x=>x)&&privateAt(a,p0,F));
let exclusions=0;
for(const [i,j] of P)for(let k=0;k<8;k++)for(let l=0;l<8;l++)if(k!==l&&(i!==k||j!==l)){
 const distinct=a=>mod(F(a[i])-F(a[j])-F(a[k])+F(a[l]),p0)!==0n;
 assert(distinct(x0)||distinct(y0));exclusions++;
}
assert.equal(exclusions,220);
const [a,,c]=slope,[e,,g]=offset;
const A=a**3n-c**3n,B=3n*(a*a*e-c*c*g),C=3n*(a*e*e-c*g*g);
const s=12n;
assert.equal(mod(3n*A*s+B,p0),0n);
const lin=mod(3n*A*s*s+2n*B*s+C,p0),ks=mod(2n*I(s)-K,p0);
assert.deepEqual([mod(A,p0),lin,ks,mod(27n*A*ks*ks+16n*lin**3n,p0)],[53n,165n,69n,72n]);
for (let u=-10n;u<=10n;u++) assert.equal(I(u)+H(u),K);
const used=new Set;
function inv(x,p) {let a=mod(x,p),b=p,s1=1n,s2=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[s1,s2]=[s2,s1-q*s2];}assert.equal(a,1n);return mod(s1,p);}
function candidates(p,isT){
 const out=[];
 if (mod(G-J,p)===0n) return out;
 for(let u=0n;u<p;u++){
   if (isT && u===mod(base,p)) continue;
   if(mod(G-(isT?I(u):H(u)),p)!==0n)continue;
   const a=R(base).concat(R(u));
   if(privateAt(a,p,x=>x)&&privateAt(a,p,F)) out.push(u);
 }
 return out;
}
function primes(a,b){
 const out=[];
 outer:for(let n=a;n<=b;n++){
  for(let d=2;d*d<=n;d++)if(n%d===0)continue outer;
  if(n>=2)out.push(BigInt(n));
 }
 return out;
}
const ps=primes(2003,2400).map(p=>[p,candidates(p,true)]).filter(([p,rr])=>rr.length);
const qs=primes(2800,3400).map(q=>[q,candidates(q,false)]).filter(([q,rr])=>rr.length);
const records=[];
let totalFailures=0;
outer: for (const [p,pr] of ps) {
 for(const [q,qr] of qs){
  if (used.has(q)) continue;
  for(const up of pr)for(const uq of qr){
   let u=up+p*mod((uq-up)*inv(p,q),q);
   if(u<=base)u+=p*q;
   if(u===base)continue;
   const rec={p,q,u,a:R(base).concat(R(u))};
   const all=records.concat(rec);
   const ambient=R(base).concat(all.flatMap(r=>R(r.u)));
   if(new Set(ambient).size!==ambient.length)continue;
   const good=all.every(r=>[r.p,r.q].every(z=>
       r.a.every(x=>ambient.every(y=>x===y||(mod(x-y,z)!==0n&&mod(x+y,z)!==0n&&
           mod(F(x)-F(y),z)!==0n&&mod(F(x)+F(y),z)!==0n))))&&chordIsolated(r.a,ambient,r.p*r.q));
   if(!good){totalFailures++;continue;}
   records.push(rec);used.add(q);
   if(records.length===12)break outer;
   continue outer;
  }
 }
}
assert.equal(records.length,12);
for(const {p,q,u} of records){
 const t=G-I(u),h=G-H(u);
 assert(I(u)+H(u)===G+J&&t!==0n&&h!==0n);
 assert(t%p===0n&&h%p!==0n&&h%q===0n&&t%q!==0n);
}
const max = R(base).concat(records.flatMap(r=>R(r.u))).reduce((x,y)=>x>y?x:y);
console.log(JSON.stringify({certificate:{p:"229",uAtP:"69",uAtQ:"118",checks:exclusions},
 ambientRoots:4*(1+records.length),maxRoot:String(max),failedCandidateLeaves:totalFailures,
 G:String(G),J:String(J),records:records.map(({p,q,u})=>[p,q,u].map(String))}));
