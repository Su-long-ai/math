// node experiments/support_oriented_midpoint_paths.js
"use strict";
function check(){
const P=x=>x**3,t=187759,p=101,mod=x=>((x%p)+p)%p;
const A=Array.from({length:129},(_,i)=>i+1);
const edges=[[96,32,94,55],[122,32,129,82],[122,57,113,1],[96,57,80,6]];
const assert=(yes,what)=>{if(!yes)throw Error(what)};
const eps=i=>i%2===0?1:-1;
const path=edges.map(([x,y,c,d],i)=>eps(i)===1?[x,y,c,d]:[y,x,d,c]);
const F=([x,y,c,d])=>P(x)-P(y)-P(c)+P(d);
const S=([x,y,c,d])=>P(x)+P(y)-P(c)-P(d);
const rho=([x,y,c,d])=>mod(P(x)-P(c));
const sgnclass=a=>Math.min(mod(a),mod(-a));
const Ds=path.map((e,i)=>{const f=path[(i+1)%4];assert(e[1]===f[0],"adjacent graph roots");assert(F(e)===eps(i)*t,"traversal sign");assert(S(e)===S(edges[i]),"midpoint independent of orientation");assert(rho(e)===rho(edges[i]),"row invariance");let delta=(S(f)-S(e))/2;assert(delta===P(e[3])-P(f[2]),"zero-offset companion difference");assert(delta+t!==P(e[3])-P(f[2]),"incorrect +t offset must fail");return delta;});
assert(new Set(edges.flat().map(mod)).size===12,"distinct p root classes");
assert(new Set(edges.flat().map(x=>mod(P(x)))).size===12,"distinct p score classes");
const grows=edges.map(([x,y])=>sgnclass(P(x)-P(y)));
const rows=path.map(e=>sgnclass(rho(e)));
assert(new Set(grows.concat(rows)).size===8,"disjoint sign-class row banks");
const diffs=new Map();for(const x of A)for(const y of A)if(x!==y){let s=P(x)-P(y);if(!diffs.has(s))diffs.set(s,[]);diffs.get(s).push([x,y]);}
const D=h=>diffs.get(h)||[];
const decode=(a,b,sgn)=>{const out=[];for(const [d1,c2]of D(a))for(const [d2,c3]of D(b))
for(const [x2,x3]of D(-sgn*t+P(c2)-P(d2)))
for(const [x1,c1]of D(sgn*t+P(x2)-P(d1)))
for(const [x4,d3]of D(P(x3)-P(c3)-sgn*t)){
const r=[[x1,x2,c1,d1],[x2,x3,c2,d2],[x3,x4,c3,d3]];
if(new Set(r.flat()).size!==10)continue;
assert(r.every((e,i)=>F(e)===sgn*eps(i)*t),"recovered exact signed levels");
assert((S(r[1])-S(r[0]))/2===a && (S(r[2])-S(r[1]))/2===b,"decode increments");
out.push(JSON.stringify(r));}return out;};
const fibres=path.map((_,i)=>{let out=decode(Ds[i],Ds[(i+1)%4],eps(i));
assert(out.includes(JSON.stringify([path[i],path[(i+1)%4],path[(i+2)%4]])),"true path in decoder");return out.length;});
return {t,p,midpoints:path.map(S),traversal_levels:path.map(F),half_increments:Ds,unoriented_native_rows:grows,unoriented_cross_rows:rows,decoded_three_edge_fibres:fibres};
}if(typeof module!=="undefined"&&require.main===module)console.log(check());