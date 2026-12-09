'use strict';
// node experiments/check-support-shared-odd-gcd-two-recut-receiver.js
function ck(ok,msg){if(!ok) throw Error(msg);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function removeSupport(a,b){a=abs(a);b=abs(b);for(let g=gcd(a,b);g>1n;g=gcd(a,b))a/=g;return a;}
const f=(x,k)=>x*x*x+k*x;
const det=c=>c[0][0]*(c[1][1]*c[2][2]-c[1][2]*c[2][1])-c[1][0]*(c[0][1]*c[2][2]-c[0][2]*c[2][1])+c[2][0]*(c[0][1]*c[1][2]-c[0][2]*c[1][1]);
function polynomials(u,V,A,k){
 const [a,b,y,v]=u,ell=a-b,e=y-v,P1=ell*e,P2=(a-y)*(b-v),K=P1+P2,Delta=P1-P2;
 const G0=f(a,k)-f(b,k), G1=f(y,k)-f(v,k),t=G0-G1;
 const h=A-V,M=A+V,hs=h*h,Ds=Delta*Delta;
 const RD=hs*(4n*t*hs-6n*M*(K*hs-Ds))**2n-((hs-2n*K)*hs+Ds)*((3n*M*M+hs-2n*K+4n*k)*hs+4n*Ds)**2n;
 function clearr(w,r){return w*w*w+k*w*r*r;}
 const R1=(A-ell-V)**3n*(f(A,k)-f(A-ell,k)+f(V,k)-t)-clearr(A*(A-ell-V)-P2,A-ell-V);
 const R2=(A-V-e)**3n*(f(A,k)-f(V+e,k)+f(V,k)-t)-clearr(V*(A-V-e)+P2,A-V-e);
 const U=f(A,k)-G0-f(V,k),D=f(V,k)+G1;
 const coeff=[U*A**3n-(3n*V*V+k)*P2*A*A-3n*V*P2*P2*A-P2**3n,
              -3n*U*A*A+2n*(3n*V*V+k)*P2*A+3n*V*P2*P2,
              3n*U*A-(3n*V*V+k)*P2,
              -U];
 const cols=[0,1,2].map(i=>{let t=Array(i).fill(0n).concat(coeff);for(let j=t.length-1;j>=3;j--){t[j-3]+=D*t[j];t[j-2]-=k*t[j];}return t.slice(0,3);});
 return {R:[RD,det(cols),R1,R2],h,P2,t};
}
function realWords(u,l,k){
 const [a,b,y,v]=u,[A,B,Y,V]=l,ell=a-b,e=y-v,d1=ell-(A-B),d2=e-(Y-V);
 return [P(a,b,y,v)-P(A,B,Y,V), f(a,k)-f(b,k)-f(A,k)+f(B,k),d1,d2,(a-y)*(b-v)-(A-Y)*(B-V)];
}
const P=(a,b,y,v)=>(a-b)*(y-v);
const rows=new Map(), roots=Array.from({length:17},(_,i)=>BigInt(i-8));
const ledger=[0,0,0,0], primeModes=[0,0,0,0];let actual=0,maxMod=0,power=0;
for(const k of [-2n,0n,3n]){
 rows.clear();
 for(const a of roots)for(const b of roots)for(const y of roots)for(const v of roots){
   if(new Set([a,b,y,v]).size<4)continue;
   const t=f(a,k)-f(b,k)-f(y,k)+f(v,k);
   if(!t)continue;
   const v0=rows.get(t)||[];v0.push([a,b,y,v]);rows.set(t,v0);
 }
 for(const xs of rows.values()){
   let m=0;
   for(let i=0;i<xs.length&&m<65;i+=2)for(let j=1;j<xs.length&&m<65;j+=3){
     const u=xs[i],l=xs[j];if(new Set([...u,...l]).size<8)continue;
     const words=realWords(u,l,k);if(words.some(x=>!x))continue;
     const {R,h,P2}=polynomials(u,l[3],l[0],k);
     if(!h||!P2)continue;
     const bad=6n*h*P2,Dc=words[4]; 
     for(let s=0;s<4;s++){
       const d=removeSupport(gcd(Dc,words[s]),bad);
       ck(R[s]%d===0n,'individual actual prime-power divisibility');
       if(d>1n){ledger[s]++;for(let p=5n;p*p<=d;p++)if(d%(p*p)===0n){power++;break;}}
     }
     const d=removeSupport(gcd(Dc,words.slice(0,4).reduce((x,y)=>x*y,1n)),bad);
     ck(R.reduce((x,y)=>x*y,1n)%d===0n,'whole common gcd');m++;actual++;
   }
 }
}
for(const p of [5n,7n,11n,13n,17n]){
 const iter=Array.from({length:Number(p)},(_,i)=>BigInt(i));
 const k=2n;
 for(const u of [[2n,1n,4n,3n],[3n,-1n,2n,5n],[-3n,4n,-5n,2n]])for(const V of [0n,1n,3n]){
  let hit=0;
  for(const A of iter){
   const {R,h,P2,t}=polynomials(u,V,A,k);
   if((6n*h*P2)%p===0n)continue;
   for(const B of iter)for(const Y of iter){
    if((f(A,k)-f(B,k)-f(Y,k)+f(V,k)-t)%p)continue;
    const w=realWords(u,[A,B,Y,V],k);
    if(w[4]%p||w.slice(0,4).every(x=>x%p))continue;
    hit++;
    for(let s=0;s<4;s++)if(w[s]%p===0n){ck(R[s]%p===0n,'modular containment');primeModes[s]++;}
   }
  }
  ck(hit<=54,'fixed-five-prefix mod-p fibre');
  maxMod=Math.max(maxMod,hit);
 }
}
ck(actual>1000&&ledger.every(Boolean)&&primeModes.every(Boolean)&&power>0,'nonvacuous exact, prime-power and modular gates');
console.log({actual,ledger,primeModes,maxMod,power});
