'use strict';
const ok=(v,m)=>{if(!v)throw Error(m)},mod=(a,p)=>(a%p+p)%p,k=-3,f=x=>x**3+k*x;
const d=a=>a[0]-a[1],g=a=>f(a[0])-f(a[1]);
const E=[205,187],I=[251,75],B=[105,227],J=[141,30];
const A=[...E,...I,...B,...J],p=79,p1=233,Q=137,r0=2,r1=13,ell=5;
const t=g(E)-g(I),s=g(E)-g(B),m=d(E)-d(I),n=d(B)-d(J),u=d(E)-d(B),v=d(I)-d(J);
ok(new Set(A).size===8&&Math.min(...A)>=4,'actual distinct positive injective-tail roots');
ok(t===g(B)-g(J)&&s===g(I)-g(J)&&[t,s,m,n,u,v].every(Boolean),'actual common score levels');
ok(!mod(m,p)&&!mod(n,p1)&&!mod(s,Q)&&!mod(t,ell)&&!mod(u,r0)&&!mod(v,r1),'six genuine marks');
for(const [pool,q] of [[A,Q],[[...E,...I],p],[[...B,...J],p1]])for(const x of pool)for(const U of [x=>x,f]){
 ok(mod(U(x),q)&&A.every(y=>y===x||mod(U(x)-U(y),q)&&mod(U(x)+U(y),q)),'signed isolation in same full root dictionary');
}
const D=A.flatMap(x=>A.filter(y=>y!==x).map(y=>[x,y]));
for(const [x,P] of [[E,p],[I,p],[B,p1],[J,p1]]){
 const data=D.filter(z=>!mod(d(x)-d(z),P)&&!mod(g(x)-g(z),Q));
 ok(data.length===1&&data[0][0]===x[0]&&data[0][1]===x[1],'true mixed-key unique physical chord');
}
const trace=(h,q)=>{
 const z=mod(h,q),a=-12*k,b=-432*z*z,disc=mod(-4*mod(a**3,q)*mod(b,q)-27*mod(b,q)**2,q);
 if(!z||!disc)return null;
 const squares=new Set(Array.from({length:(q-1)/2},(_,i)=>(i+1)**2%q));
 let char=0;for(let x=0;x<q;x++){const v=mod(x**3+a*x*x+b,q);if(v)char+=squares.has(v)?1:-1;}
 return -char;
};
const ext=(a,p,m)=>{
 let x=2n,y=BigInt(a); for(let i=1;i<m;i++)[x,y]=[y,BigInt(a)*y-BigInt(p)*x];return y;};
const zs=[1,2,3,4,5,6,8,10,12];
const a=trace(g(E),Q), b=trace(g(J),Q);
ok(a===-12&&b===-7&&a===trace(g(B),Q)&&b===trace(g(I),Q),'two actual paired native trace classes');
ok(zs.every(z=>ext(a,Q,z)!==ext(b,Q,z)),'not geometrically isogenous via every possible fourth-degree root-of-unity order');
const compatibility=[];
for(let c=-Math.floor(2*Math.sqrt(Q));c<=Math.floor(2*Math.sqrt(Q));c++)if(zs.some(z=>ext(a,Q,z)===ext(c,Q,z)))compatibility.push(c);
ok(!compatibility.includes(b)&&compatibility.includes(a)&&compatibility.includes(-a),'finite complete extension trace menu');
let scores=0,traceZero=0,maxTraceFibre=0;
for(const q of [31,37,47,59,101,137,193,211]){
 const r=new Map;
 for(let h=1;h<q;h++){const a=trace(h,q);if(a===null)continue;scores++;if(!a)traceZero++;r.set(a,(r.get(a)||0)+1);}
 maxTraceFibre=Math.max(maxTraceFibre,...r.values());
}
ok(traceZero>0,'trace-zero smooth variation included');
console.log(JSON.stringify({actualMarks:[p,p1,ell,r0,r1,Q],levels:[t,s],diagonalTraces:[a,b],traceCompatibleWithFirst:compatibility,extensionOrders:zs,smallNativeScoreChecks:scores,traceZero,maxTraceFibre}));
