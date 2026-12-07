// Minimal-height receiver: exact counts for two slots, scale covariance, and a denominator-only fit.
const A=[-12,-9,-6,-4,-3,0,2,3,4,6,8,9,10,12,15],cube=x=>x*x*x;
function plus4(B,C,D,E){let m=new Map;for(let a of B)for(let b of C)for(let c of D)for(let d of E){let z=cube(a)+cube(b)+cube(c)+cube(d);m.set(z,(m.get(z)||0n)+1n)}return m}
function pairing(r,s){let v=0n;for(let [k,x] of r)v+=x*(s.get(k)||0n);return v}
const full=plus4(A,A,A,A),t=pairing(full,full);let cov=0,checks=0,weighted=0n;
for(let g=2;g<=15;g++){let b=A.filter(x=>x!==0&&x%g===0);if(!b.length)continue;let small=b.map(x=>x/g),bs=plus4(b,b,b,b),ss=plus4(small,small,small,small),v=pairing(bs,bs);
if(v!==pairing(ss,ss)||[...bs].some(([k,h])=>ss.get(k/cube(g))!==h))throw Error('failed scaling');cov++;
let one=plus4(b,A,A,A),both=plus4(b,b,A,A);
for(let u of [pairing(one,one),pairing(both,full)]){if(u**4n>v*t**3n)throw Error('failed designated two-slot Holder');weighted+=u;checks++}}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return Math.abs(a)}
let D=3193,t0=597,rows=0,nums=new Set,denoms=new Set,allV=0,scale=0;
for(let a=1;a<=32;a++)for(let b=1;b<=32;b++)for(let c=1;c<=32;c++)for(let d=1;d<=32;d++){
if(new Set([a,b,c,d]).size!==4||cube(a)+cube(b)-cube(c)-cube(d)!==t0)continue;
let N=(a-d)*(b-c),Q1=a*a+a*c+c*c,Q2=b*b+b*d+d*d,den=Q1*Q2,g=gcd(N,den),u=N/g,v=den/g;
let h=gcd(gcd(a,c),gcd(b,d)),hh=gcd(h*h,v),vv=v/hh;
if(t0%cube(h)||den%v||v%vv)throw Error('failed live reduced denominator');allV++;if(h>1)scale++;
if(D%v)continue;rows++;nums.add(u);denoms.add(v);if((12*N*(a-c)*(b-d))!==3*(a*a+b*b-c*c-d*d)**2+(a+b-c-d)**4-4*t0*(a+b-c-d))throw Error('not actual moment')}
if(!cov||rows<2||nums.size<2||!denoms.has(D))throw Error('empty inputs');
console.log(JSON.stringify({octetTotal:t.toString(),trueDivisorSubpalettes:cov,exactTwoSlotHolderChecks:checks,designatedWeightedCounts:weighted.toString(),privateTrueRowsOn597:allV,scaledNonprimitiveRows:scale,rowsHitBySingleDenominator:D+':'+rows,distinctRatioNumerators:nums.size,distinctReducedDenominators:denoms.size}));