'use strict';
const assert=(b,m)=>{if(!b)throw Error(m);};
const mod=(x,p)=>(x%p+p)%p;
const pow=(a,b,p)=>{let x=1;for(let i=b;i;i>>=1,a=mod(a*a,p))if(i&1)x=mod(x*a,p);return x;};
const inv=(x,p)=>{assert(mod(x,p)!==0,'nonunit');return pow(mod(x,p),p-2,p);};
let maps=0, exceptional=0, pairChecks=0;
for(const p of [5,7,11,13])for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
 if([a,b,c,d].find(x=>x!==0)!==1||!mod(a*d-b*c,p))continue;maps++;
 const constant=mod(a*c,p)===0&&mod(2*a*d,p)===0&&mod(b*d,p)===0;
 assert(constant===(a===0&&d===0&&b*c!==0),'reciprocal classifier');if(constant)exceptional++;
 let pairs=0;for(let r=1;r<p;r++){
  const denominator=mod(c*r+d,p),numerator=mod(a*r+b,p);
  if(!denominator||!numerator)continue;
  const s=mod(numerator*inv(denominator,p),p),rprime=mod((a*d-b*c)*inv(denominator*denominator,p),p);
  const ok=mod(r*rprime+s,p)===0;
  assert(ok===(mod(a*c*r*r+2*a*d*r+b*d,p)===0),'critical Möbius equation');pairChecks++;
  if(ok)pairs++;
 }
 if(!constant)assert(pairs<=2,'non-reciprocal at most two exceptional r,s pairs');
}
const E=[26,108,134,154],F=[25,92,49,96],p=503,t=4024;
const all=[...E,...F].flatMap(x=>[x,p-x]);
assert(new Set(all).size===16&&t%p===0,'real source chart and p dividing t');
const f=x=>x**3,G=([x,y])=>f(x)-f(y),J=([x,y,u,v])=>[x-y,u-v],level=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const [j,k]=J(E),[r,s]=J(F);
assert(level(E)===t&&level(F)===t&&j*k!==r*s&&mod(j*k-r*s,p)===0,'true unequal integer products, matching native product');
assert(mod(j-r,p)&&mod(k-s,p)&&mod(G(E)-G(F),p),'native word on regular horizontal chart');
assert(mod(r*inv(j-r,p)+k*inv(k-s,p),p)===0,'genuine one-word reciprocal resonance');
const Tr=([x,y,u,v])=>[x,u,y,v], [J1,K1]=J(Tr(E)),[R1,S1]=J(Tr(F));
assert((j-k)===(J1-K1)&&(r-s)===(R1-S1),'both true orientations share ordinary defect');
assert(mod(J1*K1-R1*S1,p)!==0,'not a simultaneous product coincidence fixture');
console.log(JSON.stringify({maps,exceptional,pairChecks,p,t,products:[j*k,r*s]}));