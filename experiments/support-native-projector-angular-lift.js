"use strict";
const ok=(b,m)=>{if(!b)throw Error(m);};
const mod=(a,p)=>((a%p)+p)%p;
const pow=(a,m,p)=>{let z=1n;for(;m;m>>=1n,a=mod(a*a,p))if(m&1n)z=mod(z*a,p);return z;};
const inv=(a,p)=>pow(mod(a,p),p-2n,p);
const x=[4n,45n,7n,43n],y=[6n,118n,61n,112n];
function obs([a,v,b,u],kap=0n){
 const d=a+v-b-u; return [d,a*a+v*v-b*b-u*u,a**3n+v**3n-b**3n-u**3n+kap*d];
}
function inverse(A,p){
 const n=A.length, R=A.map((r,i)=>[...r.map(x=>mod(x,p)),...Array.from({length:n},(_,j)=>+(i===j)).map(BigInt)]);
 for(let i=0;i<n;i++){
  const j=R.findIndex((r,j)=>j>=i&&r[i]!==0n);ok(j>=i,'Vandermonde rank');
  [R[i],R[j]]=[R[j],R[i]];const u=inv(R[i][i],p);R[i]=R[i].map(a=>mod(a*u,p));
  for(let j=0;j<n;j++)if(j!==i){const v=R[j][i];R[j]=R[j].map((r,k)=>mod(r-v*R[i][k],p));}
 }
 return R.map(r=>r.slice(n));
}
const reports=[];
for(const [p,l,rev] of [[71n,17n,false],[149n,7n,true],[197n,12n,false]]){
 let a=rev?y:x,b=rev?x:y;
 const [d,Q,t]=obs(a),[e,J,t2]=obs(b);
 ok(t===11339n&&t===t2,'true exact paired level');
 const C=d*e*(d-e), N=V=>Q*e-d*V+l*C;
 ok(mod(N(J),p)===0n&&mod(C,p)!==0n,'original marked non-basepoint');
 ok(![d,e].some(x=>mod(x,p)===0n),'unit pivots');
 for(const fn of [x=>x,x=>x**3n]){
  const residues=[...a,...b].flatMap(x=>[mod(fn(x),p),mod(-fn(x),p)]);
  ok(!residues.includes(0n)&&new Set(residues).size===residues.length,'actual signed basepoint');
 }
 const A=Array.from({length:3},(_,r)=>b.slice(1).map((z,i)=>(i===0?1n:-1n)*[1n,2n*z,3n*z*z][r]));
 const B=inverse(A,p);
 const lift=(row,h,D)=>{
  const v=obs(row);
  const m=D.map((z,j)=>{ok((z-v[j])%h===0n,'known prior digit');return mod((z-v[j])/h,p);});
  return [row[0],...row.slice(1).map((z,i)=>z+h*mod(B[i].reduce((s,b,j)=>s+b*m[j],0n),p))];
 };
 const counts={1:new Map(),2:new Map(),3:0};
 for(let i=0n;i<p;i++){
  const c=lift(b,p,[e,J+i*p,t]);
  for(let j=0n;j<p;j++){
   const w=lift(c,p*p,[e,J+i*p+j*p*p,t]),[de,Qe,te]=obs(w);
   ok(w[0]===b[0]&&mod(de-e,p**3n)===0n&&mod(te-t,p**3n)===0n,'unchanged exact inputs through modulus');
   const v=mod(N(Qe),p**3n);ok(v%p===0n,'old mark stays attached');
   if(!v){counts[3]++;continue;}
   const k=v%(p*p)?1:2, z=mod(v/(p**BigInt(k)),p).toString();
   counts[k].set(z,(counts[k].get(z)||0)+1);
  }
 }
 for(const k of [1,2]){
  ok(counts[k].size===Number(p-1n),'all angular units');
  for(const [,count] of counts[k])ok(count===(k===1?Number(p):1),'exact equal angular weights');
  let sum=0;
  for(const [z,w] of counts[k])sum+=w*(pow(BigInt(z),(p-1n)/2n,p)===1n?1:-1);
  ok(sum===0,'nonprincipal quadratic angular mode cancels');
 }
 ok(counts[3]===1,'one unobserved deepest angular residue lift');
 reports.push({p:String(p),lambda:String(l),lifts:Number(p*p),depth1PerUnit:Number(p),depth2PerUnit:1});
}
console.log(JSON.stringify({t:11339,reports,total:reports.reduce((s,r)=>s+r.lifts,0)}));
