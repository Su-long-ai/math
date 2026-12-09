// A true all-six-edge checkerboard closure on four physical quartets.
// No orbit copies are used. Every lag has the same genuine prime pair.
const assert=(x,m)=>{if(!x)throw Error(m);};
const p=40031n,q=3257n,C=220n,mod=(x,l)=>(x%l+l)%l;
const pow=(x,k,l)=>{let v=1n;for(x=mod(x,l);k;k>>=1n,x=x*x%l)if(k&1n)v=v*x%l;return v;};
for(const l of [p,q])for(let r=2n;r*r<=l;r++)assert(l%r!==0n,'prime indexes');
const chi=(x,l)=>mod(x,l)===0n?0:(pow(x,(l-1n)/2n,l)===1n?1:-1);
const f=x=>x*x*x-111n*x;
const raw=t=>[140n*t*t+118n*t+17n,140n*t*t+108n*t+17n,70n*t*t+59n*t+10n,70n*t*t+19n*t-10n];
const tp=[3096n,6253n,8282n,24503n],tq=[1501n,2216n,2922n,2928n];
const pars=tp.map((r,i)=>r+p*mod((tq[i]-r)*pow(p,q-2n,q),q)),rows=pars.map(raw);
const U=([a,y])=>f(a)-f(y), lev=([a,y,A,Z])=>f(a)-f(y)-f(A)+f(Z);
assert(rows.every(e=>lev(e)===C),'actual fixed common integer level');
assert(new Set(rows.flat()).size===16,'all physical roots disjoint');
assert(new Set(rows.flatMap(e=>e.flatMap(x=>[mod(x,p),mod(-x,p)]))).size===32,'physical signed p injection');
const qcolor=rows.map(([a,y,A,Z])=>chi((a-y)*(A-Z),q));
assert(qcolor.every(x=>x===-1),'same actual small unary gap sign; transposed table makes sense');
function word([a,y,A,Z],[b,v,B,V],l){
 const j=a-y,r=A-Z,k=b-v,s=B-V,l0=a-b,e=y-v,L=A-B,E=Z-V;
 const D1=l0+E,D2=e+L,N=l0*e-L*E,G=f(a)+f(Z)-f(b)-f(V),D=j*k-r*s;
 assert([j,r,k,s,C,D1,D2,N,G,D,j-r,k-s].every(t=>mod(t,l)!==0n),'all reflected raw factors live');
 const H=mod(G*N*pow(D1*D2,l-2n,l),l),I=mod(C*(j-r)*k*s*(k-s)*D,l);
 return {H,I,G,N,S:chi(H*j*r*I,l),J:chi(H*I,l)};
}
const M=rows.map((E,i)=>rows.map((F,j)=>i===j?null:word(E,F,p)));
const lags=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const lag=U(rows[i])-U(rows[j]);assert(lag!==0n&&lag%(p*q)===0n,'true native nonzero lag');lags.push(lag.toString());
 const aa=word(rows[i],rows[j],q),bb=word(rows[j],rows[i],q);
 assert([aa,bb].every(W=>chi(W.H,q)===1&&chi(W.I,q)===-1),'whole same literal table in both orientations');
 assert(M[i][j].S===-M[j][i].S,'skew after exact unary correction');
}
const cycles=[[0,1,2,3],[0,1,3,2],[0,2,1,3]];
const curl=cycles.map(z=>z.reduce((a,i,k)=>a*M[i][z[(k+1)%4]].S,1));
const bip=cycles.map(([a,b,c,d])=>M[a][b].J*M[a][d].J*M[c][b].J*M[c][d].J);
assert(curl.every((x,i)=>x===bip[i])&&curl.reduce((x,y)=>x*y)===-1,'negative genuine Hamiltonian curl survives the original literal sign');
let best=0;
for(let u=0;u<16;u++)for(let v=0;v<16;v++){
 let hits=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j&&((u>>i&1)===(v>>j&1)?1:-1)===M[i][j].J)hits++;
 best=Math.max(best,hits);
}
assert(best===9&&curl.every(x=>x===-1),'all three true curls negative; precisely three forecast misses');
console.log(JSON.stringify({C:Number(C),p:Number(p),q:Number(q),pars:pars.map(String),allActualLags:lags,curl,bestSignForecast:best,totalDirected:12}));
