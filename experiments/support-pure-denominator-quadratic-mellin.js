'use strict';
const ok=(b,m)=>{if(!b)throw Error(m);}, mod=(a,p)=>(a%p+p)%p;
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
const scale=(f,h)=>f.map(x=>x*h);
const mul=(a,b)=>a.reduce((t,h,i)=>add(t,Array(i).fill(0n).concat(scale(b,h))),[0n]);
const prod=(...f)=>f.reduce(mul,[1n]);
function discr(z){
 const a=[0n,-1n,1n],b=[z,z-1n,-1n],c=[z*(z+1n),-(z+1n)],d=[-z*(z-1n)];
 return [prod(b,b,c,c),scale(prod(a,c,c,c),-4n),scale(prod(b,b,b,d),-4n),
         scale(prod(a,a,d,d),-27n),scale(prod(a,b,c,d),18n)].reduce(add,[0n]);
}
function gcd(a,b,p){
 const clean=f=>{f=f.map(v=>mod(v,p));while(f.length>1&&!f.at(-1))f.pop();return f;};
 function iv(a){for(let i=1n;i<p;i++)if(mod(i*a,p)===1n)return i;throw Error('no unit');}
 a=clean(a);b=clean(b);
 while(b.some(x=>x)){
   let d=a;
   while(d.some(x=>x)&&d.length>=b.length)d=clean(add(d,Array(d.length-b.length).fill(0n).concat(scale(b,-d.at(-1)*iv(b.at(-1))))));
   [a,b]=[b,d];
 }
 return clean(scale(a,iv(a.at(-1))));
}
const D2=discr(2n),D3=discr(3n);
ok(D2.join(',')==='208,1392,-2964,1820,-327,-30,1','discriminant at z=2');
ok(D3.join(',')==='1944,12960,-18468,6840,-516,-192,-8','discriminant at z=3');
const sum=f=>f.reduce((a,b)=>a+b,0n);
const p=101n,deriv=f=>f.slice(1).map((v,i)=>BigInt(i+1)*v);
ok(gcd(D2,deriv(D2),p).join(',')==='1'&&gcd(D2,D3,p).join(',')==='1','squarefree and no common horizontal component');
ok([D2[0],sum(D2),D2.at(-1),1n+12n-12n].every(x=>mod(x,p)!==0n),'w=0,1,∞ gate');
const Q=(x,y)=>x*x+x*y+y*y;
const D=(x,y,u,v)=>(u-x)*Q(v,y)-(v-y)*Q(u,x);
const F=(x,y)=>x*y*(y-x);
const pol=(z,w,h)=>w*(w-1n)*h**3n-(1n+w)*(w-z)*h*h-(1n+z)*(w-z)*h-z*(z-1n);
let c=0;
for(let z=-5n;z<=7n;z++)for(let w=-5n;w<=7n;w++)for(let h=-5n;h<=7n;h++){
 const u=h,v=h*w;
 ok(D(1n,z,u,v)===pol(z,w,h),'exact radial form');
 ok(D(1n,z,u,v)===F(u,v)-F(1n,z)-(1n+z+u+v)*(v-z*u),'exact homogeneous central form');
 for(const [ga,co] of [[v0=>D(1n,z,u,v0),u-1n],[u0=>D(1n,z,u0,v),z-v],
                       [u0=>D(1n,z,u0,u0+h),h+2n*z-2n]]){
   ok(ga(2n)-2n*ga(1n)+ga(0n)===2n*co,'true affine quadratic leading term in linear port');
 }
 // At w=0 or 1 set w=w0+t, h=H/t, clear t^2 and take t=0.
 for(const w0 of [0n,1n]){
   const lead= (2n*w0-1n)*h**3n-(1n+w0)*(w0-z)*h*h;
   const t=137n;
   const cleared=(w0+t)*(w0-1n+t)/t*h**3n-(1n+w0+t)*(w0+t-z)*h*h
      -(1n+z)*(w0+t-z)*h*t-z*(z-1n)*t*t;
   ok(mod(cleared-lead,t)===0n,'bounded branch at t·h over finite boundary');
 }
 // At w=1/t the inner h=tH yields a quadratic limit; outer fixed h gives w^2 h^2(h-1).
 const t=137n;
 const cInner=t*(1n-t)*h**3n-(1n+t)*(1n-z*t)*h*h-(1n+z)*(1n-z*t)*h-z*(z-1n);
 const cOuter=(1n-t)*h**3n-(1n+t)*(1n-z*t)*h*h-(1n+z)*(1n-z*t)*h*t-z*(z-1n)*t*t;
 ok(mod(cInner+h*h+(1n+z)*h+z*(z-1n),t)===0n,'infinity collision inner quadratic');
 ok(mod(cOuter-h*h*(h-1n),t)===0n,'infinity collision outer single root');
 c++;
}
// Group-polynomial identities behind the extra U branch factors: reduce h^2+h+1.
const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const scl=(a,c)=>[a[0]*c,a[1]*c];
const polyCubeRoot=(z,w,h)=>plus(plus([w*(w-1n)-z*(z-1n),0n],scl(cm(h,h),-(1n+w)*(w-z))),scl(h,-(1n+z)*(w-z)));
let extra=0;
for(let w=-7n;w<=9n;w++){
 for(const h of [[0n,1n],[-1n,-1n]]){
    const a=polyCubeRoot(2n,w,h),b=polyCubeRoot(1n,w,h),d=polyCubeRoot(0n,w,h);
    ok(plus(plus(a,scl(b,-2n)),d).join(',')===scl(plus(h,[-1n,0n]),2n).join(','),'D–U common branch no constant w for a nonidentity cube root');
    extra++;
 }
 for(let z=-5n;z<=8n;z++){ok(pol(z,w,1n)===-3n*(w-z),'D at the identity cube root, including its outer transverse collision');extra++;}
}
for(let z=-5n;z<=8n;z++){
 const h=3n,w=z;
 ok(pol(z,w,h)===z*(z-1n)*(h**3n-1n),'exact exceptional Mellin diagonal');
}
console.log(JSON.stringify({extraUChecks:extra,discriminantZ2:D2.map(String),discriminantZ3:D3.map(String),certificatePrime:String(p),exactRadialAndBoundaryChecks:c}));
