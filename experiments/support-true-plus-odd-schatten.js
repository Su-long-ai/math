'use strict';
const ok=(v,m)=>{if(!v)throw Error(m)};
const abs=x=>x>=0n?x:-x, gg=(a,b)=>b?gg(b,a%b):abs(a);
const rat=(a,b)=>{ok(b!==0n,'nonzero denominator');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]};
const add=(x,y)=>rat(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),sub=(x,y)=>add(x,[-y[0],y[1]]);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const mod=(x,p)=>((x%p)+p)%p, f=x=>x**3n, Q=(a,b)=>a*a+a*b+b*b;
const prime=p=>{for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return p>1n;};
const inv=(a,p)=>{let b=p,x=1n,y=0n;a=mod(a,p);while(b){const z=a/b;[a,b]=[b,a-z*b];[x,y]=[y,x-z*y];}ok(a===1n,'unit');return mod(x,p);};
const rf=(r,p)=>mod(r[0]*inv(r[1],p),p);
const phi=(x,y,u,v)=>rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x));
const bit=i=>1<<i, face=(u,a,b,h)=>{const z=bit(3-a-b)*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(e,g)=>{const u=[...e,...g];return div(mul(face(u,0,2,0),face(u,0,2,1)),mul(face(u,0,1,0),face(u,0,1,1)));};
const rev=e=>[e[1],e[0],e[3],e[2]],trans=e=>[e[0],e[2],e[1],e[3]],W=(e,g)=>div(V(e,g),V(rev(e),rev(g)));
function shape(k){
 const n=2*k,a=Array.from({length:n},(_,i)=>i%2?(i+1)%n:(i+n-1)%n),b=Array.from({length:n},(_,i)=>i%2?i-1:i+1);
 a[0]=0;a[n-1]=n-1;b[k-1]=k-1;b[k]=k;
 const c=a.map((_,i)=>a[b[i]]);
 const walk=o=>{let T=[o];for(let x=c[o];x!==o;x=c[x])T.push(x);return T};
 const L=walk(0),R=walk(n-1),plus=L.map((j,l)=>[j,R[(l+(k-1)/2)%k]]),minus=L.map((j,l)=>[j,R[(l+(k+1)/2)%k]]);
 return {L,R,plus,minus};
}

const und=(a,b,k)=>Math.min(a,b)*k+Math.max(a,b);
let oddLengths=0;
for(let k=3;k<=101;k+=2){
 const m=2*k,A=Array.from({length:m},(_,j)=>(Math.floor(j/2)+(j%2?1:0))%k),B=Array.from({length:m},(_,j)=>j>>1);
 const {L,R,plus,minus}=shape(k);
 ok(new Set([...L,...R]).size===2*k,'two disjoint full paths');
 for(const P of [plus,minus]){
  let mixed=0;
  for(const [i,j] of P){
   ok(A[i]!==A[j]&&B[i]!==B[j],'no actual plus native holes');
   if((i^j)&1){mixed++;ok(Math.abs(i-j)===k,'opposite parity comparisons antipodal');}
  }
  ok(mixed===1,'one opposite parity term per matching');
 }
 for(const C of [A,B])ok(plus.map(([i,j])=>und(C[i],C[j],k)).sort().join()===minus.map(([i,j])=>und(C[i],C[j],k)).sort().join(),'same true projected difference multiset');
 const P=new Map(plus),M=new Map(minus.map(([i,j])=>[j,i]));
 let x=L[0],path=new Set();do{path.add(x);x=M.get(P.get(x));}while(x!==L[0]);
 ok(path.size===k,'one connected 2k-term alternating trace');
 oddLengths++;
}
const U=(x,y,z,w)=>f(z)-f(x);
const N=(x,y,z,w)=>(x-y)*Q(z,w)-(z-w)*Q(x,y);
const D=(x,y,z,w)=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
function guarded(i,j,rows,p){
 const E=rows[i],F=rows[j];
 for(const cut of [e=>e,trans,rev,e=>rev(trans(e))]){
  const e=cut(E),g=cut(F);
  for(const x of [e,g,[e[0],e[1],g[0],g[1]],[e[2],e[3],g[2],g[3]]])
   ok([U(...x),N(...x),D(...x)].every(y=>mod(y,p)!==0n),'all genuine local cubic face factors live');
  ok([e[0]-e[1]-g[0]+g[1],e[2]-e[3]-g[2]+g[3],e[0]-e[1]-e[2]+e[3],g[0]-g[1]-g[2]+g[3]].every(y=>mod(y,p)!==0n),'actual native gap holes excluded');
 }
 const word=rf(mul(W(E,F),W(trans(E),trans(F))),p);
 return word;
}
const fixtures=[
 [431,34480,210,[[10,12,16,34],[24,20,22,34],[24,15,89,90],[82,38,106,90],[82,64,107,99],[10,67,86,99]]],
 [683,62153,340,[[3,15,27,44],[33,16,38,44],[33,177,192,233],[81,120,225,233],[81,90,100,108],[105,91,117,108],[105,9,174,161],[21,29,160,161],[21,35,64,71],[3,48,57,71]]]
];
const test=[];
for(const [p0,t0,H,rows0] of fixtures){
 const p=BigInt(p0),t=BigInt(t0),rows=rows0.map(r=>r.map(BigInt)),k=rows.length/2;
 ok(prime(p)&&p%3n===2n&&p>2n*BigInt(H)&&mod(t,p)===0n,'actual ambient raw and cubic-score signed isolation at old divisor p');
 ok(new Set(rows.flat()).size===6*k,'all actual lower roots private, canonical repeated plus roots only');
 for(let i=0;i<k;i++){
  const e=rows[2*i],g=rows[2*i+1],j=rows[2*((i+1)%k)];
  ok(e[3]===g[3]&&g[0]===j[0],'actual plus-head cycle');
  ok([e,g].every(([a,b,u,v])=>f(a)+f(v)-f(b)-f(u)===t),'same nonzero exact signed t in every physical row');
 }
 const {plus,minus}=shape(k);
 const prod=P=>P.reduce((acc,[i,j])=>mod(acc*guarded(i,j,rows,p),p),1n);
 const left=prod(plus),right=prod(minus);
 ok(left!==0n&&left===right,'genuine old compound single trace survives any prescribed character');
 let hol=null;
 if(k===5){
  hol=mod(guarded(0,6,rows,p)*guarded(2,8,rows,p)*inv(guarded(0,8,rows,p)*guarded(2,6,rows,p),p),p);
  ok(left===214n&&hol===652n,'literally same two shores, not a rank-one kernel/gauge');
 }
 test.push({k,p:String(p),t:String(t),trueDistinctRoots:6*k,positiveProduct:String(left),negativeProduct:String(right),nongaugeRectangle:hol===null?null:String(hol)});
}

function checkUnreconciledOldTrace(){
 const zz={"p":683,"t":109963,"m":265,"rows":[[6,50,160,163],[66,46,164,163],[66,92,108,123],[81,57,128,123],[81,102,141,151],[90,117,135,151],[90,69,114,106],[27,60,96,106],[27,153,183,214],[6,30,213,214]],"nongauge":[0,2,6,8]}, spec={"tries":0,"M":[["0","0","0","0","0","1","0","0"],["0","0","1","0","0","0","0","0"],["81974","72336","73382","10880","89623","42046","39839","95589"],["41525","76282","48298","27487","19631","2147","97937","9879"],["65186","97408","15728","57749","72999","62891","12262","6727"],["43939","26293","26080","78803","39643","24612","93979","72127"],["62217","75843","47643","44245","98792","37293","46936","44754"],["3769","34152","85058","85762","39546","97980","18087","40917"]],"mark":[13,19,13,11,17,29,29,19,37,59],"w":"1","t":"109963","p":"683"}, p=BigInt(zz.p),t=BigInt(zz.t),V=zz.rows.map(g=>g.map(BigInt));
 const {plus,minus}=shape(5),P0=[...plus,...minus];
 const H=spec.M.map(r=>r.map(BigInt)), A=H.map(r=>r.map(x=>mod(x,p)));
 for(let i=0;i<8;i++){
  let j=i;while(j<8&&A[j][i]===0n)j++;
  ok(j<8,'common actual H invertible modulo old p');
  if(i!==j)[A[i],A[j]]=[A[j],A[i]];
  for(let j=i+1;j<8;j++){const c=mod(A[j][i]*inv(A[i][i],p),p);for(let z=i;z<8;z++)A[j][z]=mod(A[j][z]-c*A[i][z],p);}
 }
 const W0=P=>P.reduce((r,[i,j])=>mod(r*guarded(i,j,V,p),p),1n);
 ok(W0(plus)===476n&&W0(minus)===476n,'actual old word contributes +1 for every old character');
 const rows=V.map(([a,b,u,v])=>{const d=a+v-b-u,Q=a*a+v*v-b*b-u*u;return{d,Q,a,Z:[d,a,a*a,a*a*a,t*a,d*d,Q]};});
 const dirs=P0.map(([i,j])=>{
  const e=rows[i],f=rows[j],d=e.d*f.d;
  ok(mod(d,p)!==0n&&e.d!==f.d&&e.a!==f.a,'same true clean full-direction chart');
  return[e.Q*f.d-f.Q*e.d,...e.Z.map((x,k)=>d*(x-f.Z[k]))];
 });
 const pols=dirs.map(d=>H.map(row=>row.reduce((a,x,j)=>a+x*d[j],0n)));
 ok(pols.every(g=>g[0]===t*g[1]&&mod(g[0],p)===0n&&mod(g[1],p)!==0n),'old simple root at zero, genuine ta/a jet');
 function imod(x,p){return (x%p+p)%p;}
function trim(x){while(x.length&&x.at(-1)===0)x.pop();return x;}
function ipow(a,e,p){let r=1;for(;e;e>>=1,a=imod(a*a,p))if(e&1)r=imod(r*a,p);return r;}
function rem(a,b,p){const inv=ipow(b.at(-1),p-2,p);a=a.slice();for(let i=a.length-1;i>=b.length-1;i--){const z=imod(a[i]*inv,p);if(z)for(let j=0;j<b.length;j++)a[i-b.length+1+j]=imod(a[i-b.length+1+j]-z*b[j],p);}return trim(a);}
function gcd(a,b,p){while(b.length)[a,b]=[b,rem(a,b,p)];return a;}
function mul(a,b,h,p){let x=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)x[i+j]=imod(x[i+j]+a[i]*b[j],p);return rem(x,h,p);}
function ppow(a,e,h,p){let r=[1];for(;e;e>>=1,a=mul(a,a,h,p))if(e&1)r=mul(r,a,h,p);return r;}
function irreducible(f,p){
 const pp=BigInt(p), h=trim(f.map(x=>Number((x%pp+pp)%pp)));if(h.length!==8)return false;
 let x=ppow([0,1],p,h,p), a=x.slice();while(a.length<2)a.push(0);a[1]=imod(a[1]-1,p);
 if(gcd(h,trim(a),p).length!==1)return false;
 for(let i=1;i<7;i++)x=ppow(x,p,h,p);return x.length===2&&x[0]===0&&x[1]===1;
}
function evalAt(f,w){let x=0n;for(let i=f.length-1;i>=0;i--)x=x*w+f[i];return x;}

 ok(pols.every((f,i)=>prime(BigInt(spec.mark[i]))&&irreducible(f,spec.mark[i])),'all ten degree-seven projectors irreducible over Q');
 const ad=x=>x<0n?-x:x, prod=(G,w)=>G.reduce((z,f)=>z*ad(evalAt(f,w)),1n);
 const w=BigInt(spec.w),x=prod(pols.slice(0,5),w),y=prod(pols.slice(5),w);
 ok(x!==y,'the same old-positive word fails complete projector Haar even at w=1');
 return {oldP:String(p),t:String(t),oldPhaseProduct:476,actualWiringEdges:P0.length,irreducibleReductionPrimes:spec.mark,nonmatchingProjectorLabel:String(w)};
}

console.log(JSON.stringify({perfectMatchingOddLengths:oddLengths,fixtures:test,irreconcilable:checkUnreconciledOldTrace()}));
