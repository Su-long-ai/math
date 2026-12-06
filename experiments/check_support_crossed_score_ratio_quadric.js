'use strict';
// Independent reconstruction of the exact split-quadric receipt and a torsionless (2,2) fiber.
const assert=require('node:assert/strict');
const f=(x,k)=>x**3n+k*x, q=(x,y,k)=>x*x+x*y+y*y+k;
let integralCases=0;
for(const k of [-17n,0n,23n])for(let x=2n;x<10n;x++)for(let y=2n;y<10n;y++)for(let u=2n;u<10n;u++)for(let v=2n;v<10n;v++){
 if(new Set([x,y,u,v]).size!==4)continue;
 const j=x-y,r=u-v,G=f(x,k)-f(y,k),g=f(u,k)-f(v,k),C=G-g;
 if(!G||!g||!C)continue;
 const U=r*q(x,y,k),V=j*q(u,v,k);
 assert.equal(j*U,G*r);assert.equal(r*V,g*j);
 assert.equal(U*V,G*(G-C));
 integralCases++;
}
const x=29n,y=51n,u=21n,v=49n,C=126n,G=f(x,0n)-f(y,0n),U=(u-v)*q(x,y,0n),V=(x-y)*q(u,v,0n),X=[G,U,V,1n];
const F=[[1n,1n,2n,3n],[1n,2n,1n,3n],[2n,1n,3n,1n],[3n,3n,1n,-161630024640n]];
const QA=[[-2n,0n,0n,C],[0n,0n,1n,0n],[0n,1n,0n,0n],[C,0n,0n,0n]];
const quad=(M,x)=>M.reduce((S,A,i)=>S+A.reduce((s,a,j)=>s+a*x[i]*x[j],0n),0n);
assert.deepEqual(X,[-108262n,-137788n,-85162n,1n]);assert.equal(quad(F,X),0n);assert.equal(quad(QA,X),0n);
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
const mul=(a,b)=>{let z=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return z;};
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(z=>[x,...z])):[[]];
const det=M=>perms([0,1,2,3]).reduce((S,P)=>{
 let s=1n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(P[i]>P[j])s=-s;
 return add(S,P.reduce((v,j,i)=>mul(v,M[i][j]),[s]));
},[0n]);
const D=det(F.map((A,i)=>A.map((v,j)=>[v,QA[i][j]])));
assert.deepEqual(D,[323260049273n,1293040194880n,-484890153555n,-323260016772n,15876n]);
const examples=[];
for(const p of [5,11]){
 const red=x=>((x%p)+p)%p,inv=x=>Array.from({length:p},(_,i)=>i).find(i=>red(x*i)===1);
 const trim=b=>{while(b.length&&b.at(-1)===0)b.pop();return b;};
 const residues=D.map(x=>red(Number(x%BigInt(p))));
 assert.deepEqual(residues,p===5?[3,0,0,3,1]:[7,5,6,0,3]);
 let A=residues.slice(),B=trim(A.slice(1).map((x,i)=>red(x*(i+1))));
 while(B.length){
   let R=A.slice(), c=inv(B.at(-1));
   while(R.length>=B.length){
     let d=R.length-B.length,t=red(c*R.at(-1));
     B.forEach((v,i)=>R[i+d]=red(R[i+d]-t*v));trim(R);
   }
   A=B;B=R;
 }
 assert.equal(A.length,1);
 const P=Array.from({length:p},(_,i)=>[i,1]);P.push([1,0]);
 let count=0;
 for(const [a,b] of P)for(const [c,d] of P){
   const row=[a*c,a*d,b*c,inv(Number(C)%p)*(a*c-b*d)].map(x=>BigInt(red(x)));
   assert.equal(quad(QA,row)%BigInt(p),0n);
   if(quad(F,row)%BigInt(p)===0n)count++;
 }
 assert.equal(count,p===5?5:16);
 examples.push([p,count]);
}
assert(integralCases>1000);
console.log({integralCases, actual:[G,U,V].map(String), reductionCounts:examples, torsion:'none by good reduction'});
