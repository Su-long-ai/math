"use strict";
const f=x=>x*x*x+5*x,n0=49, ps=[59,61,67,71,73,79,83,89,97,101,103,107,109];
const b=x=>1n<<BigInt(x-1);
const oldPairs=[];
for(let i=1;i<=n0;i++)for(let j=i+1;j<=n0;j++)oldPairs.push([f(i)+f(j),b(i)|b(j)]);
const mark=new Map;
for(let p of ps)for(let t=-2*f(n0)+p;t<2*f(n0);t+=p){
 const u=t-t%p;
 if(u!==0&&u%(p*p)!==0){let M=mark.get(u)||[];if(!M.includes(p))M.push(p);mark.set(u,M)}
}
const name=new Map(), pending=new Map();
for(let i=0;i<oldPairs.length;i++)for(let j=0;j<oldPairs.length;j++){
 const [a,M]=oldPairs[i],[c,N]=oldPairs[j],t=a-c;
 if(!mark.has(t)||M&N)continue;
 let B=name.get(t);
 if(!B){B={p:mark.get(t),m:[]};name.set(t,B)}
 if(B.m.length>=12)continue;
 let A=pending.get(t);if(!A)pending.set(t,A=[]);
 const x=M|N;
 for(let y of A)if(!(x&y)&&!B.m.includes(x|y)){B.m.push(x|y);if(B.m.length===12)break}
 if(A.length<18&&!A.includes(x))A.push(x);
}
const chord=[];
for(let x=60;x<=80;x++)for(let y=60;y<=80;y++)if(x!==y)chord.push([x,y,f(x)-f(y)]);
const ordered=[...name].filter(([t,B])=>B.m.length).sort((a,b)=>a[0]-b[0]);
let ctr=0n,ans;
function pick(t,p,M,T,P,X,Y){
 if(T.length===5)return {T,P,X,Y};
 let lab=name.get(t);
 for(let [x,y,d] of chord){
  if(X.includes(x)||X.includes(y)||Y.includes(x)||Y.includes(y))continue;
  const u=t+d,R=name.get(u);
  if(!R||T.includes(u)||T.includes(-u)||!R.m.length)continue;
  for(let q of R.p){
   if(P.includes(q))continue;
   for(let m of R.m){
    if(m&M)continue;
    ctr++;
    const z=pick(u,q,M|m,[...T,u],[...P,q],[...X,x],[...Y,y]);
    if(z)return z;
   }
  }
 }
}
search:for(let [t,H] of ordered)for(let p of H.p)for(let m of H.m){
 ans=pick(t,p,m,[t],[p],[],[]);
 if(ans)break search;
}
if(!ans)throw Error("no full private 4-leg path");
if(new Set(ans.P).size!==5||new Set([...ans.X,...ans.Y]).size!==8)throw Error("missing privacy");
const G=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
for(let e of [1n,2n]){
  let d=ans.P.map((x,i)=>e===2n&&i%2===1?1n:e),p=ans.P.map(BigInt), M=p.reduce((s,x,i)=>s*x**d[i],1n);
  let w=0n;
  for(let i=0;i<5;i++)w+=BigInt(i+1)*(BigInt(ans.T[i])/p[i])*(M/p[i]**d[i]);
  if(G(w,M)!==1n)throw Error("a native prime cancelled");
}
console.log(JSON.stringify({ats:ordered.length,steps:ctr.toString(),path:ans}));