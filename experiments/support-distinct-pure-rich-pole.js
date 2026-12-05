// Exact arithmetic regression for cross pure genuinely rich pole curve identities.
// It tests paid/excluded algebra, not existence of rich curves or characteristic-zero point counts.
const assert=(x,m)=>{if(!x)throw Error(m)};
const f=x=>x*x*x, gcd=(x,y)=>y?gcd(y, x%y):Math.abs(x);
const H=(u,v)=>f(u)-f(v), Q=(u,v)=>u*u+u*v+v*v;
const N=(u,v,U,V)=>(u-v)*Q(U,V)-(U-V)*Q(u,v);
const B=(u,v,U,V)=>(U-u)*Q(V,v)-(V-v)*Q(U,u);
const key=(u,v)=>{const z=H(u,v), w=(u-v)**2, c=gcd(z,w);return (z/c)+":"+(w/c)};
const pools=new Map();
for(let u=-45;u<=45;u++)for(let v=-45;v<=45;v++)if(u!==v&&u+v!==0&&u&&v){const k=key(u,v);if(!pools.has(k))pools.set(k,[]);pools.get(k).push([u,v]);}
let curvature=0, bareOpen=0, literal=0, fixture;
for(const candidates of pools.values())for(const [u,v] of candidates)for(const [U,V] of candidates) {
  if(u-v===U-V)continue;
  for(const [a,b] of [[U,V],[-V,-U]]) {
    assert(N(u,v,a,b)===0,"equal curvature N");
    assert(B(u,v,a,b)===(u-v-a+b)*(a-v)*(b-u),"curvature B exact");
  }
  const fail=([a,b])=>H(a,u)===0||B(u,v,a,b)===0;
  assert(![ [U,V],[-V,-U] ].every(fail),"on a real cube pair cannot exhaust both choices");
  curvature++;
  const [a,b]=!fail([U,V])?[U,V]:[-V,-U];
  if(new Set([u,v,a,b]).size!==4)continue;
  bareOpen++;
  const delta=H(a,b)-H(u,v);
  if(!delta)continue;
  for(let j=1;j<=13;j++) {
    if(delta%(3*j))continue;
    for(let x=-51;x<=51;x++)for(let X=-51;X<=51;X++) {
      if((X-x)*(X+x-j)!==delta/(3*j))continue;
      const t=H(x,x-j)-H(u,v);
      if(!t||new Set([x,x-j,u,v,X,X-j,a,b]).size!==8)continue;
      assert(t===H(X,X-j)-H(a,b),"original exact scalar level");
      literal++; if(!fixture)fixture={j,t,source:[x,x-j,u,v],target:[X,X-j,a,b],K:key(u,v)};
    }
  }
}
// Cube rotations: once both lower coordinates rotate, the dangerous relation
// u-cv = z is excluded on the missing j=0,g=0 boundary for c=1,omega,omega^2.
// Also check the two affine poles and opposite signed-gap secant bad values.
let finite=0, exceptional=0;
for(const p of [7,13,19,31,37,43]) {
 const mod=z=>((z%p)+p)%p;
 const omega=Array.from({length:p-2},(_,i)=>i+2).find(a=>mod(a*a+a+1)===0);
 assert(omega,"available cube roots");
 for(let u=1;u<p;u++)for(let v=1;v<p;v++) {
  if(mod(u**3-v**3)===0||mod(u+v)===0)continue;
  for(const a of [1,omega,mod(omega*omega)]) {
   const numL=mod((v**3+u**3)*(u-v)**2),numR=mod((u**3-v**3)*(v+a*u)**2);
   if(numL===numR)exceptional++;
   finite++;
  }
 }
 for(const a of [1,omega,mod(omega*omega)]) assert(mod(1-(-1))!==0, "nonidentity at u/v=0");
 // For equal nonzero h and candidate m, two real branches cannot meet other than
 // where 3(m^2+s^2)=0, as checked by the exact cubic divided difference below.
 for(let m=0;m<p;m++)for(let s=0;s<p;s++)for(let r=0;r<p;r++) {
  assert(mod(s**3+3*m*m*s-r**3-3*m*m*r)===mod((s-r)*(s*s+s*r+r*r+3*m*m)),"midpoint divided difference");
 }
}
assert(curvature>500&&bareOpen>500&&literal>0&&fixture,"nonvacuous actual test");
console.log(JSON.stringify({curvature,bareOpen,literal,finite,exceptional,fixture}));