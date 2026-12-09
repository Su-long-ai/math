'use strict';
const assert = require('node:assert/strict');

function gcd(a,b) { a=a<0n?-a:a; b=b<0n?-b:b; while(b) [a,b]=[b,a%b]; return a; }
function bareiss(m) {
  m=m.map(row=>row.slice()); let d=1n, sign=1n;
  for (let k=0;k<m.length-1;k++) {
    const l=m.findIndex((row,i)=>i>=k&&row[k]!==0n);
    if (l<0) return 0n;
    if (l!==k) { [m[l],m[k]]=[m[k],m[l]]; sign=-sign; }
    const u=m[k][k];
    for(let i=k+1;i<m.length;i++) {
      for(let j=k+1;j<m.length;j++) {
        const x=m[i][j]*u-m[i][k]*m[k][j]; assert.equal(x%d,0n);
        m[i][j]=x/d;
      }
      m[i][k]=0n;
    }
    d=u;
  }
  return sign*m.at(-1).at(-1);
}
function resultant(f,g) {
  const a=f.length-1,b=g.length-1;
  const mk=(q,i)=>Array.from({length:a+b},(_,j)=>q[j-i]??0n);
  return bareiss([...Array.from({length:b},(_,i)=>mk(f,i)),...Array.from({length:a},(_,i)=>mk(g,i))]);
}
const B=27n,A=k=>16n*k**3n,D=(k,s)=>s*s*(A(k)+B*s*s);
const R=(k,c)=>B**3n*c**6n*(A(k)+B*c*c)**4n*(4n*A(k)+B*c*c);
let count=0, singular=0;
for(let k=-12n;k<=12n;k++) for(let c=-17n;c<=17n;c++) {
  const a=A(k);
  const actual=resultant([B,0n,a,0n,0n],[B,-4n*B*c,6n*B*c*c+a,-4n*B*c**3n-2n*a*c,B*c**4n+a*c*c]);
  assert.equal(actual,R(k,c));
  if (!actual) singular++;
  count++;
}
let physical=0, supports=0;
for(const k of [-7n,-3n,-1n,1n,2n,5n]) {
  const f=x=>x**3n+k*x;
  const es=s=>{
    const a2=-12n*k,a6=-432n*s*s,b2=4n*a2,b6=4n*a6,b8=4n*a2*a6;
    assert.equal(b2*b2,2304n*k*k);
    assert.equal(-b2*b2*b8-27n*b6*b6,-2985984n*D(k,s));
  };
  for(let x=-6n;x<=6n;x++) for(let y=-6n;y<=6n;y++)
    for(let u=-6n;u<=6n;u++) for(let v=-6n;v<=6n;v++) {
      if(new Set([x,y,u,v]).size!==4) continue;
      const s=f(x)-f(y),t=f(u)-f(v),c=s-t;
      if (!D(k,s) || !D(k,t) || !c) continue;
      es(s); es(t);
      const d=gcd(D(k,s),D(k,t));
      assert.equal(R(k,c)%d,0n);
      for(const p of [5n,7n,11n,13n,17n,19n,23n,29n,31n]) {
        if (6n*k%p===0n||s%p!==0n||D(k,t)%p!==0n) continue;
        assert.equal(R(k,c)%p,0n); supports++;
      }
      physical++;
    }
}
assert(supports>0);
assert.equal(R(-3n,4n),0n);
assert.equal(R(-3n,8n),0n);
console.log({claim:'exact discriminant/resultant and true physical common-prime support',count,singular,physical,supports});
