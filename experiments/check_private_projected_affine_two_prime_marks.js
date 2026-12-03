'use strict';
function run(){
 const P=x=>2*x**3+x*x-3*x, mod=(a,p)=>(a%p+p)%p;
 const x=[2,11,7,32],y=[5,10,18,30],B0=x=>P(x[0])+P(x[1]),B1=x=>P(x[2])+P(x[3]);
 const v=[B0(x),B1(x),B0(y),B1(y)],t=v[0]-v[1],H=v[0]-v[2],d=(x[0]+x[1]-x[2]-x[3])-(y[0]+y[1]-y[2]-y[3]);
 const p=47,q=53,s=23,u=10,adj=[v[0],v[1]+s,v[2]+u,v[3]+s+u];
 if(v[0]-v[1]!==v[2]-v[3]||adj[0]-adj[1]!==adj[2]-adj[3]||adj[0]-adj[2]!==adj[1]-adj[3])throw Error('true curl');
 if(!mod(t,p)||!mod(H,q)||mod(t-s,p)||mod(H-u,q)||!mod(t-s,q)||!mod(H-u,p))throw Error('shifted cross marks');
 const atoms=[...x,...y];for(let r of [p,q])for(let f of [v=>v,P])if(new Set(atoms.map(v=>mod(f(v),r))).size!==8)throw Error('root/score mask');
 const cs=adj.map(z=>[mod(z,p),mod(z,q)]);if(cs[0][0]!==cs[1][0]||cs[2][0]!==cs[3][0]||cs[0][1]!==cs[2][1]||cs[1][1]!==cs[3][1])throw Error('typed CRT rectangle');
 let cases=0,marginal=[];for(let r of [11,13,17,23,29,37,43]){
   let B=400;let lo=1;
   for(let T=-350;T<=350;T++){let cnt=0;for(let b=1;b<=B;b++)if(T!==b&&(T-b)%r===0)cnt++;
    if(cnt<Math.floor(B/r)-1||cnt>Math.ceil(B/r))throw Error('offset count');lo=Math.min(lo,cnt*r/B);cases++;
   }marginal.push([r,lo]);}
 return {x,y,scores:v,adjusted_scores:adj,t,H,ordinary_imbalance:d,p,q,s,u,typed_crt_cells:cs,checked_offset_targets:cases,worst_relative_lower:marginal};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));