(() => {
"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const hp=(i,r,s)=>{const u=i-r+1,v=i-s+1;return (i+1)**2-(u>0&&v>0?u*v:0);};
for(const [r,s] of [[2,2],[2,3],[3,2]])for(let k=4;k<=50;k++){
 const D=r+s, dim=hp(k,r,s), p_a=(r-1)*(s-1);
 ck(dim===D*k+1-p_a,"quadric section Hilbert polynomial");
 let sdeg=0;for(let i=1;i<=k;i++)sdeg+=i*(hp(i,r,s)-hp(i-1,r,s));
 ck(Math.abs(2*sdeg-D*k*(k+1))<=4*D*D,"true filtered shell degrees");
}
const q=(L,D,C,d,num,den)=>[L*num*num*d+2*C*(den-num)*den*D,D*d*den*den];
let [a,b]=q(3,5,1,3,5,9);ck(27*a===13*b&&2*a<b,"D5,d3 beats critical half");
[a,b]=q(3,4,1,2,2,3);ck(3*a===2*b,"D4,d2 exponent 2/3");
[a,b]=q(3,5,1,2,5,6);ck(12*a===7*b,"D5,d2 exponent 7/12");
const K=300,B=400,r=5*K+3*B,arch2=3*5*K*K+2*B*r;
ck(27*arch2===13*r*r,"finite 3:4 rectangle limit");
const result={d3_quintic:"13/27",d2_quartic:"2/3",d2_quintic:"7/12",filtered_Hilbert_ranges:141};
if(typeof console!=="undefined")console.log(result);
return result;
})()
