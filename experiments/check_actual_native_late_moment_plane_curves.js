// Genuine old boxes, actual lag-prime assignments, and late per-prime fitted lines.
const f=x=>x**3+x,mod=(x,p)=>(x%p+p)%p,prime=p=>p>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,j)=>j+2).every(j=>p%j!==0);
const cap=175,C=250,Q=13,all=new Map;for(let x=1;x<=cap;x++)for(let y=1;y<x;y++){let g=f(x)-f(y),a=all.get(g)||[];a.push([x,y]);all.set(g,a)}
let boxes=new Map;
for(let [g,ab] of all)for(let [x,y] of ab)for(let [u,v] of all.get(g-C)||[]){if(new Set([x,y,u,v]).size<4)continue;
let s=x-y-u+v,q=x*x-y*y-u*u+v*v,X=[x,y,u,v],key=mod(g,Q),a=boxes.get(key)||[];
a.push({X,s,q,g});boxes.set(key,a)}
let edges=0,cells=0,cert=0,exact=0,fitEdge=0,late=0,headHits=0,tupleRepeats=new Map;
const P=Array.from({length:95},(_,j)=>j+31).filter(prime);
for(let [box,rs] of boxes){let marks=new Map;
for(let i=0;i<rs.length;i++)for(let j=0;j<rs.length;j++){let t=rs[i].g-rs[j].g;if(!t||new Set([...rs[i].X,...rs[j].X]).size!==8)continue;
let p=P.find(p=>t%p===0);if(!p)continue;if(t%(Q*p))throw Error('not original lag');let a=marks.get(p)||[];a.push([i,j]);marks.set(p,a);edges++}
for(let [p,e] of marks){let most=[],line=[];
for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){let a=rs[j].q-rs[i].q,b=rs[i].s-rs[j].s,c=-(a*rs[i].s+b*rs[i].q);
if(!(a%p||b%p))continue;
let hit=rs.map((r,k)=>mod(a*r.s+b*r.q+c,p)===0?k:-1).filter(k=>k>=0);if(hit.length>most.length){most=hit;line=[a,b,c]}}
if(!line.length)continue;cells++;let H=new Set(most);fitEdge+=e.filter(([i,j])=>H.has(j)).length;
for(let i=0;i<most.length;i++)for(let j=i+1;j<most.length;j++)for(let k=j+1;k<most.length;k++){
let [a,b,c]=[most[i],most[j],most[k]].map(i=>rs[i]);let det=(b.s-a.s)*(c.q-a.q)-(c.s-a.s)*(b.q-a.q);
if(det%p)throw Error('lost actual late line determinant');if(!det){exact++;continue}cert++;let id=box+':'+[most[i],most[j],most[k]].join('_'),ps=tupleRepeats.get(id)||new Set;ps.add(p);tupleRepeats.set(id,ps)}
// One-head keyed polynomial y=(s+x)^2+b; fix it before reading p or target.
for(let [i,j] of e){let x=rs[i].X[0],v=rs[j].q-(rs[j].s+x)**2;if(mod(v,p)===0&&v!==0){if(v%p)throw Error('missing early divisor');headHits++}}
}}
let maxNames=Math.max(0,...[...tupleRepeats.values()].map(s=>s.size));
if(!edges||!cert||!fitEdge||!headHits)throw Error('empty live check');
console.log(JSON.stringify({trueRows:[...boxes.values()].reduce((x,v)=>x+v.length,0),genuineAssignedEdges:edges,activeNativeBoxPrimes:cells,lateLineNativeHits:fitEdge,nonzeroIntegerDeterminantCertificates:cert,exactCollinearTriples:exact,maxPrimeNamesPerActualTriple:maxNames,beforePrimeOneHeadValueCertificates:headHits}));
