// Run: node experiments/check_support_cm_one_quadratic_trace.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);


const K=(a=0n,b=0n)=>[Q(a),Q(b)];
const kp=(a,b)=>[plus(a[0],b[0]),plus(a[1],b[1])];
const km=(a,b)=>[minus(a[0],b[0]),minus(a[1],b[1])];
const kt=(a,b)=>[plus(times(a[0],b[0]),times(Q(2n),times(a[1],b[1]))),plus(times(a[1],b[0]),times(a[0],b[1]))];
const ks=a=>kt(a,a);
const nn=a=>minus(sq(a[0]),times(Q(2n),sq(a[1])));
const ki=a=>[div(a[0],nn(a)),div(neg(a[1]),nn(a))];
const kd=(a,b)=>kt(a,ki(b));
const ke=(a,b)=>eq(a[0],b[0])&&eq(a[1],b[1]);
const val=(a,p)=>{if(!a)return Infinity;let j=0;while(a%p===0n){a/=p;j++;}return j;};
const valQ=(a,p)=>val(a[0],p)-val(a[1],p);
const mod=(a,p)=>(a%p+p)%p;
const inv=(a,p)=>{a=mod(a,p);if(!a)throw Error("zero native inv");let b=1n;while(a*b%p!==1n)b++;return b;};
const qr=(a,p)=>mod(a[0]*inv(a[1],p),p);
const kr=(a,p,u)=>mod(qr(a[0],p)+u*qr(a[1],p),p);
const poles=[19n,43n,59n,67n,83n,107n,131n,139n,163n];
const fresh=[7n,23n,31n,47n,71n,79n,103n,127n].map(p=>{
 let u=1n;while(u*u%p!==2n)u++;return [p,u];
});
let shores=0,hits=0,old=0,curve=0,distinct=0,one=null;
for (const kap of [0n,2n,-3n]){
 const Qf=(a,b)=>a*a+a*b+b*b+kap;
 const raw=(x,y)=>{let h=x-y,H=Qf(x,y);return {x,y,h,H,g:h*H};};
 const rows=new Map(),A=[];
 for(let x=2n;x<=20n;x++)for(let y=2n;y<=20n;y++)if(x!==y)A.push(raw(x,y));
 for(const E of A)for(const F of A){
   if(new Set([E.x,E.y,F.x,F.y]).size!==4)continue;
   const s=E.g-F.g,N=F.h*E.H-E.h*F.H;
   if(!s||!N||N===s||N===-s)continue;
   const alt=(E.x-F.x)*Qf(E.y,F.y)-(E.y-F.y)*Qf(E.x,F.x);
   const h=poles.find(p=>N%p===0n&&(s*E.h*F.h*E.H*F.H*alt)%p!==0n);
   if(!h)continue;
   const Ep=raw(E.x,F.x),Fp=raw(E.y,F.y),N2=Fp.h*Ep.H-Ep.h*Fp.H;
   check(Ep.g-Fp.g===s,"both true recuts use exact same signed s");
   const X1=Q(N,s),X2=Q(N2,s),Z=[X1,times(X1,X2)];
   check(eq(div(Z[1],Z[0]),X2)&&eq(Z[0],X1),"literal basis immediately reads two exact labels");
   check(!ke(Z,K())&&!ke(Z,K(1n))&&!ke(Z,K(-1n)),"actual field branch avoidance");
   check(valQ(minus(Q(1n),times(Q(2n),sq(X2))),h)===0,"inert h protects multiplicative field unit");
   check(valQ(nn(Z),h)===2*valQ(X1,h),"old true T2 multiplicity unchanged");
   const x2=kd(ks(kp(ks(Z),K(1n))),kt(K(4n),kt(Z,km(ks(Z),K(1n)))));
   check(valQ(nn(x2),h)===-2*valQ(X1,h),"exact old T2 doubling pole over fixed K");
   if(!rows.has(s))rows.set(s,[]);rows.get(s).push({Z,E,F,h});shores++;old++;
 }
 let count=0;
 outer:for(const [s,S] of rows)for(const E of S)for(const F of S){
   const roots=[E.E.x,E.E.y,E.F.x,E.F.y,F.E.x,F.E.y,F.F.x,F.F.y];
   if(new Set(roots).size!==8||ke(E.Z,F.Z))continue;
   const Z=E.Z,U=F.Z,V=kp(Z,U),D=km(Z,U);
   const T=kd(kt(K(2n),kt(V,km(kt(Z,U),K(1n)))),ks(D));
   if(![0n,1n,-1n].some(j=>ke(T,K(j)))){
     check(ke(kt(kp(V,kt(K(2n),T)),ks(D)),kt(V,km(ks(V),K(4n)))),"exact Abel cubic in fixed field");
     const x=ki(V),y=kd(kt(kp(V,kt(K(2n),T)),D),ks(V));
     check(ke(ks(y),kt(km(K(1n),kt(K(4n),ks(x))),kp(K(1n),kt(K(2n),kt(T,x))))),"Weierstrass two-torsion model over fixed field");
     curve++;
   }
   for(const [r,t] of fresh){
     if(s%r===0n)continue;
     const a=kr(Z,r,t),b=kr(U,r,t);
     if(!a||a===1n||a===r-1n||a!==b)continue;
     // Norm after denominator clearing, not the possibly cancelling raw rational norm.
     const diff=km(Z,U),B=diff[0][1]*diff[1][1],c=diff[0][0]*diff[1][1],d=diff[1][0]*diff[0][1];
     check(B&&((c*c-2n*d*d)%r===0n)&&(c*c-2n*d*d)!==0n,"fresh names attach to a real nonzero algebraic numerator norm");
     if(E.h!==F.h){distinct++;if(!one)one={kap:String(kap),s:String(s),h1:String(E.h),h2:String(F.h),r:String(r),roots:roots.map(String)};}
     hits++;
   }
   if(++count>=5000)break outer;
 }
}
check(shores>1000&&old>1000&&hits>150&&distinct>50&&curve>1000,"substantial true fixed-field fixture");
console.log({trueNativeShores:shores,oldInertT2Checks:old,curvesOverK:curve,freshSplitHits:hits,distinctThreePrimePackets:distinct,one});
