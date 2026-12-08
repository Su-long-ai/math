// Original six true edges, radical-of-packet audit, and a purely arithmetic distributed-cover capacity check.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const rad=x=>{let r=1;for(let l=2;l*l<=x;l++)if(!(x%l)){r*=l;while(!(x%l))x/=l;}return r*x};
const f=x=>x**3, G=u=>f(u[0])-f(u[1]),Q=2,E=[[16,29,33,25],[16,25,33,29]],F=[[19,34,54,50],[19,36,50,44],[19,72,83,59]],P=[[31,83],[53,37],[97,11]];
const cq=(a,b)=>{let g;while((g=gcd(a,b))>1)a/=g;return a;};const x=E.map(G),y=F.map(G),T=F.map((_,j)=>E.map((_,i)=>Math.abs((y[j]-x[i])/Q))),m=[];
for(let j=0;j<3;j++)for(let i=0;i<2;i++){let d=cq(T[j][i],P[j][i]*Q);for(let l=0;l<3;l++)for(let k=0;k<2;k++)if(l!==j||k!==i)d=cq(d,T[l][k]);
const z=rad(d);if(gcd(z,P[j][i]*Q)!==1||m.some(w=>gcd(w,z)!==1))throw Error('not private squarefree');m.push(z);}
const rav=[11*13*31,3*17*41],cav=[3*53,5*19,31*37],own=m.map((v,k)=>gcd(v,rav[k%2]*cav[Math.floor(k/2)]));const prod=a=>a.reduce((z,x)=>z*BigInt(x),1n);if(prod([...rav,...cav])%prod(own)!==0n)throw Error('global valuation-capacity');const stats={trueCells:6,squarefreePackets:m,ownedParts:own,actualScoreChecks:T.flat().length};if(m[1]!==3)throw Error('9 is not counted as two primes');if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;
