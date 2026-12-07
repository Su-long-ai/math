// Exact, disjoint translated Tarry--Escott cubics in genuine moving rank-two GAPs.
// Node; Number operations below stay within the 53-bit exact integer range.
const mod=(x,s)=>(x%s+s)%s,gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),f=x=>x*x*x+x;
function round(u,t,s,K,B){let a=mod(u,s),b=mod(t,s),D=Math.ceil(K/B);return [a+s*K*Math.floor((u-a)/(s*K)),b+s*D*Math.floor((t-b)/(s*D)),D]}
let packs=0, triples=0, collinear=0,proper=0,off2=0,integral=0,deg=0;
let norms=new Map;for(let a=1;a<=19;a++)for(let b=a+1;b<=19;b++){let k=a*a+b*b;let old=norms.get(k)||[];old.push([a,b]);norms.set(k,old)}
for(let rep of norms.values())for(let z=1;z<rep.length;z++)for(let h=0;h<z;h++){
let [a,b]=rep[z],[c,d]=rep[h];if(new Set([a,b,c,d]).size<4)continue;
for (const m of [45000,60000]){const S=6,T=3*m*m+2,J=Math.max(a,b,c,d),B=2*J,A=[a,-a,b,-b,c,-c,d,-d],v=A.map(i=>f(m+i)),j=A.map(i=>i+J);
let q=A.map(i=>(3*m*i*i+i*i*i-i)/S);if(q.some(x=>!Number.isSafeInteger(x)))throw Error('nonintegral indices');let K=Math.max(...q)-Math.min(...q)+1;
let u=f(m)-T*J+S*Math.min(...q),[U,H,delta]=round(u,T,S,K,B),I=v.map((x,k)=>(x-U-H*j[k])/S);
function diff(x){return x.slice(0,4).reduce((a,b)=>a+b,0)-x.slice(4).reduce((a,b)=>a+b,0)}
if(I.some(x=>!Number.isSafeInteger(x)||Math.abs(x)>4*K)||diff(v)||diff(j)||diff(I))throw Error('inherited identities');
let g=gcd(S,H);if(Math.abs(H/g)<=32*K&&S/g<=8*B)throw Error('improper enlarged fixture');proper++;
const tr=(a,b,c)=> (I[b]-I[a])*(j[c]-j[a])-(I[c]-I[a])*(j[b]-j[a]);
for(let r=0;r<8;r++)for(let s=r+1;s<8;s++){
let zeros=0;for(let t=0;t<8;t++)if(tr(r,s,t)===0)zeros++;
if(zeros<8&&8-zeros<2)throw Error('one outlier');if(zeros<8)off2++;
for(let t=s+1;t<8;t++){let tag=(j[t]-j[r])*(v[s]-v[r])-(j[s]-j[r])*(v[t]-v[r]);
if(tag!==S*tr(r,s,t))throw Error('anchor divisor');if(!tag){collinear++;continue}triples++;
let idx=[r,s,t].sort((i,jj)=>j[i]-j[jj]);let l=idx[0],h=idx[2],gap=j[h]-j[l];if(!gap||mod((v[h]-v[l])-H*gap,S))throw Error('residue');
if(Math.abs((v[h]-v[l])-H*gap)>8*S*K)throw Error('rounded slope interval');
if(mod(H-mod(H,S),S*delta)||mod(U-mod(U,S),S*K))throw Error('coarse class');integral++;
}}
let smallS=12,smallT=20,gg=gcd(smallS,smallT);if(smallS/gg>8*B||smallT/gg>32*K||((smallS*8*K+smallT*B)/gg)>288*K*B)throw Error('ordinary width');
deg++;packs++;
}}
if(!packs||!triples||!off2||integral!==triples)throw Error('vacuous');console.log(JSON.stringify({trueDisjointRankTwoOctets:packs,strongProperContainers:proper,actualNoncollinearTripleCertificates:triples,collinearTriples:collinear,verifiedTwoOutlierCuts:off2,coarseCongruenceAndInterval:integral,improperIntegerWidthTests:deg}));