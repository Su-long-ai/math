// Mixed raw-score one-shore receiver: genuine cubic values and quadratic taxicab cuts.
const f=x=>x**3+3*x;
let Z=new Map,tests=0,norms=0,lin=0,zeros=0,oldHit=0,squareHit=0,mixedHit=0;
for(const u of [-3,-1,1,2,5])for(const v of [-11,0,5,19]){
let A=Array.from({length:50},(_,i)=>i-24),g=x=>u*x*x+v*x,X=x=>2*u*x+v;
let a=1,b1=3*v*v+3*(2*u)**2;
let buckets=new Map;
for(let x of A)for(let y of A){let t=[Math.sign(X(x)),Math.sign(X(y))];if(!t[0]||t[0]!==t[1])continue;let k=t[0]+','+(g(x)+g(y)),l=buckets.get(k)||[];l.push([x,y]);buckets.set(k,l)}
for(let list of buckets.values())for(let [x,y] of list)for(let [z,w] of list){
let d=f(x)+f(y)-f(z)-f(w);if(!d){zeros++;continue}tests++;
let X1=X(x),X2=X(y),X3=X(z),X4=X(w),S=X1+X2,R=X3+X4,h=S-R,ell=(2*u)**3*d;
if(!h||(2*ell)%h)throw Error('missing divisor');
let c=((4*ell/h)-4*b1-a*h*h)/(3*a);
if(!Number.isSafeInteger(c)||!c||c!==(X1-X2)**2-R**2||c!==(X3-X4)**2-S**2)throw Error('bad quadratic receiver');norms++}
}
const A=[[44,20,64,57],[201,122,196,107]],F=[[29,24,22,7],[90,48,103,78]],pr=[233,257],f0=x=>x**3+x;
for(let E of A)for(let j=0;j<2;j++){let p=pr[j],W=F[j];if((f0(E[0])-f0(E[1])-f0(W[0])+f0(W[1]))%(13*p))throw Error('wrong native prime');
for(let V of [E,W])for(let n=1;n<=15;n++)for(let m=-18;m<=18;m++){if(!m)continue;
let terms=[V[0]-V[1],V[2]-V[3],V[0]**2-V[1]**2,V[2]**2-V[3]**2,f0(V[2])-f0(V[3])];
if((n*terms[0]-m*terms[1])%p===0)oldHit++;if((n*terms[2]-m*terms[3])%p===0)squareHit++;
if((n*terms[2]-m*terms[4])%p===0)mixedHit++;
}}
if(!tests||!oldHit||!squareHit||!mixedHit)throw Error('vacuous');
console.log(JSON.stringify({nonzeroQuadraticChartLevels:tests,divisorNormReceivers:norms,zeroLevelPairs:zeros,rawAngleNativeHits:oldHit,squaredAngleNativeHits:squareHit,mixedScoreAngleNativeHits:mixedHit}));
