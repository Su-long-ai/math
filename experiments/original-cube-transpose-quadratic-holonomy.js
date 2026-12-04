'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
const X=[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]].map(a=>a.map(BigInt));
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
function l(z,p){let b=(z%p+p)%p,r=1n;for(let e=(p-1n)/2n;e;e>>=1n,b=b*b%p)if(e%2n)r=r*b%p;return r===p-1n?-1n:r;}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));
let tests=0,edgeTests=0;const signs=[];
for(let i=0;i<X.length;i++)for(let j=0;j<X.length;j++)if(i!==j){const u=cube(X[i],X[j]);
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b)for(let h=0;h<2;h++){const z=bit(third(a,b))*h,expected=(f(u[z+bit(a)])-f(u[z]))*(f(u[z+bit(b)])-f(u[z]));if(String(mul(face(u,a,b,h),face(u,b,a,h)))!==String([expected,1n]))throw Error('face transpose');edgeTests++;}
 let six=1n;for(let d=0;d<3;d++)for(let z=0;z<8;z++)if(!(z&bit(d))&&(z===1||z===2||z===4))six*=f(u[z+bit(d)])-f(u[z]);
 let old=[V(u,0,1,2),V(u,1,2,0),V(u,2,0,1)];let full=old.reduce(mul,[1n,1n]);const exact=div(full,[six,1n]);const sqrt=N=>{if(N<0n)throw Error('negative square');if(N===0n)return 0n;let a=N,b=(a+1n)/2n;while(b<a){a=b;b=(a+N/a)/2n;}return a};if(sqrt(exact[0])**2n!==exact[0]||sqrt(exact[1])**2n!==exact[1])throw Error('not rational square');
 const p=30029n,ss=old.map(z=>Number(l(z[0]*z[1],p)));if(ss.includes(0))throw Error('native dead');const Js=[1,2].map(z=>f(u[z+4])-f(u[z]));const unary=u0=>[0,1].reduce((r,d)=>r*(f(u[u0+3])-f(u[u0+bit(1-d)])),1n);
 // With c=0, internal weight-1→2 edges go to u[3]; c=1 they go out from u[4].
 const other=(f(u[5])-f(u[4]))*(f(u[6])-f(u[4]));if(six!==Js[0]*Js[1]*unary(0)*other)throw Error('shore decomposition');
 if(ss.reduce((a,b)=>a*b)!==Number(l(six,p)))throw Error('wrong old signs');
 if(i<2&&j>=2)signs.push({i,j,recuts:ss,product:Number(l(six,p))});tests++;}
const options=[];for(let mask=0;mask<16;mask++){const XX=X.map((e,i)=>mask&(1<<i)?[e[0],e[2],e[1],e[3]]:e);let table=[],ss0=[];for(let i=0;i<2;i++)for(let j=2;j<4;j++){const u=cube(XX[i],XX[j]);const olds=[V(u,0,1,2),V(u,1,2,0),V(u,2,0,1)];let vals=olds.map(z=>Number(l(z[0]*z[1],30029n)));table.push(vals.reduce((a,b)=>a*b));ss0.push(vals)}if(table.reduce((a,b)=>a*b)===-1)options.push({mask,table,ss0})};console.log(JSON.stringify({edgeTests,tests,signs,nongauge:options[0]}));