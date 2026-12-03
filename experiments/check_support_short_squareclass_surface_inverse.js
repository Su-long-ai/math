// node experiments/check_support_short_squareclass_surface_inverse.js
'use strict';
const ck=(x,m)=>{if(!x)throw Error(m);},abs=x=>x<0n?-x:x;
function det(xs){
 const A=xs.map(r=>r.slice());let d=1n,s=1n;
 for(let i=0;i+1<A.length;i++){
   let j=i;while(j<A.length&&A[j][i]===0n)j++;
   if(j===A.length)return 0n;
   if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s;}
   const b=A[i][i];for(let j=i+1;j<A.length;j++){
     for(let l=i+1;l<A.length;l++){
       const t=b*A[j][l]-A[j][i]*A[i][l];ck(t%d===0n,'Bareiss divisibility');A[j][l]=t/d;
     } A[j][i]=0n;
   }
   d=b;
 }
 return s*A[A.length-1][A.length-1];
}
function* perm(a){
 if(!a.length){yield [];return;}
 for(let i=0;i<a.length;i++)for(const b of perm([...a.slice(0,i),...a.slice(i+1)]))yield [a[i],...b];
}
const row=t=>{
 const x=2n+18n*t**3n,z=18n*t**4n,y=z+6n*t;
 ck(x**3n-y**3n+z**3n===8n,'actual literal Mahler ternary row');
 return {x,y,z,t};
};
{
 const ps=Array.from({length:12},(_,i)=>row(5n+BigInt(i)));
 ck(new Set(ps.flatMap(o=>[o.x,o.y,o.z])).size===36,'genuine disjoint actual anchor sample');
 const X=ps.slice(0,6).map(p=>p.x),Y=ps.slice(6).map(p=>p.y);
 let ok=0,n=0;
 for(const ys of perm(Y)){
   const rows=X.map((x,i)=>{const y=ys[i];return [1n,x,y,x*x,x*y,y*y];});
   if(det(rows)!==0n)ok++;
   n++;
 }
 ck(n===720&&ok===n,'off-diagonal vertex-disjoint cross matching rank');
 console.log('genuine anchor cross-point degree-two full rank',ok,n);
}
{
 const target=[50n,70n],ps=[[51n,71n],[49n,66n],[53n,73n]],w=[1n,2n,3n];
 for(let i=0;i<3;i++){
   const [a,b]=ps[i];ck((target[0]-a)*(target[1]-b)===w[i]**2n,'literal unbranched signed lifts');
 }
 const U=[],UV=new Set(),V=[1n,2n,8n];
 for(let k=0;k<8;k++){
   const x=w.map((t,i)=>k&(1<<i)?-t:t),s=x.reduce((a,b)=>a+b,0n),
           v=x.reduce((a,b,i)=>a+b*V[i],0n);
   U.push(s);UV.add([s,v].join('/'));
 }
 ck(U.length===8&&new Set(U).size<8&&UV.size===8,'second linear sum repairs a genuine sign collision');
 console.log('degree-eight literal integer fibre, one-coordinate sign collisions repaired',new Set(U).size,UV.size);
}
{
 const points=[1n,2n,3n,4n,5n,6n].map(x=>[x,60n/x]);
 const L=points.map(([x,y])=>[1n,x,y,x*y]);
 ck(L.every(r=>r[0]*60n===r[3])&&det(L.slice(0,3).map(r=>r.slice(0,3)))!==0n,
    'literal fixed bilinear equation and rank three');
 const count=Array.from({length:60},(_,i)=>BigInt(i+1)).filter(x=>60n%x===0n).length;
 ck(count===12,'fixed nonzero bilinear divisor support');
 console.log('actual bilinear exception has a fixed nonzero divisor nucleus',count);
}
for(const m of [3,4,8,12]) {
 const k=100*m*m*m;
 const N=(m+2)*(m+1)/2,exceptional=4*m*N+2*m*m+8;
 ck(k>=2*N&&(1n<<BigInt(k-exceptional))>BigInt(m),'simultaneous low-degree projection bound');
}
console.log('exact degree and cross-matching reserve checks passed');
