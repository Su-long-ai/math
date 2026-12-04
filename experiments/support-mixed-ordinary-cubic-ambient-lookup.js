'use strict';
const ok=(v,m)=>{if(!v)throw Error(m)},f=x=>x**3,mod=(a,b)=>(a%b+b)%b;
const A=[13,208,203,59,67,232,175,73,1,77,8];
const E=[13,208],I=[203,59],B=[67,232],J=[175,73],C=[1,77],F=[1,8];
const [p,p1,Q,r0,r1,ell]=[113,89,83,2,7,3];
const d=x=>x[0]-x[1],g=x=>f(x[0])-f(x[1]);
const t=g(E)-g(I),s=g(E)-g(B),m=d(E)-d(I),m1=d(B)-d(J),u=d(E)-d(B),v=d(I)-d(J);
ok(t===g(B)-g(J)&&s===g(I)-g(J)&&t&&s,'true exact scalar and transverse levels');
ok([m,m1,u,v].every(Boolean)&&mod(m,p)===0&&mod(m1,p1)===0&&mod(t,ell)===0&&mod(s,Q)===0&&mod(u,r0)===0&&mod(v,r1)===0,'all six marks on actual atoms');
const private8=[...E,...I,...B,...J];ok(new Set(private8).size===8,'eight distinct true roots');
for(const [R,q] of [[private8,Q],[[...E,...I],p],[[...B,...J],p1]])for(const x of R)for(const z of [x=>x,f]){
 ok(mod(z(x),q)&&A.every(y=>y===x||(mod(z(x)-z(y),q)&&mod(z(x)+z(y),q))),'full ambient signed raw and score isolation');
}
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1],D=A.flatMap(x=>A.filter(y=>x!==y).map(y=>[x,y]));
const key=(x,z,P,Q)=>mod(d(x)-d(z),P)===0&&mod(g(x)-g(z),Q)===0;
const look=(dg,sc,P,Q)=>D.filter(x=>mod(dg-d(x),P)===0&&mod(sc-g(x),Q)===0);
for(const [x,P] of [[E,p],[I,p],[B,p1],[J,p1]]){
 const prod=D.filter(z=>key(x,z,P,Q));ok(prod.length===1&&same(prod[0],x),'each source chord has unique mixed key');
}
ok(!same(B,C)&&mod(d(B)-d(C),p1)===0&&d(B)!==d(C)&&mod(g(B)-g(C),Q),'different exact-gap ambient p-only rival');
ok(!same(B,F)&&mod(g(B)-g(F),Q)===0&&g(B)!==g(F)&&mod(d(B)-d(F),p1),'different exact-score ambient Q-only rival');
const gotB=look(d(J),g(E),p1,Q),gotI=look(d(E),g(J),p,Q);
ok(gotB.length===1&&same(gotB[0],B)&&gotI.length===1&&same(gotI[0],I),'actual two diagonal readers, no small r names');
const bOnlyD=D.filter(x=>mod(d(J)-d(x),p1)===0),bOnlyG=D.filter(x=>mod(g(E)-g(x),Q)===0);
ok(bOnlyD.length>1&&bOnlyG.length>1&&D.filter(x=>g(x)===g(E)+g(J)-g(gotB[0])).some(x=>same(x,I)),'both names actually necessary in ambient keys, then exact companion');
console.log(JSON.stringify({marks:[p,p1,ell,r0,r1,Q],ambient:A.length,trueLevels:[t,s],exactOrdinary:[m,m1,u,v],pOnly:bOnlyD.length,QOnly:bOnlyG.length,mixed:[gotB.length,gotI.length],adversaries:[C,F]}));
