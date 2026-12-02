(() => {
"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const p=269n,mod=x=>(x%p+p)%p;
const inv=x=>{for(let y=1n;y<p;y++)if(mod(x*y)===1n)return y;throw Error("nonunit");};
const t=-124747n, SK=64n;
const info=[];
for(const [X,Y,A,B] of [[13n,5n,18n,51n],[6n,3n,4n,50n]]){
 const h=Y-X,m=A-B,H=m-h,C=(A-X)**2n-(B-X)**2n-h*h,D=(A-X)**3n-(B-X)**3n-h**3n;
 ck(X**3n-Y**3n+A**3n-B**3n===t,"actual pure level");
 const a=SK*D+t*h**3n,b=3n*SK*C*h+3n*t*h**3n,c=3n*SK*H*h*h+3n*t*h**3n;
 ck(mod(c)===0n&&mod(a*b)!==0n,"r=0 and a simple distinct secondary r");
 const r=mod(-b*inv(a)),Q=mod(D*r*r+3n*C*h*r+3n*H*h*h);
 ck(r!==0n&&Q!==0n&&mod(a*r*r+b*r+c)===0n,"secondary r unramified before and after cubic extraction");
 const value=mod(t*h**3n*inv(r*Q));
 const roots=Array.from({length:Number(p)},(_,i)=>BigInt(i)).filter(w=>mod(w**3n)===value);
 ck(roots.length===1&&roots[0]!==0n,"an actual Fq rational unramified point on the second Kummer sheet");
 info.push({r:Number(r),W:Number(roots[0])});
}
const out={p:251,q:Number(p),common_Kummer_score:Number(SK),two_unramified_sheets:info};
if(typeof console!=="undefined")console.log(out);
return out;
})()
