"use strict";
function assert(b,s){if(!b)throw Error(s);}
function pw(a,k,p){let r=1;a=m(a,p);while(k){if(k&1)r=r*a%p;a=a*a%p;k>>=1;}return r;}
const m=(x,p)=>(x%p+p)%p, P=x=>x**3, Q=(x,y)=>x*x+x*y+y*y;
function div(a,b,p){assert(m(b,p)!==0,"unit denominator");return m(m(a,p)*pw(b,p-2,p),p);}
function phi(a,b,p){
 const [x,y]=a,[z,w]=b;
 return div((P(z)-P(x))*((x-y)*Q(z,w)-(z-w)*Q(x,y)),(z-x)*Q(w,y)-(w-y)*Q(z,x),p);
}
const rev=E=>E.map(([x,y])=>[y,x]);
function hol(E,F,p){return div(phi(E[0],E[1],p)*phi(F[0],F[1],p),phi(E[0],F[0],p)*phi(E[1],F[1],p),p);}
const fixtures=[
 {x:[2,3,4,30],y:[29,13,1,8],base:[39,32,27,26],t:15255,p:113,old:[53,7]},
 {x:[15,34,21,32],y:[36,27,14,25],base:[29,9,65,67],t:-293517,p:1553,old:[1094,1004]}
];
function checkFixture(d){
 const p=d.p,A=[...d.x,...d.y,...d.base],S=A.map(P), root=d.base;
 const h=P(root[1])-P(root[0]), V=[0,h,d.t-P(root[0])+P(root[2]),d.t-P(root[0])+P(root[3])];
 const dirs=[[0,2],[1,3],[0,3],[1,2]];
 const ep=dirs.map(([i,j])=>A.flatMap(x=>A.filter(y=>P(y)-P(x)===V[j]-V[i]).map(y=>[x,y]))[0]);
 const rows=dirs.map(([i,j],l)=>[[root[i],root[j]],ep[l]]);
 const score=([x,y])=>P(x)-P(y);
 assert(rows.every(([a,b])=>score(b)-score(a)===-d.t)&&d.t%p===0,"original unchanged exact level");
 const roots=[...root,...ep.flat()];
 assert(new Set(roots).size===12&&new Set([-1,1].flatMap(s=>roots.map(x=>m(s*x,p)))).size===24,"12 physical native-private roots");
 assert(new Set([-1,1].flatMap(s=>roots.map(x=>m(s*P(x),p)))).size===24,"12 physical score-private roots");
 const red=new Set(root.slice(0,2).map(P)),blue=new Set(root.slice(2).map(P));
 assert([...red].every(x=>!blue.has(x)),"actual red/blue anchor coloring");
 for(const sign of [-1,1])for(const v of V)for(const a of S){
   const b=v-sign*a;
   assert(V.filter(w=>S.includes(sign*(w-b))).length<=2,"unchanged full-alphabet ± holes");
 }
 let out=[];
 for(let j=0;j<2;j++){
   const E=rows[2*j],F=rows[2*j+1], H=hol(E,F,p), Hrev=hol(rev(E),rev(F),p);
   assert(H===d.old[j]&&Hrev!==0,"same old and literal reversed chart");
   const [x,y,u,v]=E.flat(),[z,w,Z,W]=F.flat(),a=P(z)-P(x),b=P(w)-P(y),c=P(Z)-P(u),dd=P(W)-P(v);
   const secondary=(V[dirs[2*j+1][0]]-P(Z))-(V[dirs[2*j][0]]-P(u));
   assert(c===a-secondary&&dd===b-secondary,"independent matching carried in actual W");
   assert(div(Hrev,H,p)===div(m(a,p)*m(c,p),m(b,p)*m(dd,p),p),"actual single orientation quotient");
   out.push([H,Hrev,secondary]);
 }
 if(typeof console!=="undefined")console.log({p,t:d.t,holonomyForwardReverseAndOtherSwitch:out});
}
for(const f of fixtures)checkFixture(f);
if(typeof console!=="undefined")console.log("original short-C4 color/dual-reversal attachment PASS");
