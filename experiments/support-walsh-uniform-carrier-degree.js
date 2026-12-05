'use strict';
const p=101, mod=x=>(x%p+p)%p;
function pow(x,n){let a=1;for(x=mod(x);n;n>>=1,x=x*x%p)if(n&1)a=a*x%p;return a;}
function bin(n,k){let c=1;for(let i=1;i<=k;i++)c=c*(n+1-i)/i;return c;}
function mons(d){let out=[];for(let j=0;j<=d;j++)for(let k=0;k<=d-j;k++)out.push([j,k,d-j-k]);return out;}
function key(a){return a.join(',');}
function mul(a,b){let C=new Map();for(const [i,x] of a)for(const [j,y] of b){ const k=key(i.split(',').map((e,k)=>Number(e)+Number(j.split(',')[k]))); C.set(k,mod((C.get(k)??0)+x*y));}return C;}
function rank(A){
 A=A.map(r=>r.slice());let r=0;
 for(let j=0;j<A[0].length&&r<A.length;j++){
  let i=r;while(i<A.length&&!A[i][j])i++;
  if(i===A.length)continue;
  [A[r],A[i]]=[A[i],A[r]];const inv=pow(A[r][j],p-2);for(let k=j;k<A[r].length;k++)A[r][k]=mod(inv*A[r][k]);
  for(i=r+1;i<A.length;i++)if(A[i][j]){const b=A[i][j];for(let k=j;k<A[i].length;k++)A[i][k]=mod(A[i][k]-b*A[r][k]);}
  r++;
 }
 return r;
}
function surfaceSlice(d,z){
 const c=new Map();
 for(let k=0;k<=d;k++)c.set(key([0,k,d-k]),mod(bin(d,k)*((-1)**(d-k))));
 c.set(key([1,1,d-2]),1);
 c.set(key([1,0,d-1]),p-1);
 c.set(key([0,0,d]),mod(c.get(key([0,0,d]))+z));
 return c;
}
function test(B,P,d) {
 const m=mons(d), inds=new Map(m.map((q,i)=>[key(q),i])),small=mons(d-1);
 const A=m.map(()=>Array(small.length+1).fill(0));
 for(let l=0;l<small.length;l++)for(const [v,c] of B) {const a=v.split(',').map((x,i)=>Number(x)+small[l][i]);A[inds.get(key(a))][l]=c;}
 for(const [v,c] of P)A[inds.get(v)][small.length]=c;
 return rank(A)===small.length;
}
const mkK=new Map([['0,1,0',1]]),mkJ=new Map([['1,0,0',1]]),mkW=new Map([['0,0,1',1]]),mkKW=new Map([['0,1,0',1],['0,0,1',p-1]]);
let matrices=0;
for(let d=3;d<=8;d++)for(const z of [0,1,4,17,31,53,80,100]){
 const P=surfaceSlice(d,z), alt=mul(mkK,P);
 for(const [B,out] of [[mkK,false],[mkJ,false],[mkW,false],[mkKW,z===0]]){if(test(B,P,d)!==out)throw Error('rank divisibility');matrices++;}
 for(const [B,out] of [[mkK,true],[mkJ,false],[mkW,false],[mkKW,z===0]]){if(test(B,alt,d+1)!==out)throw Error('axis control');matrices++;}
}
let lifts=0,records=0;
for(const κ of [-3,0,7]){
 const f=x=>x**3n+BigInt(κ)*x;
 for(let a=2n;a<=13n;a++)for(let b=2n;b<=13n;b++)for(let c=2n;c<=13n;c++)for(let d=2n;d<=13n;d++){
   if(new Set([a,b,c,d]).size!==4)continue;
   const j=a-b,k=c-d,g=f(a)-f(b),t=g-f(c)+f(d);
   if(!g||g===t||!t)continue;
   const arr=[[a,j,k,false,t,c+d],[b,j,k,true,t,c+d],[c,k,j,false,-t,a+b],[d,k,j,true,-t,a+b]];
   for(const [head,J,K,sgn,t0,mid] of arr){
     const G=sgn?f(head+J)-f(head):f(head)-f(head-J);
     if(4n*(G-t0)!==K*(3n*mid*mid+K*K+4n*BigInt(κ)))throw Error('literal orientation lift');
     lifts++;
   }
   records++;
 }
}
console.log(JSON.stringify({matrixTests:matrices,rawRecords:records,literalLifts:lifts}));
