'use strict';
const ok=(b,m)=>{if(!b)throw Error(m);};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const rat=(a,b)=>{ok(b!==0n,'denominator');const g=gcd(a,b);return b<0n?[-a/g,-b/g]:[a/g,b/g];};
const a=124n,b=248n,c=496n,d=124n,e=635n,g=251n;
const S=2n*a+e-2n*c-g, h=-S, z=g*g*h, w=e*e*h, kap=3n*e*g*(e**3n-g**3n)*h*h/S;
const f=x=>x**3n+kap*x;
ok(a*b*b===c*d*d&&2n*a**3n+e**3n===2n*c**3n+g**3n,'leading coefficients');
ok(e*e*z===g*g*w&&3n*(e*z*z-g*w*w)+kap*S===0n,'middle coefficients');
const N=24, U0=10n**16n, V0=U0/10n, roots=new Set(),codes=new Set();
for(let u0=0;u0<N;u0++)for(let v0=0;v0<N;v0++){
 const u=U0+BigInt(u0),v=V0+BigInt(v0), E=[w,z],I=[c*u+d*v,a*u+b*v],C=[c*u-d*v,a*u-b*v],D=[e*u+z,g*u+w];
 const X=[...E,...I,...C,...D];ok(new Set(X).size===8&&X.every(x=>x>0n),'positive eight distinct');
 X.forEach(x=>roots.add(x));
 const [j,k,r,s]=[E,I,C,D].map(([x,y])=>x-y),[G,U,V,W]=[E,I,C,D].map(([x,y])=>f(x)-f(y));
 const t=G-U,delta=G-V;ok(t!==0n&&delta!==0n&&t===V-W&&delta===U-W,'exact t & delta');
 const Z=rat(t*delta*(j*k-r*s)*(k*s-j*r),(j-r)*(k-s)*(k-j)*(s-r));
 ok(Z[0]!==0n,'product nonzero');codes.add(Z.join('/'));
}
ok(codes.size===N*N,'distinct exact products');
console.log(JSON.stringify({kappa:String(kap),anchors:[w,z].map(String),positiveTuples:N*N,roots:roots.size,distinctWords:codes.size}));
