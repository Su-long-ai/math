'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>(x%p+p)%p,abs=x=>x<0n?-x:x;
function order(z,p){let a=0;assert(z);while(z%p===0n){z/=p;a++;}return a;}
let KAP=0n;const F=x=>x*x*x+KAP*x;
function rows(d,D,o){const m=(d*d-D*D-1n)/2n;return [
 [3n*d+8n,3n*d+2n,5n*d+10n,5n*d+8n],
 [m+3n,m+d-o*D,m-d-o*D,m+1n-2n*o*D]];}
function recuts([x,y,u,v]){
 const a=x,b=-y,c=-u,d=v;
 const h=(a,b)=>a*a-a*b+b*b+KAP;
 const N=(a,b,c,d)=>-(c+d)*h(a,b)-(a+b)*h(c,d);
 return[F(a)+F(b)+F(c)+F(d),N(a,b,c,d),N(a,c,b,d)];}
function literal([x,y,u,v],[X,Y,U,V]){
 const j=x-y,k=u-v,r=X-Y,s=U-V,C=F(x)-F(y)-F(X)+F(Y),D=(j-r)*(k-s),N=j*k-r*s;
 return {C,D,N,k,s,A:C*D*N*k*s,H:[C*N,D],W:[C*N*k*s,D]};}
function K(t,x,y,b){return t*t*(x-y)**2n*b*b-2n*t*(x+y)*(x*y-t*t)*b+(x*y+t*t)**2n;}
function disc(t,x,y){return (2n*t*(x+y)*(x*y-t*t))**2n-4n*t*t*(x-y)**2n*(x*y+t*t)**2n;}
function early(t,x,u,v){const B=(x*x+t*t)**2n,D=4n*t*x*(x*x-t*t);
 return (u-v)**2n*B*B-2n*(u+v)*(u*v-1n)*B*D+(u*v+1n)**2n*D*D;}
function crt(cells){let r=0n,M=1n;for(const [a,p] of cells){let v=0n;while(mod(r+M*v,p)!==a){v++;assert(v<p);}r+=M*v;M*=p;}return r;}
const d1=3n*5n*7n*13n*43n*89n*107n,d2=2n*7n*11n*13n*29n*43n*59n;
assert.equal(disc(64n,-5760n,-150n),d1*(2n**19n*3n*5n)**2n);
assert.equal(disc(64n,-5568n,-118n),d2*(2n**20n*9n)**2n);
const knownPlus=literal(...rows(2n,1n,1n)),knownMinus=literal(...rows(2n,1n,-1n));
assert.equal(mod(knownPlus.A,289n),255n);assert.equal(mod(knownMinus.A,289n),196n);

function exercise(pp,depth,d0,make,nonordinary){const Q=pp[0]*pp[1],D=Q**depth;
let base;
for(let z=2n;z<2n*289n*Q;z+=2n)if(mod(z,Q)===d0){
 const a=literal(...make(z,D,1n)).A,b=literal(...make(z,D,-1n)).A;
 if(a&&b&&order(a,17n)===1&&order(b,17n)===0){base=z;break;}
}
assert(base);let d=base;while(d<=4n*D)d+=2n*289n*Q;
const [E,P]=make(d,D,1n),[,R]=make(d,D,-1n);assert.equal(P[0],R[0]);
assert.equal(new Set([...E,...P,...R]).size,11);
for(const x of [...E,...P,...R])assert(x>D);
for(let j=0;j<4;j++)assert.equal(mod(P[j]-R[j],D),0n);
const e=recuts(E),t=e[0],f=[recuts(P),recuts(R)];
assert.equal(t,12n*d*d+16n+4n*KAP);
const od=([x,y,u,v])=>x-y-u+v;
assert.equal(od(P),od(R));assert.equal(od(P),4n);
if(nonordinary){assert.equal(od(E),16n-6n*d-(KAP===16n?24n:0n));assert(od(E)!==od(P));}
for(const r of f)assert.equal(r[0],t);
const A=[literal(E,P),literal(E,R)];
assert.equal(order(A[0].A,17n),1);assert.equal(order(A[1].A,17n),0);
for(let i=1;i<=2;i++)assert.equal(mod(f[0][i]-f[1][i],D),0n);
for(const k of ['C','D','N','s','A'])assert.equal(mod(A[0][k]-A[1][k],D),0n);
for(const k of ['H','W'])assert.equal(mod(A[0][k][0]*A[1][k][1]-A[1][k][0]*A[0][k][1],D),0n);
const append=[[],[],[]];
let units=0,simple=0,attachments=0,bases=0;
for(const p of pp){
 for(const V of [P,R]){
  const aa=[...E,...V].map(x=>mod(x,p)).map(z=>z+z<p?z:p-z);
  assert(!aa.includes(0n));assert.equal(new Set(aa).size,8);
 }
 for(const r of [e,...f]){
  const [t,x,y]=r,L=2n*t-x-y,g=x-y;
  assert(mod(t*x*y*(x*x-t*t)*(y*y-t*t)*g*(L+5n*g)*(L-5n*g),p));
  for(const n of [x,y])assert(mod((n+t)*(n-t)*n,p));
 }
 assert(mod((e[1]-f[0][1])*(e[2]-f[0][2])*A[0].A*A[1].A,p));units++;
 const roots=[];
 for(const i of [1,2]){
  const v=[];
  for(let b=0n;b<p;b++)if(mod(K(t,e[i],f[0][i],b),p)===0n)v.push(b);
  assert.equal(v.length,2);roots.push(v);bases++;
 }
 for(const [j,i,b0] of [[0,1,roots[0][0]],[1,1,roots[0][1]],[2,2,roots[1][0]]]){
  let t0;
  for(let b=b0;b<p*p;b+=p)if(f.every(r=>mod(K(t,e[i],r[i],b),p*p)!==0n)){t0=b;break;}
  assert(t0!==undefined);append[j].push([t0,p*p]);
 }
}
let [T1,T2,T3]=append.map(crt),hit=false;
for(let a=0n;a<=12n&&!hit;a++)for(let b=0n;b<=12n&&!hit;b++){
 const u=T1+a*Q*Q,v=T2+b*Q*Q;
 if([e,...f].every(r=>early(t,r[1],u,v)!==0n)){T1=u;T2=v;hit=true;}
}
assert(hit);assert.equal([T1,T2,T3].length,3);
for(const p of pp){
 assert(mod(T1-T2,p));
 for(const r of [e,...f]){
  assert.equal(mod(early(t,r[1],T1,T2),p),0n);attachments++;
 }
 for(const r of f)for(const [i,B] of [[1,T1],[1,T2],[2,T3]]){
  assert.equal(order(K(t,e[i],r[i],B),p),1);simple++;
 }
}
assert.equal(simple,12);assert.equal(attachments,6);assert.equal(bases,4);
console.log({Q:String(Q),depth:Number(depth),D:String(D),d:String(d),t:String(t),valuation17:A.map(o=>order(o.A,17n)),E:E.map(String),P:P.map(String),R:R.map(String),calibrations:[T1,T2,T3].map(String),units,simple,attachments,bases,ordinaryDisplacement:String(od(E)-od(P))});
}
exercise([71n,103n],3n,2n,rows,false);
const taxicab=(d,D,o)=>[[d+2n,9n*d-18n,10n*d-20n,12n*d-24n],rows(d,D,o)[1]];
const D1=-3n*5n*13n*19n*23n*83n*191n,D2=-3n*7n*13n*29n*59n*71n*97n;
assert.equal(disc(208n,15600n,-1702n),D1*(2n**15n*3n*5n*13n**2n*37n)**2n);
assert.equal(disc(208n,15312n,-1638n),D2*(2n**16n*3n*5n*11n*13n**2n)**2n);
// The universal construction's separating congruences, independent of the small numerical bank.
assert.equal(mod(literal(...taxicab(8n,1n,1n)).A,289n),204n);
assert.equal(mod(literal(...taxicab(8n,1n,-1n)).A,289n),149n);
exercise([73n,131n],3n,4n,taxicab,true);

KAP=16n;
const shiftedTaxicab=(d,D,o)=>[taxicab(d+4n,D,o)[0],rows(d,D,o)[1]];
const C1=-2n*3n*11n*13n*31n*83n*107n*127n*263n*883n*1019n;
const C2=-2n*7n*11n*13n*23n*37n*47n*113n;
assert.equal(disc(272n,534416n,-1766n),C1*(2n**15n*3n*7n*17n)**2n);
assert.equal(disc(272n,522512n,-1702n),C2*(2n**17n*3n*5n*17n**3n*31n)**2n);
assert.equal(mod(literal(...shiftedTaxicab(22n,1n,1n)).A,289n),170n);
assert.equal(mod(literal(...shiftedTaxicab(22n,1n,-1n)).A,289n),22n);
exercise([53n,109n],3n,4n,shiftedTaxicab,true);
