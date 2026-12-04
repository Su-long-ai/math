'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
const X=[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]].map(a=>a.map(BigInt));
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
function l(z,p){let b=(z%p+p)%p,r=1n;for(let e=(p-1n)/2n;e;e>>=1n,b=b*b%p)if(e%2n)r=r*b%p;return r===p-1n?-1n:r;}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]],Vh=(e,g)=>V(cube(e,g),0,1,2),mix=(e,g)=>mul(div(Vh(e,g),Vh(rev(e),rev(g))),div(Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g))))),q=503n;
const raw=[[10,32,14,30],[45,105,27,107],[91,194,86,195],[52,209,17,210],[19,21,16,20],[34,182,69,179],[46,54,9,63],[78,180,116,168]];
const pairs=new Map;for(let a=1;a<=220;a++)for(let b=a+1;b<=220;b++){let s=a**3+b**3;if(!pairs.has(s))pairs.set(s,[]);pairs.get(s).push([a,b])}
const used=new Set(raw.flat()), col=new Set(raw.map(([a,b])=>(a**3+b**3)%503));
for(let [s,ar] of pairs){if(raw.length>=13)break;if(col.has(s%503)||!pairs.has(s-4024))continue;let found=false;for(let a of ar)for(let b of pairs.get(s-4024)){let e=[...a,...b];if(found||new Set(e).size!==4||e.some(i=>used.has(i)))continue;raw.push(e);e.forEach(v=>used.add(v));col.add(s%503);found=true}}
function liveframe(e,g){const [x,y,z,w]=e,[a,b,c,d]=g;const face=(x,y,u,v)=>[x-y,u-v,(x-y)-(u-v),f(x)-f(y),f(u)-f(v),f(u)-f(x),(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)].every(s=>s%q!==0n);return (f(x)-f(y)-f(a)+f(b))%q!==0n && face(x,y,z,w)&&face(a,b,c,d)&&face(x,y,a,b)&&face(z,w,c,d)}let rows=raw.map(([a,b,c,d])=>[a,c,d,b].map(BigInt)),sc=rows.map(e=>e.map(f)),dip=(a,b,i)=>sc[b][i]-sc[a][i],tab=Array.from({length:rows.length},()=>[]),unit=(r)=>r[0]%q&&r[1]%q;for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){if(i===j)continue;try{let e=rows[i],g=rows[j];if(![[e,g],[rev(e),rev(g)],[tr(e),tr(g)],[rev(tr(e)),rev(tr(g))]].every(([a,b])=>liveframe(a,b)))continue;let wo=[Vh(e,g),Vh(rev(e),rev(g)),Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g)))];if(wo.every(unit))tab[i][j]=mix(e,g)}catch(err){if(err.message!=='zero')throw err}}

const fac=v=>{let n=v<0n?-v:v,s=new Map;for(let d=2n;d*d<=n;d+=(d===2n?1n:2n)){let e=0;while(!(n%d)){e++;n/=d}if(e)s.set(d,e)}if(n>1n)s.set(n,1);return s};
const vp=(e,g)=>V(cube(e,g),0,1,2),rw=(i,j)=>div(vp(rows[i],rows[j]),vp(rev(rows[i]),rev(rows[j]))); // rational complete h-reversal
let checked=0,probes=0,paid=0,ex=null;
for(let f0=0;f0<3;f0++)for(let g=0;g<rows.length;g++)if(g!==f0){const ref=rows.map((_,i)=>i).filter(i=>i!==g&&i!==f0&&tab[i][g]&&tab[i][f0]);if(ref.length<5)continue;
 const [e0,...es]=ref.slice(0,5);let Vrat=[1n,1n];for(let h of es)Vrat=mul(Vrat,div(mul(rw(h,g),rw(e0,f0)),mul(rw(h,f0),rw(e0,g))));
 const all=es.flatMap(h=>[0,1,2,3].map(i=>dip(h,g,i)));const fixed=es.flatMap(h=>[0,1,2,3].map(i=>dip(h,f0,i)));let parts=[];for(let j=0;j<es.length;j++)for(let [r,e] of fac(all[4*j])){if(!(e%2)||fixed.some(z=>!(z%r))||es.some((_,v)=>v!==j&&!(all[4*v]%r)))continue;
 let a=0,b=0;for(let N=Vrat[0];!(N%r);N/=r)a++;for(let N=Vrat[1];!(N%r);N/=r)b++;probes++;if((a-b)%2)continue;
 let near=[];for(let k=0;k<es.length;k++)for(let i=1;i<=3;i++)if(all[4*k+i]%r===0n)near.push([k,i]);if(!near.length)throw Error('missing opposite slot');parts.push([Number(r),...near[0]]);paid++;}if(parts.length&&(!ex||parts.length>ex.parts.length))ex={g,f0,e0,es,parts};checked++}
console.log(JSON.stringify({checked,probes,paid,example:ex}));
