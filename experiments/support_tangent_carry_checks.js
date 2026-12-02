'use strict';
function checks(){
const ab=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):ab(a), mod=(a,p)=>(a%p+p)%p;
const ok=(b,m)=>{if(!b)throw Error(m)};
let equalities=0,tangent=0,isotropic=0,charts=0,weighted=0;
for(const p of [5n,7n,11n,13n,17n,19n,23n,29n,31n]){
 const q=(x,y)=>x*x+x*y+y*y+1n;
 const bounds=Math.ceil(Math.sqrt(Number(p)))+1;
 for(let alpha=1n;alpha<p;alpha++){
 let r,s;outer:for(let h=1;h<=bounds;h++)for(let i=-h;i<=h;i++)for(let j=1;j<=h;j++){
 if(Math.max(Math.abs(i),j)!==h||!i)continue;
 let a=BigInt(i),b=BigInt(j);if(gcd(a,b)===1n&&mod(a-alpha*b,p)===0n){r=a;s=b;break outer}}
 ok(r!==undefined,'short lift');const A=2n*r*s,B=r*r-s*s,L=r*r+s*s;
 ok(gcd(A,B)<=2n&&A*A+B*B===L*L,'Pythagorean');charts++;
 for(let k=1n;k<=6n;k++)for(let u=-2n;u<=2n;u++)for(let v=-2n;v<=2n;v++){
 // True integral matrix coordinates with an arbitrary exact level. Individual
 // entries here need not be cubic chord cofactors; the separate fixture below is physical.
 let j=alpha*k+p*u,jj=k,q=3n+k,qq=alpha*q+p*v;
 let V=j*q,t=V-jj*qq,U=2n*V-t,O=j*qq-jj*q,W=j*qq+jj*q;
 let X=A*U+B*O,Y=-B*U+A*O;
 const z=X-L*W;ok(z===2n*(s*j-r*jj)*(r*q-s*qq)&&z%(p*p)===0n,'carry');
 const C=z/(p*p);ok(p**4n*C*C-2n*p*p*X*C===Y*Y-L*L*t*t,'curve');
 if(L%p===0n)isotropic++;equalities++;
 }}
 for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if(x!==y)for(let z=0n;z<4n;z++)for(let w=0n;w<4n;w++)if(z!==w){
   const d=x-y,e=z-w,f=q(x,y),g=q(z,w),V=d*f,t=V-e*g;
   if(!t||t%p!==0n||V%p===0n)continue;
   const o=d*g-e*f,h=d*g+e*f;ok((2n*V-t)**2n+o*o-h*h===t*t,'actual');tangent++;
 }
}
for(let d=2;d<=8;d++)for(let i=0;i<=50;i++){
 // h=i/100, exponents in the aligned case; inequality after clearing d.
 ok((300-2*i)*(100+2*i)<=40000,'aligned exponent');weighted++;
}
return {equalities,charts,isotropic,tangent,weighted};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(checks()));
