// Exact finite checks of p-adic spacings and the signed four-color additive accounting.
// node experiments/check_native_moving_clusters_and_nonsingular_spacing.js
'use strict';
const ok=(v,w)=>{if(!v)throw Error(w);}, mod=(x,m)=>(x%m+m)%m;
function fac(x){let r=[];for(let p=2;p*p<=x;p++)if(x%p===0){let e=0;while(x%p===0){x/=p;e++;}r.push([p,e]);}if(x>1)r.push([x,1]);return r;}
function val(x,p){x=Math.abs(x);if(!x)return Infinity;let s=0;while(x%p===0){x/=p;s++;}return s;}
let polynomials=[[1,0,1,0],[1,0,-6,1],[2,6,4,3],[3,-6,18,-5],[-2,1,7,-3]],fibers=0,sharp=[];
for(let [a,b,c,e] of polynomials){let W=b*b-3*a*c;ok(W!==0,'wrong nonpure hypothesis');for(let d=2;d<=330;d++){const ff=fac(d),h=ff.reduce((H,[p,j])=>H*p**Math.max(0,Math.ceil(j/2-val(W,p)/4)),1),map=new Map();for(let x=0;x<d;x++){let r=mod(((a*x+b)*x+c)*x+e,d);if(!map.has(r))map.set(r,new Set());map.get(r).add(x%h);}for(let [r,cls] of map){ok(cls.size<=3**ff.length,'CRT class count');fibers++;}ok(h**4*Math.abs(W)+1e-8>=d*d,'global spacing');}}
for(const p of [5,7,11]){let a=1,b=0,c=-3,e=0;for(let j=2;j<=4;j++){let d=p**j,k=p**Math.ceil(j/2),r=mod(-2,d); // x=1 double root, (-2) simple.
ok(mod((1+k)**3-3*(1+k),d)===r,'actual double root lift');if(j%2===0){ok(mod((1+k/p)**3-3*(1+k/p),d)!==r,'spurious stronger double radius');sharp.push({p,j,d,step:k});}}}
let states=0,young=0;for(let d=3;d<=9;d++){for(let it=0;it<45;it++){let m=Array.from({length:d},(_,i)=>(i*i+17*i*it+it*it+5*i+4)%7),n=m.reduce((s,x)=>s+x,0);m=m.map(x=>x>=2?x:0);let P=m.reduce((s,x)=>s+x*x,0),minq=d%2?d:d/2;let z=Array(minq).fill(0);for(let i=0;i<d;i++)z[i%minq]+=m[i];let C=Array(minq).fill(0);for(let i=0;i<minq;i++)for(let k=0;k<minq;k++)C[(i+k)%minq]+=z[i]*z[k];let norm=C.reduce((a,x)=>a+x*x,0);ok(norm<=2*n*n*P,'four colors Young');young++;
for(const pat of [[3,3,2],[3,3],[4,2,2],[2,6],[4,4],[4]]){let mass=1,deg=0;for(const b of pat){mass*=m.reduce((s,x)=>s+x**(b/2),0);deg+=b;}ok(mass<=(n**(deg/2-2)*P)*(1+1e-10)+1e-6,'cluster interpolation');states++;}}}
const result={polynomials:polynomials.length,nonemptyFibers:fibers,spacingSharp:sharp,weightedPatternChecks:states,fourColorChecks:young};if(typeof console!=='undefined')console.log(JSON.stringify(result));result;