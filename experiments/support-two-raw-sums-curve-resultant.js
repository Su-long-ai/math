// Exact four-root check for a moving two-raw-sum curve and its early head norm.
const yes=(v,m)=>{if(!v)throw Error(m);};
const f=(x,k=0n)=>x*x*x+k*x;
const F=(s,t)=>s*s-26n*s+670n+17n*t;
const C=-4808n;
function evalR(x,C,k=0n) {
  // Mod F(s,0)=s²−26s+670, the pinned score f(x)+f(s−x)−C
  // has coefficients c0=−17420+2010x−C and c1=6−78x+3x²+k.
  const a=-17420n+2010n*x-C,b=6n-78n*x+3n*x*x+k;
  return a*a+26n*a*b+670n*b*b;
}
const rows=[[1n,25n,28n,32n],[2n,12n,18n,14n]];
for(const [a,y,A,Z] of rows){
 const s=a+Z,t=-y-A;
 yes(f(a)-f(y)-f(A)+f(Z)===C,'true same nonzero level');
 yes(F(s,t)===0n,'both actual raw sums lie on the curved feature');
 const R=evalR(a,C);yes(R!==0n&&R%t===0n,'actual t divides one-head pre-read resultant');
}
const N=32n, hits=[], other=[];
for(let a=1n;a<=N;a++)for(let y=1n;y<=N;y++)for(let A=1n;A<=N;A++)for(let Z=1n;Z<=N;Z++){
 if(new Set([a,y,A,Z]).size<4||f(a)-f(y)-f(A)+f(Z)!==C)continue;
 const s=a+Z,t=-y-A;if(F(s,t)!==0n)continue;
 yes(evalR(a,C)%t===0n,'resultant captures every exhaustive proper true row');
 hits.push([a,y,A,Z].map(String));
}
yes(rows.every(r=>hits.some(s=>s.join()===r.join())),'first physical rows present');
// F0(s)=s−5 has the two exceptional head roots 1,4 at C=65; s0=0
// never gives a head exception for C≠0 by oddness.
for(let x=-40n;x<=40n;x++)if(f(x)+f(5n-x)===65n)other.push(Number(x));
yes(other.join()==='1,4'&&f(9n)+f(-9n)!==65n,'bounded exceptional head mechanism');
console.log(JSON.stringify({C:Number(C),F:'s²−26s+670+17t',trueRows:hits.length,attachedResultants:rows.map(r=>String(evalR(r[0],C))),exceptionalHeads:other}));
