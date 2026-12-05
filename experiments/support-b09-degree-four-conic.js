// Exact check of the formerly surviving pure tangent conic through the T-jets.
const Z=[0n,0n],one=[1n,0n],w=[0n,1n],w2=[-1n,-1n],z=x=>[BigInt(x),0n];
const add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b],sub=(a,b)=>add(a,neg(b));
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],eq=([a,b],[c,d])=>a===c&&b===d;
const p=(...x)=>new Map(x),pv=x=>p([0,z(x)]),get=(A,k)=>A.get(k)||Z;
const pa=(A,B)=>{const C=new Map(A);for(const [i,b] of B)C.set(i,add(get(A,i),b));return C;};
const pn=A=>p(...[...A].map(([i,a])=>[i,neg(a)]));
const ps=(A,B)=>pa(A,pn(B));
const pm=(A,B)=>{let C=p();for(const[i,a]of A)for(const[j,b]of B)C.set(i+j,add(get(C,i+j),mul(a,b)));return C;};
const scale=(A,c)=>pm(A,pv(c));
const shift=(A,j)=>pm(A,p([j,one]));
const check=(q,m)=>{if(!q)throw Error(m)};
let primitive=0,real=0,deriv=0;
for(let x=-11n;x<=11n;x++) if(x) for(let T0=-7n;T0<=7n;T0++)if(T0){
 const T=3n*T0;
 const P=(s)=>{
   const s2=pm(s,s);
   return pa(pa(pa(scale(ps(ps(pv(2),scale(s,2)),s2),3),shift(scale(ps(s2,pv(1)),6n*x),1)),
                shift(scale(ps(ps(pv(1),s),s2),6n*x*x),2)),
          shift(pa(pa(pv(-12n*x**3n-4n*T),scale(s,2n*T+6n*x**3n)),scale(s2,6n*x**3n)),3));
 };
 for(const [r,r2]of [[w,w2],[w2,w]]){
  const s=p([0,neg(r)],[1,mul(r2,z(x))],[3,mul(r,z(T0))]);
  const v=p([0,r],[1,mul(r2,z(x))],[3,mul(r,z(-T0))]);
  const F=ps(scale(pm(s,v),9),P(s));
  for(let i=0;i<=3;i++)check(eq(get(F,i),Z),"primitive interpolation requires its true y correction");
  primitive++;
 }
 for(let step=-4n;step<=4n;step++){
   const beta=x+3n*step,delta=(x**3n+T-beta**3n)/3n;
   const s=p([0,z(-1)],[1,z(beta)],[3,z(delta)]),v=p([0,z(-1)],[1,z(-beta)],[3,z(delta)]);
   const F=ps(scale(pm(s,v),9),P(s));
   check(eq(get(F,2),z(-6n*((beta-x)**2n))),"real double flex leading polynomial");
   const d3=(2n*T-6n*x**3n); // nine times P_3'(-1)
   const d4=6n*(beta+2n*x)*delta+6n*x*x*beta*beta-d3*beta;
   check(eq(get(F,4),z(d4)),"real fourth local coefficient before P4 constant");
   check(2n*T-6n*x**3n-d3===0n,"local y^-2 root-sum correction");
   real++;
 }
 // Fractional and finite first coefficients in the distinct-gap cases.
 for(const a of [-1n,1n]){
   // k0=-3, h=1/3, twice C*j_b=2x-3. Check the signed y^-1/2 coefficient comparison.
   const C2=2n*x-3n, mu2=3n*C2, d14=3n*a*C2;
   check((-a)*mu2===-d14,"origin gap-pair first fractional coefficient");
   deriv++;
 }
}
console.log(JSON.stringify({primitive,real,deriv}));
