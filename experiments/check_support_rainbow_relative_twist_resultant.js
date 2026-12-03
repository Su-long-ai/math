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
function norm(i,j,off){const x=rows[i].slice(off,off+2),z=rows[j].slice(off,off+2);
 const L=sum(x)-sum(z),U=quad(x)-quad(z);return L**4n+3n*U*U;}
let scans=0,exc=0;
for(let off of [0,2]){
 const S=rows[0].slice(off,off+2),S2=rows[2].slice(off,off+2);
 for(let a=1n;a<=200n;a++){
  const P=poly(S,a),Q=poly(S2,a),R=res(P,Q);
  if(res(P,P)!==0n)throw Error("duplicate source resultant");
  if(!R){exc++;continue;}
  for(let b=1n;b<=400n;b+=3n){const v=evalp(P,b),w=evalp(Q,b),d=gcd(v,w);
   if(!d||R%d)throw Error("specialized resultant must contain true norm gcd");
   scans++;
  }
 }
}
const actual=[0,2].map(off=>{
 const T=rows[3].slice(off,off+2),S=rows[0].slice(off,off+2),S2=rows[2].slice(off,off+2),
       R=res(poly(S,T[0]),poly(S2,T[0])),D=gcd(norm(0,3,off),norm(2,3,off));
 if(!R||R%D)throw Error("true fixed target coordinate gcd");
 const N=norm(0,1,off)*norm(2,3,off),Q=norm(2,1,off)*norm(0,3,off);
 let v=0,k=N,l=Q;while(k%13n===0n){k/=13n;v++;}while(l%13n===0n){l/=13n;v--;}
 if(v!==1)throw Error("same old rough cycle should have nontrivial quartic holonomy");
 return {R:String(R),D:String(D),v};
});
console.log(JSON.stringify({scans,exc,actual}));
