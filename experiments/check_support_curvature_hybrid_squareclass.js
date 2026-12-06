// Run: node experiments/check_support_curvature_hybrid_squareclass.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);

const N=15n, candidates=[5n,7n,11n,13n,17n,19n,23n,29n,31n,37n];
let count=0,pole=0,inert=0,deltaInt=0,cInt=0,upperCancel=0,projectiveMarked=0,projectiveUpperPole=0,projectiveRepeated=0;
const unit=(r,q)=>r[0]%q!==0n&&r[1]%q!==0n;
for(const kap of [0n,2n,-3n]){
 const chords=[];
 for(let x=2n;x<=N;x++)for(let y=2n;y<=N;y++)if(x!==y){
   const j=x-y,H=x*x+x*y+y*y+kap,g=j*H;
   chords.push({x,y,j,H,g,c:Q(H,j),d:gcd(j,H)});
 }
 const rows=new Map();
 for(const P of chords)for(const Z of chords){
   const s=P.g-Z.g;
   if(!s||new Set([P.x,P.y,Z.x,Z.y]).size<4)continue;
   if(!plus(P.c,Z.c)[0]){
     const d=gcd(P.j,Z.j),J=P.j/d,K=Z.j/d,n=J*J+K*K;
     check(P.g*n===s*J*J&&s%n===0n,"cancelling upper primitive norm");
     upperCancel++;
   }
   if(!eq(P.c,Z.c)){
     if(!rows.has(s))rows.set(s,[]);
     rows.get(s).push([P,Z]);
   }
 }
 let thisCount=0;
 outer:for(const [s,Rs] of rows)for(const [P,Z] of Rs)for(const [F,W] of Rs){
   if(new Set([P.x,P.y,Z.x,Z.y,F.x,F.y,W.x,W.y]).size!==8)continue;
   const p=P.c,q=Z.c,e=F.c,f=W.c,a=minus(p,q),b=plus(p,q),D=times(Q(4n),times(p,q));
   if(!b[0]||!D[0]||eq(e,f)||eq(p,e)||eq(q,f))continue;
   const z=div(times(a,minus(e,f)),times(minus(p,e),minus(q,f)));
   if(!z[0]||eq(z,Q(1n)))continue;
   const r=div(a,z),alpha=minus(p,r),beta=plus(q,r);
   const u=div(minus(Q(F.H),times(alpha,Q(F.j))),Q(W.j));
   const v=div(minus(Q(W.H),times(beta,Q(W.j))),Q(F.j));
   const w=plus(u,v),Delta=plus(sq(w),D),C=minus(sq(a),sq(w)),prod=times(Delta,C);
   if(!prod[0])continue;
   const x=div(Q(1n),minus(w,a)), l=plus(times(Q(2n),times(a,x)),Q(1n));
   const t=plus(times(sq(b),sq(x)),l);
   check(eq(neg(times(l,t)),times(prod,sq(sq(x)))),"literal quartic to cubic");
   check(!plus(times(Q(2n),times(a,div(Q(-1n),times(Q(2n),a)))),Q(1n))[0],"rational two torsion root");
   for(const p0 of candidates){
     const val=A=>{
       if(!A[0])return Infinity;
       let [a,b]=A,i=0;
       while(a%p0===0n){a/=p0;i++;}
       while(b%p0===0n){b/=p0;i--;}
       return i;
     };
     const ap=Math.max(0,-val(p)),aq=Math.max(0,-val(q)),ee=val(minus(e,f));
     if((s*F.j*W.j)%p0!==0n&&ee>0&&val(minus(e,p))===-ap&&val(minus(f,q))===-aq){
       check(val(r)===-ee-ap-aq&&val(w)===-ee-ap-aq,"full projective marked pole order");
       for(const A of [minus(div(Delta,sq(w)),Q(1n)),plus(div(C,sq(w)),Q(1n))])
          check(val(A)>=2*ee,"leading split / negative split even with an upper pole");
       check(val(plus(Q(1n),div(C,Delta)))>=2*ee,"square principal jet survives");
       projectiveMarked++;
       if(ap||aq)projectiveUpperPole++;
       if(val(a)>0)projectiveRepeated++;
     }
     if((a[1]*D[1]*b[1])%p0===0n)continue;
     if(w[1]%p0===0n){
       check(unit(div(Delta,sq(w)),p0)&&unit(neg(div(C,sq(w))),p0),"literal pole yields units");
       for(const A of [div(Delta,sq(w)),neg(div(C,sq(w)))])
          check((A[0]-A[1])%(p0*p0)===0n,"literal pole yields 1 mod p²");
       if((s*F.d*W.d*p[1]*q[1])%p0!==0n){
          check(r[1]%p0===0n,"genuine opposite poles on physical gate");
          pole++;if(p0%4n===3n)inert++;
       }
     }else if(b[0]%p0!==0n){
       if(Delta[0]%p0===0n){ check(C[0]%p0!==0n,"no common interior support Δ");deltaInt++;}
       if(C[0]%p0===0n){
          check(unit(Delta,p0)&&minus(Delta,sq(b))[0]%p0===0n,"split absolute gap at interior C support");
          cInt++;
       }
     }
   }
   count++;if(++thisCount>=14000)break outer;
 }
}
check(count>30000&&pole>200&&inert>100&&deltaInt>200&&cInt>200&&upperCancel>0&&projectiveUpperPole>100&&projectiveRepeated>10,
      "genuine signed nonpure/pure population");
console.log({actualEightDistinct:count,genuineOppositePoles:pole,forcedInertHybridPoles:inert,disjointDeltaSupport:deltaInt,splitGapOnCSupport:cInt,exactCancellingUpper:upperCancel,projectiveMarked,projectiveUpperPole,projectiveRepeated});
