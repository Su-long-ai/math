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
let c=0,dgen=0,asym=0,ds=0,po=0;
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
   // Unscale the quadratic invariants. Their exact fixed-s denominator is independent of z and contents.
   const mm=div(m,Q(B)),ww=div(v,Q(B)),SS=plus(p,r),delta=minus(times(Q(2n),A0),SS);
   const d0=minus(p,r),F1=minus(delta,mm),G1=plus(delta,mm);
   check(eq(times(F1,G1),minus(sq(d0),sq(ww))),"shifted split conic product w fixed");
   if(h+k!==0n&&h-k!==0n){
    const s1=div(plus(Q(2n*(F.H-W.H)),times(minus(ww,SS),Q(h-k))),Q(h+k));
    const s2=div(minus(Q(2n*(F.H+W.H)),times(plus(ww,SS),Q(h+k))),Q(h-k));
    check(eq(s1,F1)&&eq(s2,G1),"literal opposite midpoint sum and difference formulas");
    const dH=gcd(h,k),B0=lcm(p[1],lcm(r[1],ww[1]));
    check(s%dH===0n&&(2n*B0*(s/dH))%times(Q(dH*B0),F1)[1]===0n&&(2n*B0*(s/dH))%times(Q(dH*B0),G1)[1]===0n,"known early s and w denominator pays both split factors");
    ds++;
   }
   if(c<4000){
    const r0=div(d0,z);
    for(const q0 of [5n,7n,11n,13n,17n,19n,23n,29n]){
     if((s*F.g*W.g*p[1]*r[1])%q0===0n)continue;
     const vv=a=>{let t=0;while(a%q0===0n){a/=q0;t++;}return t;};
     check(vv(r0[1])===vv(ww[1]),"literal pole denominator correlation off early source and derivative contents");
     if(r0[1]%q0===0n)po++;
    }
   }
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
check(c>5000&&asym>50&&ds>3000&&po>10,"many genuinely disjoint actual non-affine curvatures");
console.log({actualEightRootChecks:c,unequalDerivativeGcd:asym,actualDegenerateFourPoleChecks:dgen,syntheticDegenerateOppositeShore:1,fixedSplitDenChecks:ds,actualCommonPoleChecks:po});

// Exceptional w=d0 with real lower roots: h=2,k=4, H_Q=28,H_W=52.
{
 const h=2n,k=4n,H=28n,J=52n,p0=10n,p1=12n,r=4n,s=h*H-k*J;
 const u=r,v=p0-p1-r,w=u+v;
 check(w===p0-p1&&H===(p0-r)*h+u*k&&J===(p1+r)*k+v*h,"exceptional w branch inhabits true opposite shore");
 check(s===(h-k)*(H+p1*k),"genuine exact s supplies missing difference");
}
