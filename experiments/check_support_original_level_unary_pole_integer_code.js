
'use strict';
const abs=n=>n<0n?-n:n, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const Q=(n,d=1n)=>{if(!d)throw Error('zero denom');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),sub=([a,b],[c,d])=>Q(a*d-b*c,b*d);
const mul=([a,b],[c,d])=>Q(a*c,b*d),div=([a,b],[c,d])=>Q(a*d,b*c);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const mod=(a,m)=>(a%m+m)%m;
function fs(n){let o=new Set(),r=abs(n);for(let p=2n;p*p<=r;p++)while(r%p===0n){o.add(p);r/=p;}if(r>1n)o.add(r);return o;}
function crt(ar){let x=0n,m=1n;for(const [a,b] of ar){if(b===1n)continue;if(gcd(m,b)!==1n)throw Error('CRT');let z=0n;while(mod(x+m*z,b)!==mod(a,b))z++;x+=m*z;m*=b;}return [x,m];}
function read(x,m,H){let r=new Set();for(let a=-H;a<=H;a++)for(let b=1n;b<=H;b++){
 if(gcd(m,b)!==1n||mod(a-x*b,m))continue;const f=Q(a,b);r.add(f.join('/'));
}return r;}
const A=[1n,2n,3n,4n,5n,10n,17n,18n];
const E=[2n,3n,5n,10n],F=[1n,4n,17n,18n];
const f=x=>x*x*x;
function row([x,y,u,v]){
 const j=x-y,k=u-v,g=f(x)-f(y),h=f(u)-f(v),C=g+h,t=g-h;
 return {g,h,C,t,j,k,v:Q(j,k),P:g*h};}
const e=row(E),b=row(F),D=e.g-b.g,I=e.P-b.P;
if(e.t!==b.t||D!==e.h-b.h||I!==D*(e.g+b.g-e.t)||4n*I!==e.C*e.C-b.C*b.C||D!==44n||I!==-41272n)throw Error('actual recut');
if(e.C%149n||b.C%491n||D%11n)throw Error('wrong real marks');
const cs=Array.from({length:15},(_,i)=>100n+BigInt(i)).filter(c=>mod(c,11n)!==3n&&mod(c,11n)!==9n),B0=16384n;
const psi=u=>cs.reduce((s,c)=>add(s,div(Q(1n),sub(u,Q(c)))),Q(0n));
const Z=u=>add(Q(u.P),div(psi(u.v),Q(B0))),V=sub(Z(e),Z(b));
const frac=sub(V,Q(I));
if(4n*abs(frac[0])>=frac[1]||I!== (2n*V[0]+(V[0]>=0n?V[1]:-V[1]))/(2n*V[1]))throw Error('rounding');
function packet(u,opp){
 const fixed=fs(B0*e.t);for(const c of cs){for(const p of fs(opp[0]-c*opp[1]))fixed.add(p);for(const d of cs)if(d!==c)for(const p of fs(d-c))fixed.add(p);}
 return cs.map(c=>{
  let z=1n;for(const p of fs(u[0]-c*u[1]))if(!fixed.has(p))z*=p;
  if(V[1]%z)throw Error('lost true private prime');return [c,z];
 });
}
const [x,m]=crt(packet(e.v,b.v)),[y,n]=crt(packet(b.v,e.v)),H=18n;
if(gcd(m,n)!==1n||m<=2n*H*H||n<=2n*H*H)throw Error('need overheight');
const r=read(x,m,H),s=read(y,n,H);
if(r.size!==1||!r.has(e.v.join('/'))||s.size!==1||!s.has(b.v.join('/')))throw Error('failed read');
if(div(sub(psi(e.v),psi(b.v)),Q(B0)).some((a,i)=>a!==frac[i]))throw Error('not unary phase');
function candidates(C,rat){
 const out=[];for(const x of A)for(const y of A)for(const u of A)for(const v of A){
  if(x===y||u===v)continue;const X=[x,y,u,v],rr=row(X);if(rr.C===C&&eq(rr.v,rat))out.push(X);
 }return out;
}
let hits=[];
for(let a=1n;a<=abs(I);a++)if(I%a===0n)for(const d of [a,-a]){
 const G=I/d, c0=G+d,c1=G-d;
 for(const x of candidates(c0,e.v))for(const y of candidates(c1,b.v)){
  if(new Set([...x,...y]).size!==8)continue;const x0=row(x),y0=row(y);
  if(x0.t===y0.t&&x0.g-y0.g===d&&eq(sub(Z(x0),Z(y0)),V))hits.push([x,y]);
 }
}
if(!hits.some(h=>JSON.stringify(h,(_,x)=>typeof x==='bigint'?String(x):x)===JSON.stringify([E,F],(_,x)=>typeof x==='bigint'?String(x):x)))throw Error('arithmetic missed true octet');
const p=11n;
const rec=([a,b],p)=>{for(let x=0n;x<p;x++)if(mod(b*x-a,p)===0n)return x;throw Error('nonunit');};
if(rec(V,p)!==rec(frac,p))throw Error('Q|D does not kill I in this exact word');
console.log(JSON.stringify({t:e.t,D,I,V,ratios:[e.v,b.v],CRT:[m,n],matchedOctets:hits.length},(_,x)=>typeof x==='bigint'?String(x):x));
