"use strict";
const rows=[[27,437,174,238],[170,462,142,330],[245,369,39,55],[414,416,126,424]].map(a=>a.map(BigInt));
const edges=[[0,1],[2,1],[2,3],[0,3]],sum=x=>x[0]+x[1],quad=x=>x[0]*x[0]+x[1]*x[1];
const ab=x=>x<0n?-x:x;
function gcd(a,b){for(a=ab(a),b=ab(b);b;){const z=a%b;a=b;b=z;}return a;}
function poly(S,a){const L=sum(S)-a,U=quad(S)-a*a;
 return [L**4n+3n*U*U,-4n*L**3n,6n*L*L-6n*U,-4n*L,4n];}
function evalp(f,b){return f.reduceRight((x,y)=>x*b+y,0n);}
function res(F,G){
 const n=F.length-1,m=G.length-1,P=[];
 for(let i=0;i<m+n;i++){
  const L=Array(m+n).fill(0n),p=i<m?F:G,offset=i<m?i:i-m;
  for(let j=0;j<p.length;j++)L[offset+j]=p[p.length-1-j];
  P.push(L);
 }
 let prev=1n,s=1n;
 for(let k=0;k<n+m-1;k++){
  if(!P[k][k]){let a=k+1;while(a<n+m&&!P[a][k])a++;
   if(a===n+m)return 0n;
   [P[k],P[a]]=[P[a],P[k]];s=-s;
  }
  for(let i=k+1;i<n+m;i++)for(let j=k+1;j<n+m;j++){
   const u=P[i][j]*P[k][k]-P[i][k]*P[k][j];
   if(u%prev)throw Error("nonintegral Bareiss");
   P[i][j]=u/prev;
  }
  for(let i=k+1;i<n+m;i++)P[i][k]=0n;
  prev=P[k][k];
 }
 return s*P[n+m-1][n+m-1];
}

const all=rows.map(x=>x.slice(0,2));
let good=0,rest=0;
for(let a=1n;a<=200n;a++){
 const f=all.map(S=>poly(S,a)); let ok=true;
 for(let j=0;j<f.length;j++){
  const df=f[j].slice(1).map((v,k)=>v*BigInt(k+1));
  if(res(f[j],df)===0n)ok=false;
  for(let l=0;l<j;l++)if(res(f[j],f[l])===0n)ok=false;
 }
 if(ok)good++;else rest++;
}
function sqClass(n){
 const S=new Set;
 for(let p=2n;p*p<=n;p++)while(n%p===0n){
  n/=p;if(S.has(p))S.delete(p);else S.add(p);
 }
 if(n>1n)S.add(n);return S;
}
function xor(a,b){let o=new Set(a);for(const p of b){if(o.has(p))o.delete(p);else o.add(p);}return o;}
function rank(N){
 const basis=new Map;
 for(let a of N)while(a.size){
  const top=[...a].reduce((x,y)=>x>y?x:y,0n);
  if(!basis.has(top)){basis.set(top,a);break;}
  a=xor(a,basis.get(top));
 }
 return basis.size;
}
const a=11n,b0=17n;
const f=all.map(S=>poly(S,a));
const rootclass=f.map(x=>sqClass(evalp(x,b0)));
function test(b){
 const Q=f.map((x,i)=>xor(sqClass(evalp(x,b)),rootclass[i]));
 const V=[xor(Q[0],Q[1]),xor(Q[1],Q[2]),xor(Q[2],Q[3])];
 return rank(V);
}
if(test(b0)!==0)throw Error("ratio constants should make the real base target a solution");
let sample; for(let b=19n;b<118n;b++)if(test(b)===3){sample=String(b);break;}
if(!sample||good<190)throw Error("expected an independent numeric specialization and generic branch good set");
console.log(JSON.stringify({sources:all.map(x=>x.map(String)),good,rest,rationalSolution:[String(a),String(b0)],independentSpecialization:[String(a),sample],rank:3}));
