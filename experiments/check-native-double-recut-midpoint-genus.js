'use strict';
// node experiments/check-native-double-recut-midpoint-genus.js
const assert=(x,s)=>{if(!x)throw Error(s);};
let results=[];
for(const p of [7,11,13,17,19,23,29,31,43,53,59,61]){
 const r=x=>((x%p)+p)%p, tr=a=>{a=a.map(r);while(a.length&&!a.at(-1))a.pop();return a;};
 const s=(a,b)=>tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0)+(b[i]??0)));
 const k=(a,u)=>tr(a.map(x=>x*u)), sub=(a,b)=>s(a,k(b,-1));
 const m=(a,b)=>{let c=new Array(a.length+b.length).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=r(c[i+j]+x*y)));return tr(c);};
 const sq=a=>m(a,a), cube=a=>m(a,sq(a));
 const inv=x=>{for(let t=1;t<p;t++)if(r(x*t)===1)return t;throw Error('zero inverse');};
 function dv(a,b){a=tr(a);b=tr(b);let q=new Array(Math.max(0,a.length-b.length+1)).fill(0);
   while(a.length>=b.length){const d=a.length-b.length,c=r(a.at(-1)*inv(b.at(-1)));q[d]=c;a=sub(a,[...new Array(d).fill(0),...k(b,c)]);}
   return [tr(q),a];
 }
 function gcd(a,b){while(b.length){[a,b]=[b,dv(a,b)[1]];}return k(a,inv(a.at(-1)));}
 const der=a=>tr(a.slice(1).map((x,j)=>x*(j+1)));
 // F=t^3, h=1, S=-44; the true eight roots are (1,2,3,4; 13,9,6,12).
 const X=[7,1,inv(45),r(-2*inv(675))], Y=tr([37,0,0,r(-37*inv(2025))]);
 const N0=sub(sub(k(cube(Y),4),cube(X)),s(k(X,88),[1936]));
 const N1=s(k(sq(X),3),k(X,88));
 const norm=s(sub(sq(N0),m(N0,N1)),m(sub([1],X),sq(N1)));
 const [reduced,rem]=dv(norm,sq(Y));
 const score=(a,b,c,d)=>a**3-b**3+c**3-d**3;
 assert(score(1,2,3,4)===-44&&score(13,9,6,12)===-44,'real octet');
 assert(!rem.length,'squared Y factor on true upper cover');
 const clean=(Y.length===4)&&gcd(Y,der(Y)).length===1&&gcd(sub(k(X,4),[3]),der(k(X,4))).length===1;
 const twelve=clean&&reduced.length===13&&gcd(reduced,der(reduced)).length===1&&gcd(Y,reduced).length===1;
 results.push({p,clean,degree:reduced.length-1,twelve});
}
assert(results.filter(a=>a.twelve).length>=3,'actual smooth examples');
if(typeof console!=='undefined')console.log(JSON.stringify(results));
results;