// Run: node experiments/check_support_cm_abel_trace_price.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);


const primes=[5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n];
function val(n,p){if(!n)return Infinity;let t=0;while(n%p===0n){n/=p;t++;}return t;}
const eqi=(a,b)=>a===b[0]&&b[1]===1n;
const f=(x,y,k)=>x*x+x*y+y*y+k;
let c=0,e=0,decoded=0,both=0,pri=0,poles=0;
function receiver(a,b,X,kap) {
 if(!a.H){[a,b]=[b,a];}
 const [A,B]=X,h=a.h,k=b.h,H=a.H,K=b.H, factor=B*h-A*k;
 assertB(A&&B&&A*A!==B*B&&H&&h&&k,"live nonbranch exact score");
 assertB(factor&&(B*B-A*A)*h*H%factor===0n,"signed divisor times one known physical chord");
 assertB((B*h-factor)%A===0n&&(B*h-factor)/A===k,"recover second actual raw gap");
 const z=Q((B*k-A*h)*H,factor);
 assertB(eqi(K,z)&&4n*K===k*k+3n*(b.x+b.y)**2n+4n*kap,"recover true unknown-lag midpoint at most two");
 decoded++;
}
const assertB=check;
for(const kap of [0n,2n,-3n]){
 const A=[];
 for(let x=2n;x<=14n;x++)for(let y=2n;y<=14n;y++)if(x!==y){
    const h=x-y,H=f(x,y,kap);A.push({x,y,h,H,g:h*H});
 }
 const rows=new Map();
 for(const P of A)for(const Z of A){
    if(new Set([P.x,P.y,Z.x,Z.y]).size!==4)continue;
    const s=P.g-Z.g,N=Z.h*P.H-P.h*Z.H;
    if(!s||!N||N===s||N===-s)continue;
    if(!rows.has(s))rows.set(s,[]);
    rows.get(s).push({P,Z,N});
 }
 let ct=0;
 outer:for(const [s,S] of rows)for(const E of S)for(const F of S){
   if(new Set([E.P.x,E.P.y,E.Z.x,E.Z.y,F.P.x,F.P.y,F.Z.x,F.Z.y]).size!==8||E.N===F.N)continue;
   const X=Q(E.N,s),U=Q(F.N,s),A=plus(X,U),B=minus(X,U),P=times(X,U),C=times(Q(2n),times(A,minus(P,Q(1n))));
   const T=div(C,sq(B));
   assertB(eq(times(plus(A,times(Q(2n),T)),sq(B)),times(A,minus(sq(A),Q(4n)))),"actual Abel trace identity");
   if(T[0]&&!eq(T,Q(1n))&&!eq(T,Q(-1n))){
     const u=div(Q(1n),A),v=div(times(plus(A,times(Q(2n),T)),B),sq(A));
     assertB(eq(sq(v),times(minus(Q(1n),times(Q(4n),sq(u))),plus(Q(1n),times(Q(2n),times(T,u))))),"uniform rational-2-torsion model");
     assertB(eq(div(Q(1n),u),A)&&eq(div(times(v,sq(A)),plus(A,times(Q(2n),T))),B),"exact reverse map");
     c++;
   }else e++;
   receiver(E.P,E.Z,X,kap);receiver(E.Z,E.P,X,kap);receiver(F.P,F.Z,U,kap);both++;
   for(const p of primes){
     if((2n*s*E.N*(E.N-s)*(E.N+s))%p===0n)continue;
     const ee=val(E.N-F.N,p);
     assertB(val(T[1],p)===2*ee,"full outside reduced trace denominator square");
     pri++;if(ee>0)poles++;
   }
   if(++ct===10000)break outer;
 }
}
{
 const a={x:2n,y:3n,h:-1n,H:0n}, b={x:4n,y:6n,h:-2n,H:57n};
 receiver(a,b,Q(1n,2n),-19n);
}
assertB(c>10000&&e>20&&both>10000&&pri>10000&&poles>200,"substantive literal checks");
console.log({genericRationalTracePoints:c,exceptionalTracePoints:e,readFromOneActualChord:decoded,actualPrivateOctuples:both,outsideDenominatorChecks:pri,trueSquarePoleChecks:poles});
