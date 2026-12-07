'use strict';let t=0,norm=0,isog=0;
const val=(a,p)=>{let i=0;while(a%p===0){i++;a/=p}return i};
for(const k of [-3,-1,1,2,5])for(let a=-70;a<=70;a++)for(let C=-14;C<=14;C++){const b=a-C,L=a*a*(16*k**3+27*a*a),L2=b*b*(16*k**3+27*b*b);if(!a||!b||!C||!L||!L2)continue;
  for(const q of [5,7,11,13,17,19,23])if(a%q===0&&6*k*C*(16*k**3+27*C*C)%q!==0){if(val(L,q)!==2*val(a,q)||val(L2,q)!==0)throw Error('bad valuation');t++}
}
for(const ell of [3,5,7])for(let d=1;d<=6;d++)for(let e=1;e<=7;e++)for(let u=-7;u<=7;u++)for(let v=-6;v<=6;v++){
const E=BigInt(ell),D=BigInt(d),F=BigInt(e),U=BigInt(u),V=BigInt(v);if((D*U)**E-D**(E-1n)*F*V**E!==D**(E-1n)*(D*U**E-F*V**E))throw Error('norm');norm++;
}
for(const ell of [5,7,11,13,17,19,23,29]){const fix=ell%3===1?2:0;
const x=3*(ell-1)+2*(ell+1-fix)/3-2*(ell+1);
if(x<4||x%2!==0||ell*(ell**2-1)/2<=24)throw Error('modular'); isog++}
console.log(JSON.stringify({matchedBadPrimeTests:t,powerNormTests:norm,modularGenusTests:isog}));