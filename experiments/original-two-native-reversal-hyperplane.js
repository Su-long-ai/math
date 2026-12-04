'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
const X=[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]].map(a=>a.map(BigInt));
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
function l(z,p){let b=(z%p+p)%p,r=1n;for(let e=(p-1n)/2n;e;e>>=1n,b=b*b%p)if(e%2n)r=r*b%p;return r===p-1n?-1n:r;}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]], score=e=>e.map(f), level=e=>f(e[0])-f(e[1])-f(e[2])+f(e[3]), head=(E,F,i,j)=>rat((f(F[i])-f(E[i]))*(f(F[j])-f(E[j])),(f(E[i])-f(E[j]))*(f(F[i])-f(F[j])));
const add=(r,s)=>rat(r[0]*s[1]+r[1]*s[0],r[1]*s[1]);
function horiz(E,F){let [x,y,z,w]=E.map(f),[a,b,c,d]=F.map(f),j=E[0]-E[1],k=E[2]-E[3],r=F[0]-F[1],s=F[2]-F[3];return add(rat((x-y-a+b)*r,j-r),rat((z-w-c+d)*k,k-s))}
const p0=30029n;let reals=0,ex=null;
for(let mask=0;mask<16;mask++){const B=X.map((e,i)=>mask&(1<<i)?[e[0],e[2],e[1],e[3]]:e);let tab=[];for(let i=0;i<2;i++)for(let j=2;j<4;j++){const e=B[i],g=B[j],er=rev(e),gr=rev(g),v=V(cube(e,g),0,1,2),w=V(cube(er,gr),0,1,2);if(level(er)!==-level(e)||level(e)!==level(g)||level(e)%p0)throw Error('native');const Z=div(v,w);if(String(Z)!==String(div(head(e,g,0,2),head(e,g,1,3)))||add(horiz(e,g),horiz(er,gr))[0]!==0n)throw Error('full reversal');const s=Number(l(Z[0]*Z[1],p0));if(!s)throw Error('old unit');tab.push(s);reals++}if(tab.reduce((a,b)=>a*b)===-1&&!ex)ex={mask,tab}}
const mulc=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],addc=([a,b],[c,d])=>[a+c,b+d],exp=(x,n)=>[Math.cos(2*Math.PI*x/n),Math.sin(2*Math.PI*x/n)],abs=v=>Math.hypot(...v);
let tests=0,excTests=0,mx=0;for(let p of [5,7,11,13]){let logs;for(let primitive=2;primitive<p;primitive++){logs=Array(p).fill(-1);let x=1,e=0;while(logs[x]<0){logs[x]=e++;x=x*primitive%p}if(e===p-1)break}
 const mod=x=>(x%p+p)%p,chi=(y,e)=>y&&e?exp(logs[y]*e,p-1):[0,0];for(let h of [...new Set([1,2,(p-1)/2])]){const hs=[h,p-1-h,h,p-1-h],chs=hs.map(e=>Array.from({length:p},(_,y)=>chi(y,e)));const tr=chs.map(table=>Array.from({length:p},(_,z)=>table.reduce((s,c,y)=>addc(s,mulc(c,exp(z*y,p))),[0,0])));const vals=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){let d=mod(-a-b-c);let y=mulc(mulc(chs[0][a],chs[1][b]),mulc(chs[2][c],chs[3][d]));if(abs(y)>.5)vals.push([a,b,c,y])}
 for(let aa=0;aa<p;aa++)for(let bb=0;bb<p;bb++)for(let cc=0;cc<p;cc++){let al=[aa,bb,cc,0],by=new Map();for(let i=0;i<4;i++)by.set(al[i],(by.get(al[i])??0)+hs[i]);let bad=[...by.values()].every(v=>v%(p-1)===0);let predicted=[0,0];for(let t=0;t<p;t++){let v=[1,0];for(let i=0;i<4;i++)v=mulc(v,tr[i][mod(t+al[i])]);predicted=addc(predicted,v)}predicted=predicted.map(x=>x/p);if(!bad&&abs(predicted)>3*p**1.5+4*p+1e-7)throw Error('Weil');if(bad){if(by.size>2||[...by.keys()].some(z=>al.filter(x=>x===z).length===1))throw Error('line accounting');excTests++}
 if((aa+2*bb+cc)%5===0){let v=[0,0];for(let [a,b,c,y] of vals)v=addc(v,mulc(y,exp(mod(a*aa+b*bb+c*cc),p)));let d=abs(addc(v,predicted.map(z=>-z)));mx=Math.max(mx,d);if(d>2e-8)throw Error('DFT normalization');tests++}
 }}}
console.log(JSON.stringify({reals,nongauge:ex,directFourier:tests,badFrequencies:excTests,maxError:mx}));
