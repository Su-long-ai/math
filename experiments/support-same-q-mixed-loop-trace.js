'use strict';
const assert=(b,m)=>{if(!b)throw new Error(m||'failed');};
const mod=(a,p)=>((a%p)+p)%p;
function power(a,n,p){let r=1n;for(a=mod(a,p);n;n>>=1n,a=a*a%p)if(n&1n)r=r*a%p;return r;}
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
function frac(a,b){assert(a&&b);const d=gcd(a,b);a/=d;b/=d;return b<0n?[-a,-b]:[a,b];}
const mul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]),div=(a,b)=>frac(a[0]*b[1],a[1]*b[0]);
const f=x=>x*x*x,Q=(x,y)=>x*x+x*y+y*y,g=([x,y])=>f(x)-f(y),gap=([x,y])=>x-y;
const phi=([x,y],[z,w])=>frac((f(z)-f(x))*((x-y)*Q(z,w)-(z-w)*Q(x,y)),(z-x)*Q(w,y)-(w-y)*Q(z,x));
const V=([e,i],[c,d])=>div(mul(phi(e,c),phi(i,d)),mul(phi(e,i),phi(c,d)));
const ord=(x,q)=>{let w=0;while(x%q===0n)x/=q,w++;return [x,w];};
function angular(a,q){const[n]=ord(a[0],q),[d]=ord(a[1],q);return mod(n*power(d,q-2n,q),q);}
function addPhase([a,b],[c,d],q){
 const [j,k,r,s]=[a,b,c,d].map(gap),t=g(a)-g(b),delta=g(a)-g(c);
 assert(t===g(c)-g(d));
 const divq=(x,y)=>{assert(mod(y,q)!==0n);return mod(x*power(y,q-2n,q),q);};
 return mod(divq(delta*(j*k-r*s),(j-r)*(k-s))+divq(t*(k*s-j*r),(k-j)*(s-r)),q);
}
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],conj=x=>[x[0],-x[1]],
mulC=([x,y],[u,v])=>[x*u-y*v,x*v+y*u];
const exponential=(x,weight=1)=>[weight*Math.cos(x),weight*Math.sin(x)];
function actualTrace(){
 const q=47n,xi=5n;
 const E=[[[29n,74n],[83n,92n]],[[100n,87n],[82n,33n]],[[43n,52n],[50n,23n]],[[46n,28n],[63n,9n]]],w=[2,3,5,7];
 const H=[],U=[];
 const mats=Array.from({length:2},()=>Array.from({length:4},()=>Array.from({length:4},()=>[0,0])));
 for(let i=0;i<4;i++){
   const j=(i+1)%4,u=angular(V(E[i],E[j]),q),h=addPhase(E[i],E[j],q);
   assert(u===angular(V(E[j],E[i]),q)&&h===addPhase(E[j],E[i],q));
   U.push(u);H.push(h);
   const sign=power(u,(q-1n)/2n,q)===1n?1:-1;
   mats[i%2][i][j]=mats[i%2][j][i]=exponential(2*Math.PI*Number(xi*h)/Number(q),sign*Math.sqrt(w[i]*w[j]));
 }
 const [A,B]=mats;
 const M=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>
   Array.from({length:4},(_,k)=>mulC(A[i][k],conj(B[j][k]))).reduce(add,[0,0])));
 let actual=[0,0];for(let i=0;i<4;i++)for(let j=0;j<4;j++)actual=add(actual,mulC(M[i][j],M[j][i]));
 const Hloop=mod(H[0]-H[1]+H[2]-H[3],q),Uloop=mod(U[0]*U[2]*power(U[1]*U[3],q-2n,q),q);
 assert(Hloop===29n&&Uloop===43n);
 const expected=exponential(2*Math.PI*Number(xi*Hloop)/Number(q),-4*w.reduce((a,b)=>a*b,1));
 assert(Math.hypot(actual[0]-expected[0],actual[1]-expected[1])<1e-9,'literal weighted trace identity');
 return {q:47,physicalRows:4,HLoop:Number(Hloop),VLoop:Number(Uloop),traceAbs:Math.hypot(...actual)};
}
function supportAudit(){
 // Abstract graph bookkeeping regression distinct from the real cycle fixture.
 // Intersections use real base-label cells; these synthetic indices assert
 // only the unique intermediary counting identity.
 const R=[];
 for(let a=0;a<27;a++)for(let h=0;h<9;h++)R.push([a,(h+a)%27]);
 let nnz=0,sum=0;
 for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++){
   let mid=0;for(let k=0;k<R.length;k++)if(i!==k&&j!==k&&R[i][0]===R[k][0]&&R[j][1]===R[k][1])mid++;
   assert(mid<=1);nnz+=mid;sum+=mid*mid;
 }
 assert(sum===nnz&&nnz===R.length*8*8);
 return {rows:R.length,uniqueMiddleEntries:nnz};
}
function main(){return {literal:actualTrace(),support:supportAudit(),pass:true};}
if(typeof module!=='undefined'){module.exports={main};if(require.main===module)process.stdout.write(JSON.stringify(main())+'\n');}
