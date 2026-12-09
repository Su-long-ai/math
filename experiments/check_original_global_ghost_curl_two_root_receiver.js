/* Exact integer cross-ratio readback for the global native ghost C4 receiver. */
const k=(v,s)=>{if(!v)throw Error(s);};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
class Q{
 constructor(a,b=1n){a=BigInt(a);b=BigInt(b);k(b!==0n,'zero rational denominator');let d=gcd(a,b);if(b<0n)d=-d;this.a=a/d;this.b=b/d;}
 m(q){return new Q(this.a*q.a,this.b*q.b);}
 d(q){return new Q(this.a*q.b,this.b*q.a);}
 v(){return this.a+'/'+this.b;}
}
const f=x=>x*x*x,G=E=>f(E[0])-f(E[1]),C=E=>G(E)-f(E[2])+f(E[3]);
const md=(r,p)=>((r%p)+p)%p;
function units(E,F,p){
 const t=G(E)-G(F);k(t!==0n&&t%p===0n&&C(E)===C(F),'true native edge');
 return [...E,...F].map((x,i)=>{
   const A=f(x)*(i%2===0?1n:-1n)*(i<4?1n:-1n);
   k(md(A,p)!==0n&&md(A-t,p)!==0n,'native physical unit');
   return new Q(A-t,A);
 });
}
function cross(a,b,h,j){return new Q((h-a)*(j-b),(j-a)*(h-b));}
function readPair(a,b,R,h,j){
 const [u,v]=[R.a,R.b],a0=a*u-b*v,b0=a*b*(v-u),c0=u-v,d0=a*v-b*u;
 k(a!==b&&h!==j&&c0!==0n,'two finite nontrivial anchors');
 k((a0*h+b0)===(c0*h+d0)*j,'known exact Möbius lift');
 const det=c0*b0-a0*d0,m=(c0*h+d0),n=c0*j-a0;
 k(det!==0n&&m*n===det,'nonzero integer divisor identity');
 return [String(m),String(n)];
}
const E=[43n,13n,44n,20n],Ep=[61n,52n,47n,26n],F=[58n,15n,99n,92n],Fp=[129n,42n,131n,56n],p=53n;
const r=[E,Ep,F,Fp].flat();k(new Set(r.flatMap(x=>[md(x,p),md(-x,p)])).size===32,'signed raw private');
k(new Set(r.flatMap(x=>[md(f(x),p),md(-f(x),p)])).size===32,'signed scores private');
const  states=[units(E,F,p),units(E,Fp,p),units(Ep,F,p),units(Ep,Fp,p)];
const W=states[0].map((x,i)=>x.m(states[3][i]).d(states[1][i]).d(states[2][i]));
const h=G(F),hp=G(Fp),g=G(E),gp=G(Ep),C0=C(E),a=f(E[0]),b=f(Ep[0]);
k(C0===126n&&g!==gp&&h!==hp,'true unequal upper pairs');
k(W[1].v()===cross(a,b,h,hp).v(),'complementary upper source literal curl');
const outer=readPair(a,b,W[1],h,hp);
const ta=f(F[0]),tb=f(Fp[0]);
k(W[5].v()===cross(ta,tb,g,gp).v(),'transposed complementary upper score curl');
const source=readPair(ta,tb,W[5],g,gp);
const A3=f(E[2]),A4=-f(E[3]),A3p=f(Ep[2]),A4p=-f(Ep[3]);
const x3=A3+C0,x4=A4+C0,x3p=A3p+C0,x4p=A4p+C0;
k(W[2].v()===cross(x4,x4p,h,hp).v()&&W[3].v()===cross(x3,x3p,h,hp).v(),'literal C-shifted lower slots');
const lower=[readPair(h,hp,W[2],x4,x4p),readPair(h,hp,W[3],x3,x3p)];
k(x3+x4-g===C0&&x3p+x4p-gp===C0,'C decoded after exact upper roots');
console.log(JSON.stringify({prime:53,differentExactScores:true,outer,source,lower,C:String(C0),sixteenTrueRoots:r.length}));
