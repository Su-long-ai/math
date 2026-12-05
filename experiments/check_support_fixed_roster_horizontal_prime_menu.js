// BigInt diagnostic for the same-(t,p), same-4+1 genuine horizontal name obstruction.
'use strict';
const EQ=(x,y,msg)=>{if(x!==y)throw new Error(msg+': '+x+' != '+y);};
const ok=(x,msg)=>{if(!x)throw new Error(msg);};
const m=(x,p)=>(x%p+p)%p;
const f=x=>x*x*x, Q=(x,y)=>x*x+x*y+y*y;
const V=t=>9n*t**4n, Y=t=>V(t)-3n*t, Z=t=>9n*t**3n-1n;
function make(S,u) {
  EQ(f(V(S))-f(Y(S))-f(Z(S)),1n,'Ramanujan at source');
  EQ(f(V(u))-f(Y(u))-f(Z(u)),1n,'Ramanujan at target');
  const E=[9n*V(S),Y(S),Z(S),10n*V(S)];
  const F=[12n*V(S),Y(u),Z(u),V(u)];
  const score=([a,b,c,d])=>f(a)-f(b)-f(c)+f(d);
  const t=score(E); EQ(t,score(F),'actual t=score(F)');EQ(t,f(F[0])+1n,'t formula');
  const [a,b,c,d]=E,[x,y,z,w]=F;
  const j=a-b,k=c-d,r=x-y,s=z-w,g=f(a)-f(b),G=f(x)-f(y);
  const D=(j-r)*(k-s),N=(g-G)*(j*k-r*s);
  const phi=([X,Y],[U,V])=>[
    ((X-Y)*Q(U,V)-(U-V)*Q(X,Y))*(f(U)-f(X)),
    (U-X)*Q(V,Y)-(V-Y)*Q(U,X)];
  const phis=[phi([a,b],[c,d]),phi([a,b],[x,y]),phi([c,d],[z,w]),phi([x,y],[z,w])];
  const local=[j,k,r,s,g,G,g-t,G-t,j-r,k-s,D,N,g-G,j*k-r*s,...phis.flat()];
  return {E,F,t,D,N,local};
}
function isolated(A,p) {
  const signed=A.flatMap(x=>[x,-x]);
  EQ(new Set(signed.map(x=>m(x,p))).size,signed.length,'signed raw dictionary mod '+p);
  EQ(new Set(signed.map(x=>m(f(x),p))).size,signed.length,'signed score dictionary mod '+p);
}
function local(o,p,old) {
  isolated([...o.E,...o.F],p);
  ok(o.local.every(x=>m(x,p)!==0n),'all gaps, marks and literal angular factors live mod '+p);
  if(old) EQ(m(o.t,p),0n,'native p|t');
  else {
    ok(m(o.t,p)!==0n,'measuring q is nonnative');
    EQ(m(o.N-2n*o.D,p),0n,'fixed genuine H=2 mod q');
  }
}
const S=22n, a=make(S,222n), b=make(S,562n);
local(make(22n,6n),79n,true);
local(make(1n,42n),59n,false);
local(a,79n,true);local(b,79n,true);
local(a,83n,false);local(b,113n,false);
const A=[...a.E,...a.F,...b.F.slice(1)];
ok(A.every(x=>x>0n),'all roots positive');
EQ(new Set(A).size,11,'11 actual physical dictionary roots');
for(const p of [79n,83n,113n])isolated(A,p);
EQ(a.t,b.t,'same exact roster');EQ(a.F[0],b.F[0],'same upper target head');
const bank=[];
for(let q=80n;q<=160n;q++){
  let prime=true;for(let r=2n;r*r<=q;r++)if(q%r===0n){prime=false;break;}
  if(prime)bank.push(q);
}
const hits=o=>bank.filter(q=>m(o.N-2n*o.D,q)===0n).map(String).join(',');
ok(a.N!==2n*a.D&&b.N!==2n*b.D,'nonzero exact numerators');
EQ(hits(a),'83','all nominal q in first complete fixed test bank');
EQ(hits(b),'113','all nominal q in second complete fixed test bank');
console.log(JSON.stringify({t:String(a.t),p:79,marks:[83,113],fivePrefix:[...a.E,a.F[0]].map(String),A:A.map(String),tests:'two specializations and true same-level fan passed'}));
