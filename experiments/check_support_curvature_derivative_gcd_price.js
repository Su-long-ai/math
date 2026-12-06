// Run: node experiments/check_support_curvature_derivative_gcd_price.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);
const N=16n;
let c=0,dgen=0,asym=0;
for(const kap of [0n,2n,-3n]){
 const chords=[];
 for(let x=2n;x<=N;x++)for(let y=2n;y<=N;y++)if(x!==y){
  const h=x-y,H=x*x+x*y+y*y+kap,b=h*H,g=gcd(h,H),C=Q(H,h);
  check(g===gcd(h,3n*x*x+kap),"actual derivative gcd equals curvature content");
  chords.push({x,y,h,H,b,g,C});
 }
 const rows=new Map();
 for(const P of chords)for(const Z of chords){
  const s=P.b-Z.b;
  if(!s||eq(P.C,Z.C)||new Set([P.x,P.y,Z.x,Z.y]).size<4)continue;
  if(!rows.has(s))rows.set(s,[]);
  rows.get(s).push([P,Z]);
 }
 // Deterministic spread of exact score levels, no unproved infinite inference.
 let ct=0;
 for(const [s,R] of rows){
  if(ct>40000)break;
  for(const [P,Z] of R)for(const [F,W] of R){
   if(new Set([P.x,P.y,Z.x,Z.y,F.x,F.y,W.x,W.y]).size!==8||
      [P.C,Z.C,F.C,W.C].some((a,i,L)=>L.slice(0,i).some(b=>eq(a,b))))continue;
   const p=P.C,r=Z.C,q=F.C,w=W.C,d=minus(p,r);
   const z=div(times(d,minus(q,w)),times(minus(p,q),minus(r,w)));
   check(z[0]&& !eq(z,Q(1n)),"genuine nonexceptional reduced cross ratio");
   const A0=minus(p,div(d,z)), C0=plus(r,div(d,z)), M0=div(times(sq(d),minus(z,Q(1n))),sq(z));
   check(eq(times(minus(q,A0),minus(w,C0)),M0),"exact characteristic-zero shifted reciprocal");
   const B=lcm(A0[1],lcm(C0[1],M0[1]));
   const A=A0[0]*(B/A0[1]),C=C0[0]*(B/C0[1]),E=M0[0]*(B/M0[1])*B;
   const h=F.h,k=W.h,U=B*F.H-A*h,V=B*W.H-C*k,G=lcm(F.g,W.g);
   check(U*V===E*h*k&&E!==0n,"physical simultaneous integral factorization");
   check((B*G*V)%h===0n&&(B*G*U)%k===0n,"both rational denominator names read from derivative lcm");
   const f=Q(V,h),g=Q(U,k),m=minus(f,g),v=plus(f,g);
   check(eq(minus(sq(v),sq(m)),Q(4n*E)),"fixed nonzero norm product");
   check(eq(minus(Q(A*h*h-C*k*k),times(m,Q(h*k))),Q(B*s)),"exact binary quadratic target");
   if(m[0]**2n+4n*A*C*m[1]**2n===0n)dgen++;
   if(F.g!==W.g)asym++;
   ct++;c++;
  }
 }
}

// Degenerate decoder branch with a true physical opposite shore. The Möbius
// constants are supplied algebraically; this is not claimed as a true four-pole witness.
{
 const h=2n,k=4n,H=28n,J=52n,B=1n,A=-38n,C=0n,E=676n,s=h*H-k*J;
 const U=B*H-A*h,V=B*J-C*k,m=minus(Q(V,h),Q(U,k));
 check(U*V===E*h*k&&eq(m,Q(0n))&&A*h*h===B*s,"actual opposite shore with degenerate diagonal receiver");
 check(k*k+3n*8n**2n===4n*J&&h*h+3n*6n**2n===4n*H,"fixed opposite H read by positive norm");
}
check(c>5000&&asym>50,"many genuinely disjoint actual non-affine curvatures");
console.log({actualEightRootChecks:c,unequalDerivativeGcd:asym,actualDegenerateFourPoleChecks:dgen,syntheticDegenerateOppositeShore:1});
