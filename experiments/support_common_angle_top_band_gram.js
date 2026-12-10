'use strict';
const assert=require('node:assert/strict');
const twoPi=2*Math.PI, f=x=>x**3n, sum=x=>x.reduce((a,b)=>a+b,0n);
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b];}return a;};
const centered=(x,m)=>{const y=(x%m+m)%m;return y*2n>m?y-m:y;};
const eReal=(a,q)=>Math.cos(twoPi*Number(centered(a,q))/Number(q));
const eImag=(a,q)=>Math.sin(twoPi*Number(centered(a,q))/Number(q));
const m=16n,N=6n*m**4n,d=N,ND=Number(N),n=2*ND+1,C=d**3n;
assert.equal(gcd(d,d-1n),1n);
const denom=C*N**3n*1000n;
function angle(center,shift){return center*N**3n*1000n+BigInt(shift);}
function coreSum(shift){
 let re=0;for(let j=1;j<=ND;j++)re+=2*Math.cos(twoPi*(shift/1000)*(j/ND)**3);
 return re;
}
const centers=[0n,1n,17n,C/5n,C/3n,C/2n,C-1n],shifts=[-3,0,4], epsilon=0.001;
const cache=new Map(shifts.map(x=>[x,coreSum(x)]));
const peaks=[];
for(const a of centers)for(const h of shifts){
 const A=angle(a,h), val=Math.hypot(cache.get(h)+eReal(A,denom),eImag(A,denom));
 assert(val>=(1-epsilon)*n);
 peaks.push({a:String(a),h,amplitude:val/n,A});
}
const U=[6n*m**4n,-(m**4n)].map(x=>d*x),V=[3n*m**4n,4n*m**4n,5n*m**4n].map(x=>d*x),rows=[];
for(let r=1n;r<=5n;r++){
 const H=[9n*r**4n,3n*m**3n*r-9n*r**4n,m**4n-9n*m*r**3n];
 assert.equal(sum(H.map(f)),m**12n);
 const [u,v,b]=[d*H[0],d*H[1],-d*H[2]];
 assert.equal(f(u)+f(v)+sum(U.map(f)), f(b)+sum(V.map(f)));
 const oct=[u,v,b,...U,...V],abs=x=>x>0n?x:-x;
 assert.equal(new Set(oct.map(abs)).size,8);
 assert(oct.every(x=>abs(x)<=d*N));
 rows.push([f(u),f(v)]);
}
assert.equal(new Set(rows.map(String)).size,rows.length);
let minRealMode=1,minRealGramEntry=1;
for(const p of peaks)for(const q of peaks){
 let re=0;
 for(const [u,v] of rows)re+=eReal(p.A*u+q.A*v,denom);
 re/=rows.length;
 if(re<minRealMode)minRealMode=re;
 for(const [u,v] of rows)for(const [U,V] of rows){
   const re=eReal(p.A*(u-U)+q.A*(v-V),denom);
   if(re<minRealGramEntry)minRealGramEntry=re;
 }
}
assert(minRealMode>.99&&minRealGramEntry>.99);
let thirdDifferences=0;
for(const h of [1n,2n,N/8n])for(const j of [1n,N/16n]){
 const z=f(j+3n*h)-3n*f(j+2n*h)+3n*f(j+h)-f(j);
 assert.equal(z,6n*h**3n);
 thirdDifferences++;
}
console.log(JSON.stringify({N:String(N),d:String(d),M:String(N**2n),ambientTopArcCenters:centers.length,highAngles:peaks.length,realPairedHighAngles:peaks.length**2,physicalColumnRows:rows.length,minRealMode,minRealGramEntry,thirdDifferences,minScalarAmplitude:Math.min(...peaks.map(v=>v.amplitude))}));
