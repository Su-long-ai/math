'use strict';
// BigInt exercise of literal word stripping and the 3-torsion transform
// on genuine crossed-lag rows, never on arbitrary independent residues.
function ok(v,m){if(!v)throw new Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const t=a%b;a=b;b=t;}return a;}
function Q(a,b=1n){ok(b!==0n,"bad denominator");const g=gcd(a,b);if(b<0n)return [-a/g,-b/g];return [a/g,b/g];}
const add=(u,v)=>Q(u[0]*v[1]+u[1]*v[0],u[1]*v[1]);
const sub=(u,v)=>Q(u[0]*v[1]-u[1]*v[0],u[1]*v[1]);
const mul=(u,v)=>Q(u[0]*v[0],u[1]*v[1]);
const div=(u,v)=>Q(u[0]*v[1],u[1]*v[0]);
const eq=(u,v)=>u[0]===v[0]&&u[1]===v[1];
function pow(u,n){return Q(u[0]**BigInt(n),u[1]**BigInt(n));}
const one=Q(1n),two=Q(2n),four=Q(4n),sixteen=Q(16n);
function run(kappa) {
 const roots=Array.from({length:17},(_,i)=>BigInt(i-8));
 const f=x=>x*x*x+kappa*x, chords=[];
 for(const x of roots)for(const y of roots) if(x!==y&&f(x)!==f(y))chords.push([x,y,x-y,f(x)-f(y)]);
 const layers=new Map();
 for(const u of chords)for(const v of chords){
   const C=u[3]-v[3];
   if(!C||u[2]===v[2]||new Set([...u.slice(0,2),...v.slice(0,2)]).size<4)continue;
   if(!layers.has(C))layers.set(C,[]);
   layers.get(C).push([u,v]); 
 }
 let physical=0, models=0;
 for(const [C,rows] of layers){
   const sites=new Map();
   for(const [u,v] of rows){
     const [a,b]=Q(v[2],u[2]);sites.set(a+"/"+b,Q(a,b));
   }
   if(sites.size<4) continue;
   const [R1,R2,R3]=sites.values(), sites3=[R1,R2,R3], b=sites3.map(t=>div(one,t));
   const lam=div(sub(b[1],b[0]),sub(b[1],b[2]));
   const le=mul(Q(-1n),mul(R1,mul(R2,R3)));
   for(let i=0;i<Math.min(rows.length,12);i++){
     const [e,g]=rows[i], [u,v]=rows[rows.length-1-i];
     const [j,r,k,s]=[e[2],g[2],u[2],v[2]];
     const R=Q(r,j), B=Q(s,k);
     if(!eq(mul(R,B),one)&&new Set([...e.slice(0,2),...g.slice(0,2),...u.slice(0,2),...v.slice(0,2)]).size===8){
       ok(e[3]-u[3]===g[3]-v[3],"real original scalar equality");
       const H=Q(C*(j*k-r*s),(j-r)*(k-s)), w=mul(H,Q(k*s));
       ok(eq(w,mul(mul(Q(C*j,j-r),Q(k*k*s,k-s)),sub(one,mul(R,B)))),"literal Hks factorization");
       ok(eq(mul(w,Q((j-r)*(k-s),C*k*s)),Q(j*k-r*s)),"literal original product word");
       physical++;
     }
     const P=sites3.map(t=>sub(one,mul(t,B))).reduce(mul,one);
     if(P[0]===0n)continue;
     const z=div(sub(B,b[0]),mul(lam,sub(B,b[2])));
     const Y=div(one,sub(B,b[2]));
     const N=div(mul(le,pow(lam,2)),mul(P,sub(one,lam)));
     ok(eq(pow(Y,3),mul(N,mul(z,sub(z,one)))),"literal moving cubic twist");
     const X=mul(four,mul(N,Y)), V=mul(four,mul(pow(N,2),sub(mul(two,z),one)));
     ok(eq(pow(V,2),add(pow(X,3),mul(sixteen,pow(N,4)))),"rational 3-torsion transform");
     models++;
   }
 }
 ok(physical>0&&models>0,"need true test fixtures");
 return {kappa:String(kappa),distinctEightPhysicalWords:physical,actualRationalCubicTwists:models};
}
for(const k of [-2n,0n,5n]) console.log(JSON.stringify(run(k)));
