// node experiments/original-projective-two-cut-square-sieve.js
'use strict';
const ck=(a,s)=>{if(!a)throw Error(s)}, f=x=>x*x*x, mod=(x,p)=>(x%p+p)%p;
const ps=[31,37,41,43,47,53,59,61],C=1449,N=27,R=[];
for(let a=1;a<=N;a++)for(let y=1;y<=N;y++)for(let A=1;A<=N;A++)for(let Z=1;Z<=N;Z++){if(new Set([a,y,A,Z]).size!==4)continue;let j=a-y,r=A-Z;if(f(a)-f(y)-f(A)+f(Z)!==C||4*C-j**3+r**3===0)continue;
R.push({a,y,A,Z,j,r,U:1+mod(a+y+A+2*Z,7),V:1+mod(a+2*y+A+Z,7)});}
let leg=(v,p)=>{v=mod(v,p);if(!v)return 0;for(let i=1;i<p;i++)if(mod(i*i,p)===v)return 1;return -1};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), inv=(x,m)=>{let t=0,nt=1,r=m,nr=mod(x,m);while(nr){let q=Math.floor(r/nr);[r,nr]=[nr,r-q*nr];[t,nt]=[nt,t-q*nt]}return mod(t,m)};
let M=R.length, all=Array.from({length:M},()=>Array(M).fill(0)),ss=0,diag=0,squares=0,positive=0;
for(let i=0;i<M;i++)for(let j=0;j<M;j++){let e=R[i],v=R[j],z=(e.j*v.j-e.r*v.r)*e.U*v.V,arr=ps.map(q=>(e.r*v.j)%q?leg(z,q):0),S=arr.reduce((a,b)=>a+b,0);all[i][j]=S;ss+=S*S;diag+=arr.reduce((a,b)=>a+b*b,0);
if(z>0&&Math.floor(Math.sqrt(z))**2===z){squares++;positive+=S*S;ck(arr.every(x=>x>=0),'genuine square contribution');}}
let cross=0,maxRatio=0,foldPairs=0;
for(let p of ps)for(let q of ps){if(p===q)continue;let d=p*q,Rr=new Map,Bb=new Map,rN=new Map,bN=new Map;let fadd=(a,k,s)=>a.set(k,(a.get(k)||0)+s);
for(let e of R){if(gcd(e.r*e.U,d)===1){let u=mod(e.j*inv(e.r,d),d);fadd(Rr,u,leg(e.U*e.r,p)*leg(e.U*e.r,q));fadd(rN,u,1);}
if(gcd(e.j*e.V,d)===1){let v=mod(e.r*inv(e.j,d),d);fadd(Bb,v,leg(e.V*e.j,p)*leg(e.V*e.j,q));fadd(bN,v,1);}}
let K=0;for(let [u,w] of Rr)for(let [v,z] of Bb)K+=w*z*leg(u-v,p)*leg(u-v,q);
let raw=0;for(let e of R)for(let v of R){let z=(e.j*v.j-e.r*v.r)*e.U*v.V;if(gcd(e.r*v.j,d)===1)raw+=leg(z,p)*leg(z,q);}
ck(raw===K,'same-physical-pair kernel, not free model');cross+=K;let l2=a=>[...a.values()].reduce((s,z)=>s+z*z,0);
let bound=Math.sqrt(d*l2(Rr)*l2(Bb));ck(Math.abs(K)<=bound+1e-8,'primitive two-prime Paley contraction');maxRatio=Math.max(maxRatio,Math.abs(K)/(bound||1));foldPairs+=l2(rN)+l2(bN);}
ck(ss===diag+cross&&positive<=ss,'complete square sieve expansion');console.log(JSON.stringify({C,M,pairs:M*M,squares,positiveSquareMass:positive,ss,diag,cross,foldPairs,maxRatio}));