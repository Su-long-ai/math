'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]],Vh=(e,g)=>V(cube(e,g),0,1,2),mix=(e,g)=>mul(div(Vh(e,g),Vh(rev(e),rev(g))),div(Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g))))),q=503n;
const raw=[[1,50,33,43],[2,26,3,20],[4,30,19,22],[5,74,54,62],[7,228,91,223],[8,261,202,212],[9,67,31,64],[12,191,101,181],[13,44,24,40],[14,92,35,90],[15,213,87,208],[16,725,454,660],[18,134,59,130],[21,890,168,888],[23,72,53,61],[25,57,37,52],[27,729,342,703],[29,190,76,186],[32,250,171,220],[39,739,214,733],[41,347,272,279],[42,401,307,329],[45,107,75,96],[46,218,139,198],[56,77,48,80],[65,296,11,297],[68,869,192,866],[71,417,227,394],[79,93,58,103],[81,120,73,123],[99,170,69,177],[131,645,244,635],[141,368,235,341],[144,149,38,184],[148,821,403,789],[155,690,389,649],[165,443,310,395],[189,344,166,350],[221,666,452,598],[263,302,233,321],[288,885,136,894],[323,415,126,469],[334,456,292,475]];const t=9557n;

const ok=(s,m)=>{if(!s)throw Error(m)};
const mod=x=>(x%q+q)%q,qp=x=>Number(mod(x)),Nq=Number(q), m=a=>((a%Nq)+Nq)%Nq;
const primeMask=raw.flat().map(z=>Math.min(qp(BigInt(z)),qp(-BigInt(z))));
ok(!primeMask.includes(0)&&new Set(primeMask).size===primeMask.length,'all raw slots natively isolated also up to sign');
const rows=raw.map(([a,b,c,d])=>[a,c,d,b].map(BigInt));
ok(t%q===0n&&t>0&&rows.every(([x,y,u,v])=>f(x)-f(y)-f(u)+f(v)===t),'one exact common p|t level, every actual row');
const scores=rows.map(a=>a.map(f));
const scoreMask=scores.flat().map(z=>Math.min(qp(z),qp(-z)));
ok(!scoreMask.includes(0)&&new Set(scoreMask).size===scoreMask.length,'all literal cubic scores isolated up to sign too');
function liveframe(e,g){const [x,y,z,w]=e,[a,b,c,d]=g;const face=(x,y,u,v)=>[x-y,u-v,(x-y)-(u-v),f(x)-f(y),f(u)-f(v),f(u)-f(x),(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)].every(s=>s%q!==0n);return (f(x)-f(y)-f(a)+f(b))%q!==0n && face(x,y,z,w)&&face(a,b,c,d)&&face(x,y,a,b)&&face(z,w,c,d);}
const unit=r=>mod(r[0])&&mod(r[1]);
const adj=rows.map((e,i)=>rows.map((g,j)=>{
 if(i===j||![[e,g],[rev(e),rev(g)],[tr(e),tr(g)],[rev(tr(e)),rev(tr(g))]].every(([a,b])=>liveframe(a,b)))return null;
 let ws=[Vh(e,g),Vh(rev(e),rev(g)),Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g)))];
 return ws.every(unit)?mix(e,g):null;
}));
function mpow(a,e){let y=1;for(;e;e>>=1,a=m(a*a))if(e&1)y=m(y*a);return y;}
const evalAt=e=>{let [A,B]=[scores[e][0],scores[e][3]].map(qp);return Array.from({length:25},(_,i)=>m(mpow(A,i%5)*mpow(B,Math.floor(i/5))));};
const crossed=(a,b,c,d)=>div(mul(adj[a][b],adj[c][d]),mul(adj[a][d],adj[c][b]));
let best;
for(let F0=0;F0<rows.length;F0++){
 const pool=rows.map((_,i)=>i).filter(i=>adj[i][F0]);
 for(let trial=0;trial<850;trial++){
   const target=rows.map((_,i)=>i).filter(i=>i!==F0&&adj[i][F0]).sort((a,b)=>m(mpow(trial+27,7)*m(mpow(132+a,3)+a*a*trial)+211*a)-m(mpow(trial+27,7)*m(mpow(132+b,3)+b*b*trial)+211*b)).slice(0,4);
   const basis=[],anchors=[];
   for(const e of pool){
     if(!target.every(z=>adj[e][z]))continue;
     const row=evalAt(e);
     for(const [i,b] of basis){const k=row[i];if(k)for(let j=i;j<row.length;j++)row[j]=m(row[j]-k*b[j]);}
     const i=row.findIndex(x=>x!==0);if(i<0)continue;
     const inv=mpow(row[i],Nq-2);
     for(let j=i;j<row.length;j++)row[j]=m(row[j]*inv);
     basis.push([i,row]);basis.sort((a,b)=>a[0]-b[0]);anchors.push(e);
     if(basis.length===25)break;
   }
   if(basis.length!==25)continue;
   const E0=pool.find(z=>!anchors.includes(z)&&target.every(w=>adj[z][w]));
   if(E0===undefined)continue;
   const U=rows.map((_,i)=>i).filter(i=>i!==F0&&adj[E0][i]&&anchors.every(a=>adj[a][i]));
   if(!best||U.length>best.U.length)best={F0,E0,U,anchors};
   if(best.U.length>=11)break;
 }
 if(best&&best.U.length>=11)break;
}
ok(best,'25 independent true anchors and live targets');
const {F0,E0,U,anchors}=best;
const ro=(e,F)=>{return rat(scores[F][0]-scores[e][0],scores[F][3]-scores[e][3])};
const code=U.map(F=>anchors.map(E=>{
 const z=crossed(E,F,E0,F0),r=div(mul(ro(E,F),ro(E0,F0)),mul(ro(E,F0),ro(E0,F)));
 const id=mul(r,r);
 ok(z[0]===id[0]&&z[1]===id[1],'exact complete true four-recut gauge cancellation');
 ok(unit(z),'actual old conductor always units');
 return m(qp(z[0])*mpow(qp(z[1]),Nq-2));
}));
const product=new Map;
let collisions=0;
for(let a=0;a<U.length;a++)for(let b=0;b<U.length;b++){
 const key=code[a].map((z,i)=>m(z*code[b][i])).join(',');
 const X=[scores[U[a]][0],scores[U[b]][0]].map(qp).sort((x,y)=>x-y);
 const Y=[scores[U[a]][3],scores[U[b]][3]].map(qp).sort((x,y)=>x-y);
 const pred=X.join(',')+'|'+Y.join(',');
 const before=product.get(key);
 ok(!before||before.pred===pred,'all true pair product collisions preserve both native root-score multisets');
 if(before){collisions+=2*before.num+1;before.num++;}else{collisions++;product.set(key,{num:1,pred});}
}
ok(product.size===U.length*(U.length+1)/2&&collisions===2*U.length**2-U.length,'full actual finite old-p product energy equals only permutation baseline');
if(require.main===module)process.stdout.write(JSON.stringify({p:Nq,t:Number(t),allRealRows:rows.length,evaluationRank:anchors.length,actualLiveTargets:U.length,orderedPairs:U.length**2,distinctPairProducts:product.size,energy:collisions,references:[E0,F0,anchors],targets:U})+'\n');
