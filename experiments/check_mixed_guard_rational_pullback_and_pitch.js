'use strict';
const assert=require('node:assert/strict');
const Qin=(a,j)=>j*j-3*a*j+3*a*a;
function vp(n,p) {
  if(n===0)return Infinity;
  let z=0;
  while(n%p===0){z++;n/=p;}
  return z;
}
const mod=(x,p)=>(x%p+p)%p;
let checked=0, groups=0, wild=0;
for(const p of [2,3,5,7,11,13,17,19]) for(let a=-64;a<=64;a++) if(a) for(let e=1;e<=7;e++){
  const G=new Map(), D=p**e;
  for(let j=-512;j<=512;j++){
    const Q=Qin(a,j), b=Math.min(vp(a,p),vp(j,p));
    if(Q%D)continue;
    const pitch=p**Math.max(0,e-b);
    if(!G.has(b))G.set(b,new Set());
    G.get(b).add(mod(j,pitch));
    if(p===3&&e>2*b){
      assert.equal(e,2*b+1);
      assert.equal(mod(j/p**b,3),0);
      wild++;
    }
    if(p===2) assert(e<=2*b);
    checked++;
  }
  for(const [b,r] of G) {
    assert(r.size<=2);
    if(e<=2*b)assert.deepEqual([...r],[0]);
    groups++;
  }
}
let aliases=0;
for(let A=-12;A<=12;A++) if(A) for(let B=-9;B<=9;B++) for(let u=-12;u<=12;u++) for(let h=-24;h<=24;h++) {
  // h=A*u_*, so the virtual root has denominator dividing |A|.
  if(h===A*u)continue;
  const AD=-A*A*u*u-A*u*h-h*h-A*B*u-B*h;
  if(AD%A)continue;
  const D=AD/A;
  const x=3*A*u+B, y=3*h+B;
  assert.equal(x*x+x*y+y*y,3*(B*B-3*A*D));
  const F=t=>A*t**3+B*t*t+D*t;
  const A3F=A*h**3+B*A*h*h+D*A*A*h;
  assert(A**3*F(u) === A3F);
  aliases++;
}
console.log(JSON.stringify({checked,groups,wild,aliases}));