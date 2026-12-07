// Exact checks on true cubic row rosters: old raw atom / newly attached score atom.
const C=220n,q=7,P=[17,19,23,29,31,37,41,43],B=(a,m)=>Number((a%BigInt(m)+BigInt(m))%BigInt(m)),f=x=>x*x*x-111n*x;
function row(t){let u=BigInt(t),r=[140n*u*u+118n*u+17n,140n*u*u+108n*u+17n,70n*u*u+59n*u+10n,70n*u*u+19n*u-10n];let G=f(r[0])-f(r[1]);if(G-f(r[2])+f(r[3])!==C)throw Error("score");return {r,G};}
let data=Array.from({length:280},(_,i)=>row(1+i));
let exact=0,non=0,total=0,oldAtoms=new Map;for(let E of data){let k=E.r.map(z=>B(z,q)).join(",");let r=oldAtoms.get(k)||[];r.push(E);oldAtoms.set(k,r);}
for(let a of oldAtoms.values())for(let E of a){let count=0,full=0;for(let p of P){const A=a.filter(F=>B(E.G-F.G,p)===0).length;count+=A;}
for(let F of a){if(E.G===F.G){exact+=P.length;full+=P.length;}else{let v=P.filter(p=>B(E.G-F.G,p)===0).length;non+=v;full+=v;}}if(count!==full)throw Error("atom occupation");total+=count;}
let rows=data.slice(0,13),labelsA=rows.map(x=>B(x.r[0]-x.r[2],q)),labelsB=rows.map(x=>B(x.r[1]-x.r[3],q));
let mx=0;for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){let x=0;for(let h=0;h<q;h++)x+=Math.cos(2*Math.PI*h*(labelsA[i]-labelsB[j])/q)/q;
mx=Math.max(mx,Math.abs(x-(labelsA[i]===labelsB[j]?1:0)));}if(mx>1e-10)throw Error("equality Schur projection");console.log(JSON.stringify({actualRows:data.length,oldAtoms:oldAtoms.size,secondPrimes:P.length,checkedConditionalOccupations:total,equalScore:exact,nonzeroLag:non,equalityBlockEntries:rows.length**2,mx}));
