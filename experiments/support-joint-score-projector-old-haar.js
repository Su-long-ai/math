'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)};
const aabs=x=>x>=0n?x:-x;
function gg(a,b){a=aabs(a);b=aabs(b);while(b)[a,b]=[b,a%b];return a}
const rat=(a,b)=>{if(!b)throw Error('denom');const g=(b<0n?-1n:1n)*gg(a,b);return [a/g,b/g]};
const mod=(x,p)=>(x%p+p)%p;
const pow=(x,k,p)=>{let z=1n;for(x=mod(x,p);k;k>>=1n,x=x*x%p)if(k&1n)z=z*x%p;return z;};
const inv=(x,p)=>{ok(mod(x,p)!==0n,'unit');return pow(x,p-2n,p);};
const f=x=>x**3n,p=30029n,t=-43992485n;
const X=[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]].map(a=>a.map(BigInt));
const pp=X.map(([a,b,u,v])=>{
 const d=a+v-b-u,Q=a*a+v*v-b*b-u*u,A=f(a),B=f(v);
 ok(d&&A+B-f(b)-f(u)===t&&mod(t,p)===0n,'actual fixed p,t');
 return {d,Q,A,B};
});
ok(new Set(X.flat()).size===16,'genuinely disjoint old rows');
const es=[];
for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){
 const E=pp[i],F=pp[j],da=E.A-F.A,db=E.B-F.B,dr=E.Q*F.d-F.Q*E.d,D=E.d*F.d;
 const cls=rat(dr,D*da).join('/')+','+rat(db,da).join('/');
 const V=mod(da*da*inv(db*db,p),p);
 const grid=[];
 for(let mu=11n;mu<=15n;mu++)for(let la=5n;la<=9n;la++){
  const N=dr+D*(la*da+mu*db);ok(N!==0n,'complete exact nonzero projector');grid.push(aabs(N));
 }
 es.push({i,j,cls,V,grid});
}
const pairs=[];
for(const E of es)for(const F of es)pairs.push({cls:[E.cls,F.cls].sort().join(';'),old:mod(E.V*F.V,p),values:E.grid.map((x,j)=>x*F.grid[j])});
let survivals=0;
for(const A of pairs)for(const B of pairs){
 if(!A.values.every((v,j)=>v===B.values[j]))continue;
 survivals++;ok(A.cls===B.cls,'joint exact two-score slopes on every surviving true word');
 ok(A.old===B.old,'argument cancellation for every true old character');
}
const G=[[0,1],[2,1]],H=[[0,3],[2,-1]];
const at=(a,m)=>a.map(([x,y])=>x+m*y).sort().join(',');
ok(at(G,0)===at(H,0)&&at(G,1)===at(H,1)&&JSON.stringify(G)!==JSON.stringify(H),'separate two-offset interpolation is not joint');
console.log(JSON.stringify({actualRows:pp.length,orientedPairs:es.length,linearFourthMomentWords:pairs.length**2,completeProjectorSurvivals:survivals,oldPrime:String(p),exactLevel:String(t),genericTwoOffsetUnpairedWarning:true}));
