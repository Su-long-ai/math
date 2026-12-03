"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)};
const isqrt=n=>{let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}};
const n=600,X=n*n,H=Math.floor(n/50),J=50*H;
const S=10n**40n,t=isqrt(2n*S*S)-S,P=x=>x*x*x-3n*x+5n;
const score=x=>t*P(BigInt(x))%S;
const hist=new Array(J).fill(0);
for(let x=X;x<=2*X;x++)hist[Number(score(x)*BigInt(J)/S)]++;
const z=hist.indexOf(Math.max(...hist)),A=[];
for(let x=X;x<=2*X&&A.length<n;x++)if(Number(score(x)*BigInt(J)/S)===z)A.push(x);
assert(A.length===n,"actual macro roots from one true phase bin");
const peaks=[];
for(let k=1;k<=H;k++){
 let re=0,im=0;for(const x of A){const ph=2*Math.PI*Number(score(x)*BigInt(k)%S)/Number(S);re+=Math.cos(ph);im+=Math.sin(ph)}
 const amp=Math.hypot(re,im)/n;assert(amp>.99,"genuine near maximum outside all plates");peaks.push(+amp.toFixed(6));
}
const K=480, C=10n,XX=BigInt(X),KK=BigInt(K-1),HH=BigInt(H);let pitches=0;
for(let s=1;s<=X/(K-1);s++){
 const ss=BigInt(s),h1=5n*HH*ss**4n,h2=100n*XX**3n,h3=XX*KK**2n*ss**2n;
 assert(h2*h3>h1*h3+C*h1*h2,"whole near-maximum peak outlasts every admissible pitch");
 pitches++;
}
console.log(JSON.stringify({n,X,H,binCount:hist[z],K,pitches,peaks}));
