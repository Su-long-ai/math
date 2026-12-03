'use strict';
const ck=(x,m)=>{if(!x)throw new Error(m);};
const mod=(x,p)=>((x%p)+p)%p;
const k=6,p=31,q=59,C=14,D=4,h=-3758182,t=1173350;
const rows=[[3,119,123,153],[4,80,103,147]];
const f=x=>x*x*x+k*x, S=(x,w)=>f(x)+f(w);
const roots=rows.flat(), raw=(x,p)=>Math.min(mod(x,p),p-mod(x,p));
for(const r of [p,q]){
  ck(new Set(roots.map(x=>raw(x,r))).size===8,'eight genuinely distinct raw residues');
  ck(new Set(roots.map(x=>raw(f(x),r))).size===8,'eight genuinely distinct score residues');
}
const z=rows.map(([x,w,y,v])=>[S(x,w),S(y,v)]);
ck(z[0][0]-z[1][0]===t&&z[0][1]-z[1][1]===t,'literal first increment');
ck(z.every(([a,b])=>a-b===h),'literal common translate');
ck(!mod(t,p)&&mod(t,q)&&!mod(h,q)&&mod(h,p),'strict transverse genuine labels');
ck(z.every(([a,b])=>mod(a,p)===C&&mod(b,p)===D),'same two first-prime carries');
ck(z.every(([a,b])=>mod(a,q)===mod(b,q))&&mod(z[0][0],q)!==mod(z[1][0],q),'distinct selected CRT columns');
const s=rows.map(([x,w,y,v])=>[x+w,y+v]), J=s[0][0]*s[1][1]-s[1][0]*s[0][1];
ck(J!==0&&!mod(J,p),'same modular ordinary-sum ratio, not literal ratio');

let assigned=0, maxOverlap=0;
const K=512;
const sets=[];
for(let j=0;j<3;j++){
  const X=new Set(Array.from({length:K-2},(_,i)=>j*(K-2)+i));
  X.add(3*(K-2)+j);
  X.add(3*(K-2)+(j+1)%3);
  sets.push(X);
}
const a=new Set(sets.flatMap(X=>Array.from(X))).size;
ck(K*K>=144*a,'above large-carrier threshold');
for(let i=0;i<sets.length;i++){
  const X=sets[i];
  for(let j=i+1;j<sets.length;j++){
    const co=[...X].filter(x=>sets[j].has(x)).length;
    maxOverlap=Math.max(maxOverlap,co);
  }
  const privatePoints=[...X].filter(x=>sets.every((Y,j)=>j===i||!Y.has(x)));
  ck(privatePoints.length>=K/2,'disjoint trimmed incidences');
  assigned+=privatePoints.length;
}
ck(sets.length<=2*a/K && sets.length*K*(K-1)<=2*K*assigned,'curve and edge budgets');

const g=7, planeSize=g*g, lines=[];
for(let a=0;a<g;a++)for(let b=0;b<g;b++)
  lines.push(Array.from({length:g},(_,x)=>x*g+mod(a*x+b,g)));
for(let b=0;b<g;b++)lines.push(Array.from({length:g},(_,y)=>b*g+y));
const pairCount=new Map;
for(const L of lines)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
  const key=[L[i],L[j]].sort((a,b)=>a-b).join(',');
  pairCount.set(key,(pairCount.get(key)||0)+1);
}
ck(planeSize===g*g && pairCount.size===planeSize*(planeSize-1)/2 && Math.max(...pairCount.values())===1,'abstract square-root packing boundary');
const polyCoeffs=t=>[t*t+8,6*t+1,t+3];
const cert=1-6*3;
let resultantChecks=0;
for(const r of [5,7,11,13,17,19,23,29,31,37,41,43])for(let carry=0;carry<r;carry++){
 const zero=polyCoeffs(carry).every(x=>!mod(x,r)); 
 if(zero)ck(!mod(cert,r)&&r===17&&carry===14,'common vanishing carries divide a fixed nonzero resultant');
 resultantChecks++;
}
console.log(JSON.stringify({p,q,h,t,J,actualPrivateRoots:roots.length,K,a,assigned,maxOverlap,thresholdPairPacking:pairCount.size,cert,resultantChecks}));
