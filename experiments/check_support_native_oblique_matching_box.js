'use strict';
// Node.js; no packages. Exact determinant / affine depression, and rank-one finite fields.
const assert = require('node:assert/strict');
const mons = [];
for (let d = 0; d <= 3; d++) for (let i = d; i >= 0; i--) mons.push([i,d-i]);
const pos = (i,j) => mons.findIndex(([a,b]) => i===a && j===b);
const zero = () => mons.map(() => 0n);
const poly = (...xs) => xs.concat(zero()).slice(0,10);
const plus = (A,B) => A.map((a,i) => a+B[i]);
const mul = (A,B) => {
  const C = zero();
  for (let i=0;i<10;i++) if (A[i]) for (let j=0;j<10;j++) if (B[j]) {
    const k=pos(mons[i][0]+mons[j][0],mons[i][1]+mons[j][1]);
    if (k>=0) C[k]+=A[i]*B[j];
  }
  return C;
};
const power = (A,n) => { let B=poly(1n); while(n--) B=mul(A,B); return B; };
const mult = (s,A) => A.map(a => s*a);
const value = (A,u,v) => A.reduce((s,a,k)=>s+a*u**BigInt(mons[k][0])*v**BigInt(mons[k][1]),0n);
const scorePoly = (x,y,k,s=0n) => plus(
  plus(power(x,3),power(y,3)), plus(mult(k,plus(x,y)),poly(-s)));
const det = B => {
  const A=B.map(r=>r.slice());let old=1n,sign=1n;
  for(let k=0;k<A.length-1;k++){
    let r=k;
    while(r<A.length&&!A[r][k])r++;
    if(r===A.length)return 0n;
    if(r!==k){[A[r],A[k]]=[A[k],A[r]];sign=-sign;}
    let t=A[k][k];
    for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){
      const num=A[i][j]*t-A[i][k]*A[k][j];
      assert.equal(num%old,0n);
      A[i][j]=num/old;
    }
    for(let i=k+1;i<A.length;i++)A[i][k]=0n;
    old=t;
  }
  return sign*A[A.length-1][A.length-1];
};
function depress(G) {
  const A=[3n*G[6],2n*G[7],G[8]], B=[G[7],2n*G[8],3n*G[9]], C=G.slice(3,6);
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const delta=A[i]*B[j]-A[j]*B[i]; if(!delta)continue;
    const a=-C[i]*B[j]+C[j]*B[i], b=-A[i]*C[j]+A[j]*C[i];
    if(C.some((c,k)=>delta*c+a*A[k]+b*B[k])) return null;
    let F=zero();
    for(let h=0;h<10;h++){
      const [r,s]=mons[h];
      F=plus(F,mult(G[h]*delta**BigInt(3-r-s),
        mul(power(poly(a,1n),r),power(poly(b,0n,1n),s))));
    }
    return [F,delta,a,b];
  }
  return null;
}
let translations=0, multipliers=0;
for(let i=1n;i<=7n;i++)for(let j=1n;j<=8n;j++)for(let k of [-11n,0n,31n]){
  const ax=i+1n,bx=j,ay=2n*i-1n,by=3n*j+2n;
  if(ax*by===bx*ay) continue;
  const X=poly(7n*i-14n,ax,bx), Y=poly(-5n*j+3n,ay,by);
  const G=scorePoly(X,Y,k,17n+i-j), out=depress(G);
  assert(out);
  const [F,d,a,b]=out;
  assert.equal(d*X[0]+ax*a+bx*b,0n);
  assert.equal(d*Y[0]+ay*a+by*b,0n);
  assert.deepEqual(F.slice(3,6),[0n,0n,0n]);
  assert.deepEqual(G.slice(6),F.slice(6));
  assert.equal(F[1],d*d*k*(ax+ay));assert.equal(F[2],d*d*k*(bx+by));
  const top=F.map((t,i)=>i>=6?t:0n);
  assert.equal(value(top,F[2],-F[1]),0n);
  assert.equal(value(F,d*12n-a,d*5n-b),d**3n*value(G,12n,5n));
  translations++;
  if(k!==0n){
    const linear=F[1]*(d*12n-a)+F[2]*(d*5n-b);
    if(linear){
      // The particular out[] above need not have primitive linear form;
      // this check records exact rational affine identity, not integer divisibility by its content.
      const all=value(F,d*12n-a,d*5n-b)-F[0];
      assert.equal(all*d*d*k%linear,0n); multipliers++;
    }
  }
}
// A genuinely small-height obstruction (not assumed a physical score chart).
assert.equal(depress(poly(7n,3n,5n,0n,1n,0n,1n,0n,0n,2n)),null);
const unrelated=depress(poly(1n,3n,5n,0n,0n,0n,1n,0n,0n,2n))[0];
assert.notEqual(value(unrelated.map((x,i)=>i>=6?x:0n),unrelated[2],-unrelated[1]),0n);
let rankOne=0, zeroOnLine=0, detChecks=0, nonzeroDet=0;
for(const p of [5,7,11,13,17,19,23,29]){
  const red=x=>((x%p)+p)%p;
  const f=(x,k)=>red(x*x*x+k*x);
  for (let eta=0;eta<p;eta++) for (let x0=0;x0<p;x0++)for(let y0=0;y0<p;y0++)for(let k of [0,1,3]){
    const vals=[0,1,2,3].map(t=>red(f(x0+t,k)+f(y0+eta*t,k)));
    const isConst=vals.every(a=>a===vals[0]);
    const cand=red(eta**3+1)===0 && red(y0-eta*x0)===0 && red(k*(1+eta))===0;
    assert.equal(isConst,cand);
    if(isConst){assert.equal(vals[0],0);zeroOnLine++;}
    rankOne++;
  }
  const bp=BigInt(p);
  for(let i=0;i<7;i++)for(const sing of [false,true]){
    const X=poly(BigInt(i-2),2n,1n), Y=sing?
      poly(5n,6n,3n+bp):poly(5n,3n,4n);
    const G=scorePoly(X,Y,9n), rows=Array.from({length:p},()=>[]);
    for(let u=0n;u<BigInt(2*p+7);u++)for(let v=0n;v<BigInt(2*p+7);v++)
      rows[red(Number(value(G,u,v)%bp))].push(mons.map(([a,b])=>u**BigInt(a)*v**BigInt(b)));
    for(let r=0;r<p;r++)for(let t=0;t<4;t++){
      if(rows[r].length<10)continue;
      const m=rows[r].length;
      const chosen=new Set();
      for(let z=0;chosen.size<10&&z<m;z++)chosen.add((z*13+t*17+z*z*i)%m);
      for(let z=0;chosen.size<10;z++)chosen.add((z+t*31)%m);
      // A quadratic progression can repeat early over a tiny m.
      const Z=[...chosen].slice(0,10);
      const a=det(Z.map(k=>rows[r][k]));
      assert.equal(a%bp,0n); detChecks++;if(a)nonzeroDet++;
    }
  }
}
// Same genuine positive score class, rank-one matrix at the useful conductor.
// The two physical edges (3,10),(9,14) have all four endpoints distinct.
const q=1223n;
for(let p=2n;p*p<=q;p++)assert(q%p);
const X=poly(-4n,3n,2n),Y=poly(-810n,2n,409n);
assert.equal(X[1]*Y[2]-X[2]*Y[1],q);
const G=scorePoly(X,Y,0n,1027n);
assert(G.some(a=>a%q));
assert.deepEqual([value(X,1n,2n),value(Y,1n,2n),value(X,3n,2n),value(Y,3n,2n)],[3n,10n,9n,14n]);
assert.equal(value(G,1n,2n),0n);assert.equal(value(G,3n,2n),2n*q);
assert(translations&&multipliers&&rankOne&&zeroOnLine&&detChecks&&nonzeroDet);
console.log({translations,multipliers,rankOne,zeroOnLine,detChecks,nonzeroDet,physicalDemo:'D=det A=1223, score 1027'});
