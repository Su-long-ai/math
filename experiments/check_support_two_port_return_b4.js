'use strict';
const ck=(b,msg)=>{if(!b)throw Error(msg);};
const prime=x=>{for(let i=2;i*i<=x;i++)if(x%i===0)return false;return x>1;};
const ell=31,p=10000019;
ck(prime(ell)&&prime(p),'prime parameters');
const S=Array.from({length:ell},(_,i)=>2*ell*i+(i*i)%ell);
const A=S.slice(0,15),B=S.slice(15);
const diffs=new Set;
for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++)if(i!==j){
 const d=(S[i]-S[j]+p)%p;ck(!diffs.has(d),'directed Sidon');diffs.add(d);
}
const W=A.flatMap(a=>B.map(b=>a+b));
ck(new Set(W).size===W.length,'distinct walk centers have distinct sums');
function energy(L){const hist=new Map;for(let i of L)for(let j of L){
 const x=(i+j)%p;hist.set(x,(hist.get(x)||0n)+1n);
}
let s=0n;for(const c of hist.values())s+=c*c;return s;}
let aa=energy(A),bb=energy(B),e=energy(W),allDistinct=0n;
ck(aa===2n*BigInt(A.length)**2n-BigInt(A.length),'first Sidon fourth average');
ck(bb===2n*BigInt(B.length)**2n-BigInt(B.length),'second Sidon fourth average');
const pairHist=new Map;
for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){
 const k=(W[i]+W[j])%p;if(!pairHist.has(k))pairHist.set(k,[]);pairHist.get(k).push([i,j]);
}
for(const pairs of pairHist.values())for(const [i,j] of pairs)for(const [k,l] of pairs){
 if(i!==k&&i!==l&&j!==k&&j!==l)allDistinct+=4n;
}
const nontrivNumerator=BigInt(p)*e-BigInt(W.length)**4n;
ck(nontrivNumerator>8n*BigInt(p)*aa*bb,'common nontrivial-frequency fourth gap');
ck(allDistinct>e*3n/4n,'predominantly four distinct abstract centers');

const B4=Array.from({length:7},(_,i)=>5**i),C=B4.slice(0,3),D=B4.slice(3);
let tags=new Set;
for(let i=0;i<B4.length;i++)for(let j=i;j<B4.length;j++)for(let k=j;k<B4.length;k++)
 for(let l=k;l<B4.length;l++){const s=(B4[i]+B4[j]+B4[k]+B4[l])%p;ck(!tags.has(s),'exact B4');tags.add(s);}
const EW=energy(C.flatMap(c=>D.map(d=>c+d)));
ck(EW===energy(C)*energy(D),'B4 two-port energy exactly coordinatewise trivial');
console.log({p,sidonSize:ell,combinedCenters:W.length,combinedFourth:String(e),
 allDistinctCenters:String(allDistinct),nontrivialAverageDifferenceNumerator:String(nontrivNumerator),individualFourthProduct:String(aa*bb),B4CombinedFourth:String(EW)});
