'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
const X=[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]].map(a=>a.map(BigInt));
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
function l(z,p){let b=(z%p+p)%p,r=1n;for(let e=(p-1n)/2n;e;e>>=1n,b=b*b%p)if(e%2n)r=r*b%p;return r===p-1n?-1n:r;}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rows=[[45,27,107,105],[10,14,30,32],[91,86,195,194],[2,42,53,61],[4,36,50,56],[7,12,23,26]].map(xs=>xs.map(BigInt));
const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]],vh=(e,g)=>V(cube(e,g),0,1,2),
b4=(e,g)=>mul(div(vh(e,g),vh(rev(e),rev(g))),div(vh(tr(e),tr(g)),vh(rev(tr(e)),rev(tr(g)))));const [F,F0,E0,...es]=rows;
const lvs=e=>f(e[0])-f(e[1])-f(e[2])+f(e[3]);if(rows.some(e=>lvs(e)!==4024n))throw Error('old t');let cubes=0,els=[];
for(let e of [E0,...es])for(let g of [F0,F]){for(let [e0,g0] of [[e,g],[rev(e),rev(g)],[tr(e),tr(g)],[rev(tr(e)),rev(tr(g))]]){let [a,b,c,d]=e0,[w,x,y,z]=g0;for(let [X,Y,U,W] of [[a,b,c,d],[w,x,y,z],[a,b,w,x],[c,d,y,z]]){const J=X-Y,R=U-W;for(let h of [f(X)-f(Y),f(U)-f(W),J,R,J-R,f(U)-f(X),J*Q(U,W)-R*Q(X,Y),(U-X)*Q(W,Y)-(W-Y)*Q(U,X)])if(h%503n===0n)throw Error('native mask')}cubes++}}
const words=es.map(e=>div(mul(b4(e,F),b4(E0,F0)),mul(b4(e,F0),b4(E0,F)))),Z=words.reduce(mul,[1n,1n]);
const marks=[[[43],[]],[[11],[1627]],[[41],[2221]],[[],[409]],[[],[2389]],[[79],[14431]]];
const vp=(n,p)=>{let v=0;while(n%p===0n){n/=p;v++}return v};let mods=[[1n,1n],[1n,1n]],all=new Set;
for(let j=0;j<6;j++){const k=j%2,slot=k?3:0,e=es[j>>1],z=F[slot],a=e[slot];for(let type=0;type<2;type++)for(let pr of marks[j][type]){let r=BigInt(pr),v=vp(Z[0],r)-vp(Z[1],r);if((v%4+4)%4!==2||all.has(pr))throw Error('nonprivate');all.add(pr);if(type?((z-a)%r===0n||Q(z,a)%r!==0n||pr%3!==1):((z-a)%r!==0n||Q(z,a)%r===0n))throw Error('wrong root branch');mods[k][type]*=r;}}
if(mods.flat().some(z=>z<=440n))throw Error('span');const bins=[0,1].map(k=>[0,1].map(type=>Array.from({length:220},(_,j)=>BigInt(j+1)).filter(z=>marks.every((ss,i)=>i%2!==k||ss[type].every(pr=>{let r=BigInt(pr),a=es[i>>1][k?3:0];return (type?Q(z,a):z-a)%r===0n}))).map(String)));
let tests=0;for(let a=-5n;a<=5n;a++)for(let b=-5n;b<=5n;b++)for(let k=-2n;k<=2n;k++)for(let z=1n;z<8n;z++){let qa=z*z+a*z+a*a+k,qb=z*z+b*z+b*b+k,A=-3n*a*a-4n*k,C=-3n*b*b-4n*k,B=4n*a*a+4n*b*b-2n*a*b+8n*k;if(B*B-4n*A*C!==16n*(a-b)**2n*(a*a+a*b+b*b+k))throw Error('resultant');if(!qa||!qb||!A||!C||B*B===4n*A*C)continue;
 // qa/qb=s*w^2 at s=qa*qb, w=1/qb; multiply the even quartic by qb^4.
 const Tn=qa,Td=qb,hn=2n*(Td-Tn)*z+a*Td-b*Tn;if(hn*hn!==A*Td*Td+B*Tn*Td+C*Tn*Tn)throw Error('discriminant');let xx=C*qa*qa, yy=C*qa*qa*hn, s=qa*qb;if(yy*yy!==xx*(xx*xx+B*s*xx+A*C*s*s))throw Error('torsion map');tests++}
console.log(JSON.stringify({cubes,models:tests,products:mods.map(a=>a.map(String)),bins}));