"use strict";
const B=BigInt, mod=(x,p)=>((x%p)+p)%p, assert=(v,m)=>{if(!v)throw Error(m)}, abs=x=>x<0n?-x:x;
const f=(x,k)=>x*x*x+k*x,Q=(x,y,k)=>x*x+x*y+y*y+k;
function gcd(x,y){x=abs(x);y=abs(y);while(y){[x,y]=[y,x%y]}return x;}
function odd(x){
 x=abs(x);let L=[];for(let p=2n;p*p<=x;p++)if(x%p===0n){let s=0;while(x%p===0n){x/=p;s++;}if(s&1)L.push(p);}if(x>1n)L.push(x);return L;
}
function W(a,b,c,d,k){
 return [f(c,k)-f(a,k),(a-b)*Q(c,d,k)-(c-d)*Q(a,b,k),(c-a)*Q(d,b,k)-(d-b)*Q(c,a,k)];
}
let octets=0, small=0, large=0, late=0;
for(const k of [0n,1n,-3n]){
 const A=Array.from({length:13},(_,i)=>B(i+4)), R=new Map();
 for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  if(new Set([a,b,c,d]).size!==4)continue;
  const D=f(a,k)-f(b,k)-f(c,k)+f(d,k);
  if(!R.has(D))R.set(D,[]);if(R.get(D).length<16)R.get(D).push([a,b,c,d]);
 }
 let run=0;
 for(const L of R.values()){
  if(run>=40)break;
  let found=false;
  for(let i=0;i<L.length&&!found;i++)for(let j=i+1;j<L.length&&!found;j++){
   const X=L[i],Y=L[j];if(new Set([...X,...Y]).size!==8)continue;
   const [a,b,c,d]=X,[e,v,g,h]=Y,[U,N,D]=W(a,b,c,d,k);
   if(!U||!N||!D)continue;
   let B0=[...W(e,v,g,h,k),...W(a,b,e,v,k),...W(c,d,g,h,k)].reduce((s,u)=>s*abs(u),1n);
   if(!B0)continue;
   assert(f(a,k)-f(b,k)-f(e,k)+f(v,k)===f(c,k)-f(d,k)-f(g,k)+f(h,k),"same old exact t");
   const K=43n, bound=2n*K, ownership=new Map(), count=new Map(), active=new Set();
   for(let u=1n;u<=K;u++){
    const x=N-u*u*D;if(!x)continue;
    let packet=1n;
    for(const p of odd(x)){
     if(D%p===0n)continue;
     if(p<=bound){
      count.set(p,(count.get(p)||0n)+1n);small++;
     }else{
      assert(!ownership.has(p)&&mod(N-u*u*D,p)===0n&&u%p!==0n,"large prime with unique actual square label");
      ownership.set(p,u);large++;packet*=p;
     }
    }
    if(packet>1n){
     packet/=gcd(packet,B0);
     for(const p of odd(packet)){
      assert(B0%p!==0n&&mod(N-u*u*D,p)===0n,"late-unit true ratio target");late++;
     }
     active.add(u);
    }
   }
   for(const [p,s] of count)assert(s<=2n*(1n+K/p),"small-prime root multiplicity bound");
   assert(active.size>0,"actual large labels");
   octets++;run++;found=true;
  }
 }
}
assert(octets>50&&large>50&&late>50,"exercise originally complete CP score labels");
console.log(JSON.stringify({octets,small,large,late}));

