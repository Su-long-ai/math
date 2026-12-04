'use strict';
const abs=x=>x<0n?-x:x, gg=(a,b)=>b?gg(b,a%b):abs(a),rat=(a,b)=>{if(!b)throw Error('zero denominator');let d=gg(a,b);return b<0n?[-a/d,-b/d]:[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]);
const f=x=>x*x*x,Q=(a,b)=>a*a+a*b+b*b;
const sc=z=>{if(!z)throw Error('zero class');let x=abs(z),r=z<0n?-1n:1n;for(let d=2n;d*d<=x;d+=(d===2n?1n:2n)){let o=0;while(x%d===0n){x/=d;o^=1}if(o)r*=d}return r*x};
const cls=z=>sc(z[0])*sc(z[1])/gg(sc(z[0]),sc(z[1]))**2n;
const physical= [[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]].map(r=>r.map(BigInt));
function phi(a,c){const [x,y]=a,[u,v]=c,j=x-y,k=u-v;return rat((f(u)-f(x))*(j*Q(u,v)-k*Q(x,y)), (u-x)*Q(v,y)-(v-y)*Q(u,x))}
const V=(E,F)=>div(mul(phi(E.slice(0,2),F.slice(0,2)),phi(E.slice(2),F.slice(2))),mul(phi(E.slice(0,2),E.slice(2)),phi(F.slice(0,2),F.slice(2))));
const rev=([x,y,u,v])=>[y,x,v,u];
const C=(E,F)=>rat((f(E[0])-f(F[0]))*(f(E[2])-f(F[2])),(f(E[0])-f(E[2]))*(f(F[0])-f(F[2])));
const T=E=>f(E[0])-f(E[1])-f(E[2])+f(E[3]);
for(const r of physical)if(T(r)!== -43992485n)throw Error('wrong level');
let checked=0;for(const E of physical)for(const F of physical)if(E!==F){const left=div(V(E,F),V(rev(E),rev(F))),right=div(C(E,F),C(rev(E),rev(F)));if(String(left)!==String(right))throw Error('recut');checked++;}
let norms=0,target=0;const rows=[];const chords=[];for(let x=1n;x<=22n;x++)for(let y=1n;y<=22n;y++)if(x!==y)chords.push([x,y,f(x)-f(y)]);
for(const [x,y,g] of chords)for(const [u,v,h] of chords)if(g-h===1449n && new Set([x,y,u,v]).size===4)rows.push([x,y,u,v]);
for(const E of rows.concat(physical))for(const F of rows.concat(physical)){if(T(E)!==T(F)||new Set([...E,...F]).size!==8)continue;let head=f(E[2])-f(F[2]),other=f(F[0])-f(F[2]),anchor=f(E[2])-f(F[0]);if(!head||!other||!anchor)continue;
 const last=cls(rat(head,other)), L=abs(last*anchor),k=abs(sc(head));if(L%k!==0n)throw Error('gcd propagation');const d=sc(head),z2=d*head,X=-d*F[2],A=0n,B=d**3n*f(E[2]);if(X**3n+A*X+B!==d*d*z2)throw Error('physical twist');norms++;
 for(const E2 of rows.concat(physical)){if(T(E2)!==T(E)||new Set([...E,...E2,...F]).size!==12)continue;
 const ratF=div(C(E2,F),C(E,F));const a=f(E2[0])-f(F[0]),b=f(E[0])-f(F[0]),c=f(E[0])-f(E[2]),d=f(E2[0])-f(E2[2]);const shadow=div(ratF,rat(a*c,b*d));if(String(shadow)!==String(rat(f(E2[2])-f(F[2]),f(E[2])-f(F[2]))))throw Error('target vertical did not cancel');target++;
 }}
console.log(JSON.stringify({checked,rows:rows.length,norms,target}));