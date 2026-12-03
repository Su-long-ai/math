"use strict";
const p=29,q=1867,m=p*q;
const P=x=>x**3;
const roots=[3,5,6,7,2,11,14,16];
const mod=(x,r)=>(x%r+r)%r;
const fold=(x,r)=>Math.min(mod(x,r),r-mod(x,r));
const assert=(x,s)=>{if(!x) throw Error(s);};
assert(new Set(roots.map(x=>fold(P(x),p))).size===roots.length,"p score-clean");
assert(new Set(roots.map(x=>fold(P(x),q))).size===roots.length,"q score-clean");
const pairs=[];
for(const x of roots)for(const y of roots){const s=P(x)+P(y);pairs.push([mod(s,p),mod(s,q),s]);}
const polynomial=new Map();
for(const a of pairs)for(const b of pairs)for(const c of pairs)for(const d of pairs){
 if(a[0]!==b[0]||a[1]!==c[1]||d[0]!==c[0]||d[1]!==b[1])continue;
 const e=a[2]-b[2]-c[2]+d[2];
 polynomial.set(e,(polynomial.get(e)||0)+1);
}
let direct=0,off=0;
for(const a of pairs)for(const b of pairs)for(const c of pairs)for(const d of pairs){
 const t=a[2]-b[2],h=a[2]-c[2];
 if(t===c[2]-d[2]&&mod(t,p)===0&&mod(h,q)===0){direct++;
 if(h&&t&&mod(h,p)!==0&&mod(t,q)!==0)off++;
 }
}
assert(polynomial.get(0)===direct,"constant coefficient of the true carry matrix trace");
assert(off>0,"actual transverse two-prime raw corner fixture");
const u=.231,mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],ex=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)], add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const z=(tn,r,s)=> roots.map(x=>ex((tn+r/p+s/q)*P(x))).reduce(add,[0,0]);
for(const [r,s] of [[0,0],[5,2],[11,3]]) {
 const transform=pairs.map(([i,j,c])=>ex(u*c+r*i/p+s*j/q)).reduce(add,[0,0]);
 const root=z(u,r,s),other=mul(root,root);
 assert(Math.max(Math.abs(transform[0]-other[0]),Math.abs(transform[1]-other[1]))<1e-6,"actual two-dimensional convolution identity");
}
const first=[3,5,6,7],second=[2+m,11,14,16];
const up=a=>P(a[0])+P(a[3]),dn=a=>P(a[1])+P(a[2]);
const fake=(up(first)-dn(first))-(up(second)-dn(second));
assert(fake!==0 && fake%m===0,"false shifted rectangle retains masks but lies on nonzero Fourier carry");
assert(mod(up(first)-up(second),q)===0 && mod(up(first)-up(second),p)!==0,"false source still transverse");
console.log(JSON.stringify({p,q,n:roots.length,rawCRTZeroCarry:direct,strictBothAxes:off,numberOfCarryFrequencies:polynomial.size,nonzeroFalseCarry:fake}));
