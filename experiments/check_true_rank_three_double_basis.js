// Vandermonde-type moving rank-three witnesses on 8 genuinely disjoint cubic roots.
const f=x=>x*x*x+x,M=10000000000n,abs=x=>x<0n?-x:x,mod=(x,s)=>(x%s+s)%s;
const d3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const det=(x)=>d3(...x.slice(1).map(v=>v.map((a,b)=>a-x[0][b])));
let by=new Map;for(let x=1;x<=19;x++)for(let y=x+1;y<=19;y++){const k=x*x+y*y;let v=by.get(k)||[];v.push([x,y]);by.set(k,v)}
let count=0,quarters=0,disjoint=0,conds=0;
for(let v of by.values())for(let i=0;i<v.length;i++)for(let l=0;l<i;l++){let [a,b]=v[i],[c,d]=v[l];if(new Set([a,b,c,d]).size!==4)continue;
let r=[a,-a,b,-b,c,-c,d,-d].map(BigInt),Z=r.map(t=>f(M+t)),s=6n,t=3n*M*M+2n,vv=3n*M;
let Ic=r.map(x=>[(x*x*x-x)/6n,x,x*x]),J=r.map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b),K=2n*J*J*J,B=2n*J,C=J*J;
let D1=(K+B-1n)/B,D2=(K+C-1n)/C,h1=mod(t,s)+s*D1*((t-mod(t,s))/(s*D1)),h2=mod(vv,s)+s*D2*((vv-mod(vv,s))/(s*D2));
let X=Ic.map(([i,j,k])=>[i+((t-h1)/s)*j+((vv-h2)/s)*k,j,k]);if(Z.some((z,h)=>z!==f(M)+s*X[h][0]+h1*X[h][1]+h2*X[h][2]))throw Error('shear');
let sum=Z.slice(0,4).reduce((a,b)=>a+b)-Z.slice(4).reduce((a,b)=>a+b);if(sum)throw Error('not cubic');
for(let u=0;u<3;u++)if(X.slice(0,4).reduce((z,v)=>z+v[u],0n)!==X.slice(4).reduce((z,v)=>z+v[u],0n))throw Error('true coordinate balance');
for(let mask=0;mask<256;mask++){let S=Array.from({length:8},(_,i)=>i).filter(i=>mask&(1<<i)),T=Array.from({length:8},(_,i)=>i).filter(i=>!(mask&(1<<i)));if(S.length!==4)continue;
let D=det(S.map(i=>X[i])),P=det(S.map(i=>[Z[i],X[i][1],X[i][2]]));
if(!D||s*D!==P||!det(T.map(i=>X[i])))throw Error('basis divisor');
let I=S.slice(1).map(i=>[X[i][1]-X[S[0]][1],X[i][2]-X[S[0]][2]]);
if(!I.some((p,i)=>I.some((q,j)=>i!==j&&p[0]*q[1]!==p[1]*q[0])))throw Error('no generic short chart');
quarters++;if(mask<128)disjoint++;conds++;
}
count++;
}
if(!count||!quarters||!disjoint)throw Error('vacuous');console.log(JSON.stringify({actualRankThreeCubicOctets:count,fullRankQuarterCertificates:quarters,twoDisjointBasePartitions:disjoint,jointShortSlopeSystems:conds}));
