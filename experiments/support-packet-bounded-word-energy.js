'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]],Vh=(e,g)=>V(cube(e,g),0,1,2),mix=(e,g)=>mul(div(Vh(e,g),Vh(rev(e),rev(g))),div(Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g))))),q=503n;
const raw=[[10,32,14,30],[45,105,27,107],[91,194,86,195],[52,209,17,210],[19,21,16,20],[34,182,69,179],[46,54,9,63],[78,180,116,168]];
const pairs=new Map;for(let a=1;a<=220;a++)for(let b=a+1;b<=220;b++){let s=a**3+b**3;if(!pairs.has(s))pairs.set(s,[]);pairs.get(s).push([a,b])}
const used=new Set(raw.flat()), col=new Set(raw.map(([a,b])=>(a**3+b**3)%503));
for(let [s,ar] of pairs){if(raw.length>=13)break;if(col.has(s%503)||!pairs.has(s-4024))continue;let found=false;for(let a of ar)for(let b of pairs.get(s-4024)){let e=[...a,...b];if(found||new Set(e).size!==4||e.some(i=>used.has(i)))continue;raw.push(e);e.forEach(v=>used.add(v));col.add(s%503);found=true}}
function liveframe(e,g){const [x,y,z,w]=e,[a,b,c,d]=g;const face=(x,y,u,v)=>[x-y,u-v,(x-y)-(u-v),f(x)-f(y),f(u)-f(v),f(u)-f(x),(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)].every(s=>s%q!==0n);return (f(x)-f(y)-f(a)+f(b))%q!==0n && face(x,y,z,w)&&face(a,b,c,d)&&face(x,y,a,b)&&face(z,w,c,d)}let rows=raw.map(([a,b,c,d])=>[a,c,d,b].map(BigInt)),sc=rows.map(e=>e.map(f)),dip=(a,b,i)=>sc[b][i]-sc[a][i],tab=Array.from({length:rows.length},()=>[]),unit=(r)=>r[0]%q&&r[1]%q;for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){if(i===j)continue;try{let e=rows[i],g=rows[j];if(![[e,g],[rev(e),rev(g)],[tr(e),tr(g)],[rev(tr(e)),rev(tr(g))]].every(([a,b])=>liveframe(a,b)))continue;let wo=[Vh(e,g),Vh(rev(e),rev(g)),Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g)))];if(wo.every(unit))tab[i][j]=mix(e,g)}catch(err){if(err.message!=='zero')throw err}}
const fl=v=>{let n=Number(v<0n?-v:v),ps=[];for(let k=2;k*k<=n;k++){let e=0;while(n%k===0){n/=k;e++}if(e%2)ps.push(k)}if(n>1)ps.push(n);return ps};

const ok=(z,m)=>{if(!z)throw Error(m);};
const val=(x,p)=>{p=BigInt(p);for(let e=0;;e++,x/=p)if(x%p!==0n)return e;};
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const starts=ds=>ds.flatMap(x=>fl(x));
const scores=(e,F)=>[0,3].map(i=>dip(e,F,i));
const words=(ah,F0,F)=>ah.slice(1).map(e=>div(mul(tab[e][F],tab[ah[0]][F0]),mul(tab[e][F0],tab[ah[0]][F])));
const rig=(ah,F0,F)=>{let row=[1n,1n],r=(e,f)=>{const [a,b]=scores(e,f);return rat(a,b);};
 for(const e of ah.slice(1))row=mul(row,div(mul(r(e,F),r(ah[0],F0)),mul(r(e,F0),r(ah[0],F))));
 return mul(row,row);
};
let res=null;
search:for(let E0=0;E0<rows.length;E0++)for(let E1=0;E1<rows.length;E1++)for(let E2=E1+1;E2<rows.length;E2++)for(let F0=0;F0<rows.length;F0++){
 let A=[E0,E1,E2];
 if(new Set([...A,F0]).size!==4||A.some(e=>!tab[e][F0]))continue;
 const fixed=A.flatMap(e=>scores(e,F0)),su=[];
 for(let F=0;F<rows.length;F++)if(![...A,F0].includes(F)&&A.every(e=>tab[e][F]))su.push({F,ds:A.flatMap(e=>scores(e,F))});
 for(let x=0;x<su.length;x++)for(let y=0;y<x;y++){
   const x0=su[x],y0=su[y],tu=[x0,y0],D=tu.flatMap(x=>x.ds);
   let privateSets=tu.map((v,h)=>v.ds.map((d,i)=>fl(d).filter(q=>q>3&&q!==503&&fixed.every(z=>z%BigInt(q)!==0n)&&D.every((z,j)=>j===h*v.ds.length+i||z%BigInt(q)!==0n))));
   if(privateSets.some(v=>v.slice(2).some(x=>x.length===0)))continue;
   const products=privateSets.map(v=>[0,1].map(i=>v.slice(2).reduce((z,w,j)=>j%2===i?w.reduce((c,p)=>c*BigInt(p),z):z,1n)));
   if(products.flat().some(z=>z<221n))continue;
   const Q=tu.map(v=>words(A,F0,v.F).reduce(mul,[1n,1n]));
   for(let a=0;a<tu.length;a++)ok(eq(Q[a],rig(A,F0,tu[a].F)),'exact old full compounded word equals its physical score identity');
   const full=Q.reduce(mul,[1n,1n]),candidatePrimes=[...new Set(starts(D.concat(fixed)))];
   const code=new Set;for(const p of candidatePrimes)if(((val(full[0],p)-val(full[1],p))%4+4)%4===2)code.add(p);
   for(const v of privateSets)for(const s of v.slice(2))for(const p of s)ok(code.has(p),'genuinely private target factor survives in the one absolute fourth-power support');
   const decode=tu.map((v,a)=>[0,1].map(i=>Array.from({length:220},(_,j)=>j+1).filter(z=>privateSets[a].slice(2).every((l,k)=>k%2!==i||l.every(p=>(f(BigInt(z))-sc[A[1+Math.floor(k/2)]][i===0?0:3])%BigInt(p)===0n)))));
   for(let h=0;h<tu.length;h++)for(let i=0;i<2;i++)ok(decode[h][i].includes(Number(rows[tu[h].F][i?3:0])),'CRT true moving root');
   res={oldPrime:503,oldLevel:4024,anchorRows:A.map(z=>rows[z].map(String)),baseRow:rows[F0].map(String),movingRows:tu.map(x=>rows[x.F].map(String)),privateSets,products:products.map(v=>v.map(String)),coverCode:[...code],decode};break search;
 }
}
ok(res,'actual two-target packet found');
ok(res.decode.every(x=>x.every(y=>y.length===1)),'the exhibited assigned CRT receiver gets singleton roots');
if(require.main===module)process.stdout.write(JSON.stringify(res)+'\n');
