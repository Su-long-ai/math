'use strict';
// Pure integer finite regressions, not an asymptotic or exhaustive grid inverse.
function check(){
 const mod=(v,p)=>(v%p+p)%p, assert=(b,s)=>{if(!b)throw Error(s)};
 let fields=[], tests=0;
 for(const p of [7,13,19,31,43,61,97,127,163]){
  const squares=new Set(Array.from({length:p},(_,x)=>x*x%p));
  let ns=2;while(squares.has(ns))ns++;
  let least=p;
  for(let a=0;a<p;a++){
   const V=new Set(Array.from({length:p},(_,x)=>(x*x*x+a*x)%p));
   least=Math.min(least,p-V.size);
   for(const lead of [1,ns])for(let e=0;e<p;e++){
    let missing=0;for(let k=0;k<p;k++)if(!V.has((lead*k*k+e)%p))missing++;
    least=Math.min(least,missing);tests++;
   }
  }
  fields.push([p,least]); if(p>=31)assert(least>0,'unexpected surjectivity');
 }
 const D=(f,h)=>x=>f(x+h)-f(x), th=(f,a,b,c)=>D(D(D(f,a),b),c);
 const f=k=>2*k*k-5*k+7;
 let diffs=0,repairs=0;
 for(let x=-8;x<=8;x++)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){
   assert(th(f,a,b,c)(x)===0,'quadratic test');diffs++;
 }
 const G=k=>f(k)+(k===0?1307:0);
 for(let x=-6;x<=6;x++){
  let cnt=new Map();for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++)for(let c=-9;c<=9;c++){
    let v=G(x)+th(G,a,b,c)(x);cnt.set(v,(cnt.get(v)||0)+1);
  }
  let sorted=[...cnt].sort((x,y)=>y[1]-x[1]);assert(sorted[0][0]===f(x),'wrong repair');repairs++;
 }
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>Math.abs(a*b)/gcd(a,b);
 let directionTests=0;
 for(const L of [[[1,0],[0,1],[1,1],[1,-1]],[[1,2],[3,-1],[-2,3],[1,1]]])
 for(let i=0;i<4;i++){
  let W=L.filter((_,j)=>j!==i).map(([a,b])=>[b,-a]);
  let d=W.map(([x,y])=>L[i][0]*x+L[i][1]*y), step=d.reduce(lcm,1);
  let shifts=W.map(([x,y],j)=>[x*step/d[j],y*step/d[j]]);
  shifts.forEach(([x,y],k)=>{assert(x*L[i][0]+y*L[i][1]===step,'wrong step');
   let [a,b]=L.filter((_,j)=>j!==i)[k];assert(a*x+b*y===0,'wrong kernel');});
  directionTests++;
 }
 return {fields,tests,diffs,repairs,directionTests};
}
if(typeof module!=='undefined' && require.main===module)console.log(JSON.stringify(check()));