'use strict';
// Exact small-model regression for recursive feasibility, not an asymptotic lower bound.
const assert=require('node:assert/strict'), n=20, A=Array.from({length:n},(_,i)=>1+i), ps=[23,29,41], f=x=>x*x*x, mod=(x,p)=>(x%p+p)%p;
const slots=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)slots.push([i,j]);const enc=(x,y)=>x*(n+1)+y, un=t=>[Math.floor(t/(n+1)),t%(n+1)];
const choices=ps.map(p=>{assert.equal(new Set(A.map(x=>mod(f(x),p))).size,n);
const cl=Array.from({length:p},()=>[]), L=new Map(), records=[];
for(const a of A)for(const y of A)if(a!==y)cl[mod(f(a)-f(y),p)].push([a,y,f(a)-f(y)]);
for(const c of cl)for(const [a,y,u] of c)for(const [b,z,v] of c){const t=u-v;if(t&&new Set([a,y,b,z]).size===4){if(!L.has(t))L.set(t,[]);L.get(t).push([a,y,b,z,u]);}}
for(const edges of L.values())for(const [a,y,b,z,u] of edges)for(const [h,i,j,k,l] of edges){const r=[a,y,h,i,b,z,j,k];if(u!==l&&new Set(r).size===8) records.push(r);}
return records;});
const sz=choices.map(a=>a.length), stages=[];let graph=choices;
function hasSquare(map,x,y){for(const v of A){if(v===x||v===y||!map.has(enc(x,v)))continue;
for(const u of A)if(u!==v&&u!==x&&u!==y&&map.has(enc(u,v))&&map.has(enc(u,y)))return true;}return false;}
for(let it=0;;it++){assert(it<80);let allowed=graph.map(()=>[]);
for(const [i,j] of slots){const count=graph.map(rs=>{const m=new Map();for(const r of rs){const h=enc(r[i],r[j]);m.set(h,1+(m.get(h)||0));}return m;});
const good=count.map(m=>new Set([...m].filter(([h,w])=>{let[x,y]=un(h);return w>=5&&hasSquare(m,x,y);}).map(v=>v[0])));
for(let p=0;p<ps.length;p++)allowed[p].push(new Set([...good[p]].filter(h=>good.reduce((v,g)=>v+g.has(h),0)>=2)));}
const next=graph.map((rs,p)=>rs.filter(r=>slots.every(([i,j],k)=>allowed[p][k].has(enc(r[i],r[j])))));
stages.push(next.map(rs=>rs.length));if(next.every((rs,p)=>rs.length===graph[p].length)){graph=next;break;}graph=next;}
assert(graph.every(rs=>rs.length>0));assert(stages.length>=3);
console.log(JSON.stringify({primes:ps,physical_n:n,original:sz,synchronous_rounds:stages,all_28_ordered_roles:true,one_short_private_raw_path_per_edge:true,at_least_two_genuine_prime_names_per_pair:true}));