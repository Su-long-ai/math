"use strict";
const f=x=>x*x*x+5*x;
const A0=Array.from({length:26},(_,i)=>i+1);
const A1=Array.from({length:13},(_,i)=>41+i);
const A2=Array.from({length:17},(_,i)=>71+i);
const ps=[59,61,67,71,73,79,83,89,97,101,103];
const q4=new Map(), bit=x=>(1<<(x-1));
for(let a of A0)for(let b of A0)for(let c of A0)for(let d of A0){
 if(a>=c||new Set([a,b,c,d]).size!==4)continue;
 let t=f(a)+f(c)-f(b)-f(d);
 if(!t)continue;
 let m=bit(a)|bit(b)|bit(c)|bit(d), r=q4.get(t)||[];
 if(r.length<100){r.push(m);q4.set(t,r);}
}
let h=new Map;
for(let [t,r] of q4) {
 let pp=ps.filter(p=>t%p===0 && t%(p*p)!==0);
 if(!pp.length)continue;
 let mm=new Set;
 for(let i=0;i<r.length;i++)for(let j=0;j<i;j++)if(!(r[i]&r[j]))mm.add(r[i]|r[j]);
 if(mm.size)h.set(t,{pp,mm:[...mm]});
}
let chords=A=>A.flatMap(x=>A.filter(y=>x!==y).map(y=>[x,y,f(x)-f(y)]));

const C=chords(A1);
let found=null;
out:for(let [t0,H0] of h)for(let [x,y,u] of C){
 let t1=t0+u,H1=h.get(t1);
 if(!H1||t0===-t1)continue;
 for(let [z,w,v] of C){
  if(new Set([x,y,z,w]).size!==4)continue;
  let t2=t1+v,H2=h.get(t2);
  if(!H2||t1===-t2||t0===t2||t0===-t2)continue;
  for(let p of H0.pp)for(let q of H1.pp)for(let r of H2.pp){
   if(new Set([p,q,r]).size!==3)continue;
   for(let m0 of H0.mm)for(let m1 of H1.mm){
    if(m0&m1)continue;
    for(let m2 of H2.mm)if(!((m0|m1)&m2)){
     found={p,q,r,t0,t1,t2,x,y,z,w,u,v,oldMasks:[m0,m1,m2]};
     break out;
    }
   }
  }
 }
}
if(!found)throw Error("no true 28-root rainbow path");
let {p,q,r,t0,t1,t2,u,v}=Object.fromEntries(Object.entries(found).filter(([k])=>!["oldMasks","x","y","z","w"].includes(k)).map(([k,j])=>[k,BigInt(j)]));
const mod=(x,m)=>(x%m+m)%m;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function inv(a,m){let [x,y,xx,yy]=[mod(a,m),m,1n,0n];while(y){let j=x/y;[x,y]=[y,x-j*y];[xx,yy]=[yy,xx-j*yy];}if(x!==1n)throw Error("nonunit");return mod(xx,m);}
const bs=[t0/p,t1/q,t2/r];
const test=[];
for(let d of [1n,2n])for(let drop=0;drop<(d===2n?2:1);drop++){
 const d1=drop?1n:d;
 const P=p**d,Q=q**d1,R=r**d;
 const M=P*Q*R;
 const coeff=[7n,-9n,11n]; // primitive local numerators; middle a-b chose difference up to q^drop.
 let C0=mod(coeff[0]*bs[0]*Q*R+coeff[1]*bs[1]*P*R+coeff[2]*bs[2]*P*Q,M);
 if(gcd(C0,M)!==1n)throw Error("not all three native primes live");
 let b=[mod(C0*inv(Q*R*coeff[0],P),P),mod(C0*inv(P*R*coeff[1],Q),Q),mod(C0*inv(P*Q*coeff[2],R),R)];
 if(mod(bs[0],P)!==b[0]||mod(bs[1],Q)!==b[1]||mod(bs[2],R)!==b[2])throw Error("angle failed effective quotient decoding");
 const ms=[p*P,q*Q,r*R], shift=[0n,u,u+v];
 for(let j=0;j<3;j++)if(mod(t0-[p,q,r][j]*b[j]+shift[j],ms[j])!==0n)throw Error("higher raw carry decode failed");
 test.push({order:d.toString(),centerOrder:d1.toString(),denominator:M.toString(),numerator:C0.toString(),lagCRTModulus:(ms[0]*ms[1]*ms[2]).toString()});
}
const e=(k,m)=>[Math.cos(2*Math.PI*Number(mod(k,m))/Number(m)),Math.sin(2*Math.PI*Number(mod(k,m))/Number(m))];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], conj=([a,b])=>[a,-b], add=([a,b],[c,d])=>[a+c,b+d];
const mean=(A,t,m)=>A.map(a=>e(a*t,m)).reduce(add,[0,0]).map(x=>x/A.length);
let A=[1n,2n,4n,7n], B=[3n,5n,8n], C2=[2n,5n,9n,12n,13n], m=p*p,n=q*q,l=r*r;
let check=[0,0], entries=0;
for(let a of A)for(let b of B)for(let b2 of B)for(let c of C2){
 if(b!==b2)check=add(check,mul(mul(e(a*bs[0],m),e((b2-b)*bs[1],n)),e(-c*bs[2],l)));
 entries++;
}
check=check.map(x=>x/entries);
let [z1,z2]=mean(B,bs[1],n);
const expected=mul(mean(A,bs[0],m),conj(mean(C2,bs[2],l))).map(x=>x*(z1*z1+z2*z2-1/B.length));
if(Math.hypot(check[0]-expected[0],check[1]-expected[1])>1e-12)throw Error("independent arrays minus diagonal normalization");
console.log(JSON.stringify({example:found,test,meanModePairs:entries,check}));
