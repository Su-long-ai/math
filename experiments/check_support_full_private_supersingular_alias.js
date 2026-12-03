'use strict';
const assert=require('node:assert/strict');
const D=67053441n;
const mod=(x,p)=>(x%p+p)%p;
function inv(x,p){x=mod(x,p);for(let i=1n;i<p;i++)if(mod(x*i,p)===1n)return i;throw Error('nonunit')}
function isPrime(p){if(p<2n)return false;for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return true;}
function val(x,p){assert(x!==0n);let e=0;while(x%p===0n){e++;x/=p;}return e}
const A=[1n,12n,9n,10n].map(c=>c*D);
const B=[[27612n,29141n],[29141n,2301n],[80350n,7059n],[78171n,9499n]].map(([a,b])=>{assert.equal(D%b,0n);return D/b*a});
const BS=[B[2],B[3],B[0],B[1]];
function roots(s,u){return [A.map(x=>s*x+6n*D*u),BS.map(x=>(s+u)*x-6n*D*u)]}
function row([x,y,z,w]){return{C:x**3n+y**3n,t:x**3n+y**3n-z**3n-w**3n,L:x+y-z-w,U:x*x+y*y-z*z-w*w,K:(x-z)*(x-w)*(y-z)*(y-w)}}
for(const b of [A,B]){const r=row(b);assert.deepEqual([r.t,r.L,r.U,r.K],[0n,-6n*D,-36n*D**2n,432n*D**4n])}
assert.equal(new Set([...A,...B]).size,8);
const H=[-91379957566003522801782760n,19556042665393704074766801n,88014214108923458824029201n,79884006950514631667065901n];
function poly(a,x){return a.reduceRight((v,c)=>v*x+c,0n)}
function addPoly(a,b,sgn){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+sgn*(b[i]??0n))}
function mult(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function reduce(poly,H,p){const a=poly.map(x=>mod(x,p)), f=H.length-1;for(let i=a.length-1;i>=f;i--){const z=mod(a[i]*inv(H[f],p),p);for(let j=0;j<=f;j++)a[i-f+j]=mod(a[i-f+j]-z*H[j],p)}return a.slice(0,f)}
const lins=[...A.map(x=>[x,6n*D]),...BS.map(x=>[x,x-6n*D])];
const cubes=lins.map(f=>mult(mult(f,f),f));
const hraw=addPoly(addPoly(cubes[0],cubes[1],1n),addPoly(cubes[4],cubes[5],1n),-1n);
assert(hraw.every((x,i)=>x*H[3]===H[i]*hraw[3]));
for(let i=0n;i<37n;i++)assert(mod(poly(H,i),37n)!==0n);
for(const fs of [lins,cubes])for(let i=0;i<8;i++)for(let j=0;j<i;j++)for(const e of [-1n,1n]){
  assert(reduce(addPoly(fs[i],fs[j],e),H,37n).some(x=>x!==0n));
}
const tpoly=[0n,-648n,-648n],t4=mult(mult(tpoly,tpoly),mult(tpoly,tpoly));
for(const K of [[432n],[432n,1728n,2592n,1728n,432n]]){
 const delta=addPoly(mult(mult(K,K),K).map(x=>64n*x),t4,1n);
 assert(reduce(delta,H,37n).some(x=>x!==0n));
}
function signedPrivacy(xs,p){
 if(xs.some(x=>mod(x,p)===0n))return false;
 for(let i=0;i<xs.length;i++)for(let j=0;j<i;j++)if(
 [xs[i]-xs[j],xs[i]+xs[j],xs[i]**3n-xs[j]**3n,xs[i]**3n+xs[j]**3n].some(x=>mod(x,p)===0n)
 )return false;
 return true;
}
function mark({L,U,t,K},p){
  assert(mod(64n*K**3n+t**4n,p)!==0n);
  const ee=3n*U,bb=-12n*L,cc=-18n*L*L,dd=-12n*L**3n+12n*t;
  const X=mod(dd**2n*inv(4n*ee**2n,p)-2n*cc*inv(3n,p),p);
  const Y=mod(dd**3n*inv(8n*ee**3n,p)-cc*dd*inv(2n*ee,p)+bb*ee,p);
  assert.equal(mod(Y*Y-X**3n-432n*K*X+432n*t*t,p),0n);
  return [X,Y];
}
function add(P,Q,a,p){
 if(P===null)return Q;if(Q===null)return P;
 const [x,y]=P,[z,w]=Q;if(x===z&&mod(y+w,p)===0n)return null;
 const m=x===z?mod((3n*x*x+a)*inv(2n*y,p),p):mod((w-y)*inv(z-x,p),p);
 const X=mod(m*m-x-z,p);return [X,mod(m*(x-X)-y,p)];
}
function short(P,a,p,h){let Q=null;for(let j=1;j<=h;j++){Q=add(P,Q,a,p);if(Q===null)return true;}return false}
const picked=[];
for(let r=503n;picked.length<12;r+=12n)if(isPrime(r)&&signedPrivacy([...A,...B],r)&&!short([16n,mod(-80n,r)],144n,r,Math.ceil(Number(r)**0.2)))picked.push(r);
let q,nu;
outer:for(let p=10007n;;p+=2n)if(isPrime(p))for(let x=1n;x<p-1n;x++){
 if(mod(poly(H,x),p)===0n&&signedPrivacy(roots(1n,x).flat(),p)){
   const rr=roots(1n,x).map(row);if(rr.every(z=>mod(64n*z.K**3n+z.t**4n,p)!==0n)){q=p;nu=x;break outer;}
 }
}
let p=q+1n;
while(p%12n!==11n||!isPrime(p)||!signedPrivacy([...A,...B],p))p++;
assert(q<p&&p<2n*q);
for(const k of [1,2,4,8,12]){
 const bank=picked.slice(0,k),R=bank.reduce((a,b)=>a*b,1n);
 let u;for(let c=1n;c<=30n;c++)if(mod(c*p*R,31n)===6n){u=c*p*R;break;}
 assert(u);
 const jump=31n*R;
 let s=1n+mod((u*inv(nu,q)-1n)*inv(jump,q),q)*jump;
 while(s<10000n*u||s%p===0n)s+=jump*q;
 const X=roots(s,u),Y=X.map(row),all=X.flat();
 assert(all.every(z=>z>0n)&&new Set(all).size===8);
 const h=Y[0].C-Y[1].C,t=-648n*D**3n*s*u*(s+u);
 assert.equal(Y[0].t,t);assert.equal(Y[1].t,t);
 assert.equal(Y[0].K,432n*D**4n*s**4n);assert.equal(Y[1].K,432n*D**4n*(s+u)**4n);assert(h!==0n);
 assert(val(t,p)===1&&t%q!==0n&&h%q===0n&&h%p!==0n);
 assert(signedPrivacy(all,p)&&signedPrivacy(all,q));
 for(const r of bank){
  assert.equal(val(t,r),1);assert.equal(val(Y[0].K-Y[1].K,r),1);
  assert(signedPrivacy(all,r));assert.equal(mod(Y[0].K,r),mod(Y[1].K,r));
  assert.deepEqual(mark(Y[0],r),mark(Y[1],r));
  const [U,V]=mark(Y[0],r),z=6n*D;
  assert.equal(mod(U*inv(z*z,r),r),16n);
  assert.equal(mod(V*inv(z**3n,r),r),mod(-80n,r));
 }
 assert.equal(mod(64n*Y[0].K**3n+t**4n,31n),0n);assert(Y[0].K%31n!==0n);
 assert(mod(64n*Y[1].K**3n+t**4n,31n)!==0n);
}
console.log('five true all-eight signed-private native p/q + growing SS CRT fixtures; equal long marked points, distinct nonisogenous exact curves; 112 no-alias polynomial certificates');
