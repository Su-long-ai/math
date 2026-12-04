#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const abs=x=>x<0n?-x:x, mod=(x,m)=>(x%m+m)%m;
function gcd(a,b){ a=abs(a); b=abs(b); while(b) [a,b]=[b,a%b]; return a; }
const lcm=(a,b)=>a/gcd(a,b)*b;
function frac(n,d){assert(d);const g=gcd(n,d)*(d<0n?-1n:1n);return [n/g,d/g];}
function inv(a,m){
 let [x,y,u,v]=[mod(a,m),m,1n,0n];
 while(y){const t=x/y; [x,y,u,v]=[y,x%y,v,u-t*v];}
 assert.equal(x,1n);return mod(u,m);
}
const f=x=>x**3n, gap=([x,y])=>x-y, norm=([x,y])=>x*x+x*y+y*y;
const score=([x,y])=>f(x)-f(y), mark=(a,b)=>gap(a)*norm(b)-gap(b)*norm(a);
const cross=([x,y],[z,w])=>(z-x)*norm([w,y])-(w-y)*norm([z,x]);
const phase=(a,b)=>[(f(b[0])-f(a[0]))*mark(a,b),cross(a,b)];
function ordUnit(x,p){assert(x);let v=0;while(x%p===0n){x/=p;v++;}return [v,mod(x,p)];}
function mixed([a,b,c,d],p){
 let v=0,u=1n;
 for(const [X,Y,s] of [[a,c,1],[b,d,1],[a,b,-1],[c,d,-1]]){
  const [num,den]=phase(X,Y),[vn,un]=ordUnit(num,p),[vd,ud]=ordUnit(den,p);
  v+=s*(vn-vd); u=mod(u*(s===1?un*inv(ud,p):ud*inv(un,p)),p);
 }
 return [v,u];
}
const raw=(rows,p)=>
  [x=>x,f].every(r=>new Set(rows.flat().flatMap(x=>[mod(r(x),p),mod(-r(x),p)])).size===16)&&
  rows.flat().every(x=>mod(x,p));
function fixture(a,pE,pF,q,two,all){
 a=a.map(c=>c.map(BigInt));[pE,pF,q]=[pE,pF,q].map(BigInt);
 const t=score(a[0])-score(a[1]);assert.equal(t,score(a[2])-score(a[3]));
 assert([pE,pF,q].every(p=>raw(a,p)&&mod(t,p)));assert(pE!==q&&pF!==q);
 assert.equal(mod(mark(a[0],a[2]),q),0n);
 assert.equal(mod(mark(a[1],a[3]),q)===0n,two);
 assert.equal(mixed(a,pE)[0],-1);assert.equal(mixed(a,pF)[0],-1);
 const r=gap(a[2]),s=gap(a[3]),U=a[2][0]+a[2][1],W=a[3][0]+a[3][1],
   A=s*W,B=r*U,F=r*A*A-s*B*B,R=2n+a.flat().reduce((v,x)=>v>x?v:x,0n)+abs(r)+abs(s)+U+W,
   m=2n*(pE*pF)**3n,D=m*q*F*F,T=1n+m*q*D*R**12n,K=q*q*(pE*pF)**3n;
 assert(mod(r*s*U*W*F,q));
 const candidates=[], qsize=all?Number(q):67;
 for(let z=0;z<qsize;z++){
   const h=BigInt(z),E=D*h,Z=B*T+E, den=r*A*A*T*T-s*Z*Z;
   const shifts=[A*A*E*T,A*E*Z],rows=[...a.slice(0,2).map(pair=>pair.map(x=>[x,1n])),
        a[2].map(x=>frac(x*den+shifts[0],den)),a[3].map(x=>frac(x*den+shifts[1],den))];
   for(let i=0;i<4;i++)for(let j=0;j<2;j++){
     const [N,J]=rows[i][j],x=a[i][j];
     assert(4n*abs(N-x*J)<J);
     for(const p of [pE**3n,pF**3n,q])assert.equal(mod(N*inv(J,p),p),mod(x,p));
   }
   const [N,J]=rows[2][0],[M,L]=rows[2][1];assert.equal(N*L-M*J,r*J*L);
   const [G,H]=rows[3][0],[I,O]=rows[3][1];assert.equal(G*O-I*H,s*H*O);
   const B0=rows.flat().reduce((l,[,b])=>lcm(l,b),1n);
   const B1=B0*inv(B0,K);
   candidates.push({rows,B0,B1});
 }
 const common0=all?candidates.reduce((l,x)=>lcm(l,x.B0),1n):0n;
 const common=all?common0*inv(common0,K):0n;
 const labels=new Set(), k1=new Set(); let repeated=0,maxHeight=0;
 for(const {rows,B1} of candidates){
   const L=all?common:B1, ints=rows.map(pair=>pair.map(([n,d])=>n*(L/d)));
   assert.equal(score(ints[0])-score(ints[1]),t*L**3n);
   assert.equal(score(ints[2])-score(ints[3]),t*L**3n);
   for(const p of [pE,pF,q])assert(raw(ints,p));
   assert.equal(mixed(ints,pE)[0],-1);assert.equal(mixed(ints,pF)[0],-1);
   assert(ints.flat().every(x=>x>0n));
   const ek=(c,p)=>mod(norm(c)*inv(gap(c),p),p);
   const v=mod(ek(ints[2],q*q)-ek(ints[0],q*q),q*q);
   assert.equal(v%q,0n);k1.add(String(v/q));
   const [j,u]=mixed(ints,q);assert(j>=(two?2:1));
   if(j===(two?2:1))labels.add(String(u));else repeated++;
   maxHeight=Math.max(maxHeight,...ints.flat().map(x=>String(x).length));
 }
 assert.equal(k1.size,qsize);
 if(two&&all){assert(labels.size>=(qsize-2)/2);assert(repeated<=2);}
 else if(!two){assert.equal(labels.size,qsize-repeated);assert(repeated<=1);}
 return {q:String(q),two,commonExactSource:all,qsize,unitLabels:labels.size,repeated,maxHeight};
}
console.log(JSON.stringify([
 fixture([[249,34],[54,52],[36,369],[327,465]],7517,58511,14813,false,false),
 fixture([[74,18],[108,68],[22,4],[88,50]],32441,359,41,true,true)
]));
