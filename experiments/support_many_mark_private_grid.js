'use strict';
// Two original native row primes, two switched column primes, six simultaneous ordinary-defect primes.
// Every endpoint is generated as a positive integer, not a formal root mod a product.
const ck=(v,s)=>{if(!v)throw Error(s)},mod=(x,m)=>((x%m)+m)%m,prime=x=>x>1&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(x))-1)},(_,k)=>k+2).every(y=>x%y),cube=x=>x*x*x;
const U=i=>[9n*(6n*i**3n-1n),9n*(6n*i**3n+1n),54n*i*i],V=j=>[4n*(6n*j**3n-1n),4n*(6n*j**3n+1n),24n*j*j],S=-1458n,L=-128n;
const t=j=>S-cube(V(j)[0]),u=i=>L-cube(U(i)[2]),h=([a,b,c,d])=>a+b-c-d,nu=([a,b,c,d])=>[a+b+c+d,a-b+c-d,a-b-c+d],g=x=>x*(x*x-1n)*(x*x-2n)*(x**4n-3n*x*x+1n),k=([x,y,z])=>x*x+y*y+z*z-x*y*z;
function crt(x,m,a,r){let v=0n;while(mod(x+v*m,r)!==mod(a,r))v++;return [x+v*m,m*r]}
function inverse(x,r){for(let j=1n;j<r;j++)if(mod(x*j,r)===1n)return j;throw Error('not a unit')}
function both(i,j){let [a,b,y]=U(i),[z,v,w]=V(j);return [[a,y,b,z],[1n,w,11n,v]]}
function tr(B,r){return nu(B).map(x=>mod(-2n*x*inverse(h(B),r),r))}
function ok(B,r){if(!mod(h(B),r))return false;let b=tr(B,r);return mod(k(b),r)!==4n&&b.every(x=>x!==0n)&&mod(g(b[0]),r)!==0n;}
let hor=[];for(let rr=23;hor.length<6;rr++)if(prime(rr)){let r=BigInt(rr);if(mod(t(3n),r)&&both(2n,3n).every(B=>ok(B,r)))hor.push(r)}
function safe(vals,r){let used=new Set();for(let z of vals){let v=mod(z,r);if(v===0n||used.has(String(v))||used.has(String(mod(-v,r))))return false;used.add(String(v))}return true}
function env(roots,r){return safe(roots,r)&&new Set(roots.map(a=>String(mod(cube(a),r)))).size===roots.length&&roots.every(a=>mod(cube(a),r)!==0n)}
let marks=[],taken=new Set(),q=[],p=[],idx=[0,0,0,0];
for(let mode=0;mode<4;mode++){let found=false;for(let rr=101;rr<12000&&!found;rr++){if(!prime(rr)||taken.has(rr)||rr%12!==(mode<2?1:11))continue;let r=BigInt(rr),isfront=mode<2;for(let a=1n;a<r&&!found;a++){let here=isfront?U(a):V(a);if(mod(isfront?u(a):t(a),r)!==0n||!env([1n,11n,...here],r))continue;let vals=Array(4),roots=[1n,11n,...here];vals[mode]=a;
  for(let slot=0;slot<4;slot++)if(slot!==mode){for(let v=1n;v<r;v++){let more=(slot<2?U:V)(v);if(mod(slot<2?u(v):t(v),r)&&env([...roots,...more],r)){vals[slot]=v;roots.push(...more);break}}}if(vals.filter(v=>v!==undefined).length<4)continue;marks.push([r,vals]);(isfront?q:p).push(r);taken.add(rr);found=true;}}
  ck(found,'original fresh prime');
}
let slots=[0,1,2,3].map(gate=>{let xx=0n,mm=1n;for(let [r,v] of [...marks,...hor.map(r=>[r,[2n,2n,3n,3n]]),[5n,[0n,0n,4n,4n]],[11n,[0n,0n,2n,2n]]]){[xx,mm]=crt(xx,mm,v[gate],r)}return xx+BigInt(gate+1)*mm;});
let [a,b,c,d]=slots,front=[U(a),U(b)],rear=[V(c),V(d)],roots=[1n,11n,...front.flat(),...rear.flat()];ck(new Set(roots.map(String)).size===14,'global private roots');
for(let [pr] of marks)ck(env(roots,pr),'globally unique scores and derivatives at each original mark');
let lg=hor.map(r=>new Set()),n=0,pads=[];
function pad(r,k){let cnt=0;for(let a of roots)for(let b of roots)if(a!==b&&mod(cube(a)-cube(b)-k,r)===0n)cnt++;let size=2**Math.floor(Math.log2(Number(r)));return Math.max(cnt,Math.ceil(roots.length**2/size))}
function distance(rn,start,end){const rr=Number(rn),m=x=>((x%rr)+rr)%rr,src=start.map(Number),dest=end.map(Number).join(','),qu=[src],ds=new Map([[src.join(','),0]]);for(let i=0;i<qu.length;i++){let [x,y,z]=qu[i],L=ds.get(qu[i].join(','));if(qu[i].join(',')===dest)return L;for(let v of [[m(y*z-x),y,z],[x,m(x*z-y),z],[x,y,m(x*y-z)],[y,x,z],[x,z,y]]){let k=v.join(',');if(!ds.has(k)){qu.push(v);ds.set(k,L+1)}}}return -1}
let distances=hor.map(r=>{let [left,right]=both(2n,3n);return distance(r,tr(left,r),tr(right,r))});ck(distances.every(d=>d>=1),'actual local Nielsen path in each finite regression');
for(let i=0;i<2;i++)for(let j=0;j<2;j++){let ii=slots[i],jj=slots[j+2],blocks=both(ii,jj);const [aa,bb]=blocks,[x1,x2,y]=front[i],[z,v,w]=rear[j],a0=cube(x1)-cube(x2),b0=cube(z)-cube(y),c0=1n-11n**3n,d0=cube(v)-cube(w),tt=t(jj),uu=u(ii);
ck(a0-b0===c0-d0&&a0-b0===tt&&a0-c0===uu&&mod(tt,p[j])===0n&&mod(uu,q[i])===0n&&mod(uu,p[j])!==0n&&mod(tt,q[i])!==0n,'original four chords');
pads.push(pad(p[j],a0)*pad(p[j],c0)*pad(q[i],a0)*pad(q[i],b0));const H=h(aa)-h(bb);ck(H===6n*(3n*ii-2n*jj)*(3n*ii+2n*jj)&&H!==0n,'nonzero ordinary determinant');
ck(mod(h(aa),5n)===0n&&mod(h(bb),5n)!==0n&&mod(tt,5n)!==0n&&mod(h(bb),11n)===0n&&mod(h(aa),11n)!==0n&&mod(tt,11n)!==0n,'opposed denominator support');
for(let k0=0;k0<hor.length;k0++){let r=hor[k0];ck(mod(H,r)===0n&&ok(aa,r)&&ok(bb,r),'third marks regular');let l0=mod(k(tr(aa,r)),r),l1=mod(k(tr(bb,r)),r);ck(l0===l1,'local level');lg[k0].add(String(l0))}n++}
ck(lg.every(a=>a.size===1),'whole grid single local level per r');
console.log(JSON.stringify({originalTriples:4,roots:roots.length,rectangles:n,native:p.map(Number),switched:q.map(Number),horizontal:hor.map(Number),oldPadProducts:pads,localDistances:distances,commonLevels:lg.map(a=>Number([...a][0])),oppositeDenominatorPrimes:[5,11],maxRootDigits:Math.max(...roots.map(x=>String(x).length))}));