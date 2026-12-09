// Exhaust every shared reservoir marking, not Monte Carlo: one exact proof-step regression.
function check(A,L){const n=A.length,m=A[0].length,S=A.flat().reduce((a,b)=>a+b,0),rows=A.map(v=>v.reduce((a,b)=>a+b,0)),cols=A[0].map((_,j)=>A.reduce((s,r)=>s+r[j],0)),sq=v=>v.reduce((s,z)=>s+z*z,0),h=1/L;
 let z=0,z2=0,N=0;for(let b=0;b<L**(n+m);b++){let d=b,cs=[];for(let i=0;i<n+m;i++){cs.push(d%L);d=Math.floor(d/L);}let X=0;for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(cs[i]===0&&cs[n+j]===0)X+=A[i][j];z+=X;z2+=X*X;N++;}
 const mean=h*h*S,v=h**3*(1-h)*(sq(rows)+sq(cols))+h*h*(1-h)**2*sq(A.flat());if(Math.abs(z/N-mean)>1e-12||Math.abs(z2/N-mean*mean-v)>1e-12)throw Error('variance');
 return {L,n,m,draws:N,mean,variance:v};}
const out=[check([[1,-1,0],[1,1,-1],[1,0,1]],2),check([[-1,1,1],[0,1,0],[1,-1,0]],3),check([[2,-1,-2],[1,0,2]],4)];if(typeof console!=='undefined')console.log(JSON.stringify(out));out;