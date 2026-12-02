(() => {
"use strict";
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
// A true rational parameter family with two poles in the score map.
const L=2n**10n*3n**4n;
let twoPole=0;
for(let u=-35n;u<=35n;u++)for(let v=1n;v<=180n;v++){
 if(!u||gcd(u,v)!==1n)continue;
 const N=L*u*u+v*v,D=u*v;
 if(N%D!==0n)continue;
 check(abs(u)===1n&&L%v===0n&&L%D===0n,"two-pole parameter divides the fixed homogeneous resultant");
 twoPole++;
}
check(twoPole>=4,"test contains several two-pole exact integral values");
// One-pole degree-six integer-score label map. Its independent large
// real shift shows why a modulus must be combined with the real window.
const R=2n**30n,b=1000061n,t=11n,aa=3n**6n,M=16n,e=6n;
const choose=[1n,6n,15n,20n,15n,6n,1n];
let integralCount=0;
for(const v of [1n,3n,9n,27n]){
 const coeff=choose.map((c,i)=>c*3n**BigInt(i)*(-b*v)**BigInt(6-i)
                             +(i===0?t*R*v**e:0n));
 const mod=R*v**e,content=coeff.reduce((g,c)=>gcd(g,c),mod);
 check(aa%content===0n,"content divides leading coefficient, avoiding drift loss");
 let count=0;
 // If |a-t|<=M^3 then |3u-bv|<=32v M^(1/2) (M=16).
 const centre=(b*v)/3n, half=(128n*v)/3n+2n;
 for(let u=centre-half;u<=centre+half;u++){
  if(gcd(u,v)!==1n)continue;
  const poly=(3n*u-b*v)**e+t*mod;
  if(poly%mod!==0n||abs(poly/mod-t)>M**3n)continue;
  check(aa%v===0n,"actual denominator divides the leading coefficient");
  check((3n*u-b*v)%(32n*v)===0n,"exact Arch/adic cancelled pitch");
  count++;
 }
 check(count<=9,"counts no more than the degree-six score scale");
 integralCount+=count;
}
check(integralCount>0,"one-pole exact hits exist");
const result={tested_two_pole_integral_parameters:twoPole,
  tested_one_pole_integral_parameters:integralCount,
  exact_drifting_coefficient_pitch:true,degree_six_gate:true};
if(typeof console!=="undefined")console.log(result);
return result;
})()
