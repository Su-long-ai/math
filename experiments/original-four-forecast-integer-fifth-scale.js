'use strict';
// Checks the actual integer chart. Finite counts are not proofs of exponents.
for (const n of [10,16,24]) {
 const F=x=>x*x*x,M=new Map();
 function row(x,y,u,v){let j=x-y,k=u-v;return [j,k,F(x)-F(y),j*k]}
 for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)for(let u=1;u<=n;u++)for(let v=1;v<=n;v++){
 let t=F(x)-F(y)-F(u)+F(v);let z=M.get(t);if(!z)M.set(t,z={m:0,rr:[]});z.m++;
 if(!t||new Set([x,y,u,v]).size<4)continue;
 let r=[row(x,y,u,v),row(x,u,y,v),row(v,u,y,x),row(v,y,u,x)];
 if(r.some(([j,k,g])=>!j||!k||Math.abs(j)===Math.abs(k)||2*g===t)||r[0][3]===r[1][3])continue;
 z.rr.push([[x,y,u,v],r]);
 }
 let T=0,B=0,first=0,prods=0;
 for(let [t,z] of M){T+=z.m*z.m;for(let [a,rr] of z.rr)for(let [b,ff] of z.rr){
 let [j,k,g,p]=ff[0];if(a.some(x=>b.includes(x)))continue;first++;
 if(rr.some(x=>x[3]===p))prods++;
 if(rr.some(x=>x[0]===j||x[1]===k||x[2]===g||x[3]===p))continue;
 B++;
 }}
 if(B>first||first>T||B===0&&n>=16)throw Error("chart inconsistency");
 console.log(JSON.stringify({n,T,privateUnary:first,privateProductAliases:prods,fullyLive:B}));
}
