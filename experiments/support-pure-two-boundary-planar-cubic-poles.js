// Exact Laurent identities for the planar cubic ruling pole gate.
// Laurent monomial coefficient = integer * t^exponent * X^x Y^y W^w.
const mon=(c,t,x,y,w)=>new Map([[t+","+x+","+y+","+w,BigInt(c)]]);
const add=(a,b,sign=1n)=>{const o=new Map(a);for(const [k,v] of b){const n=(o.get(k)||0n)+sign*v;if(n)o.set(k,n);else o.delete(k);}return o};
const mul=(a,b)=>{let o=new Map();for(const [k,v] of a)for(const [l,w] of b){const m=k.split(",").map((z,i)=>Number(z)+Number(l.split(",")[i])).join(",");const n=(o.get(m)||0n)+v*w;if(n)o.set(m,n);else o.delete(m);}return o};
const cube=a=>mul(mul(a,a),a);
const det=(a,b,c,d)=>add(mul(a,d),mul(b,c),-1n);
const val=a=>a.size?Math.min(...[...a.keys()].map(z=>Number(z.split(",")[0]))):Infinity;
const lead=a=>new Map([...a.entries()].filter(([k])=>Number(k.split(",")[0])===val(a)));
const assert=(a,m)=>{if(!a)throw Error(m)};
let cancellation=0, poleInequality=0, rankTwo=0;
for(let r=1;r<=14;r++)for(let s=-r;s<=35;s++){
 const u=mon(1,-r,1,0,0), v=add(u,mon(1,s,0,1,0)), score=add(cube(u),cube(v),-1n);
 assert(val(score)===s-2*r,"cube difference exact net pole after cancel");
 if(s===2*r)assert([...lead(score)].map(([k,v])=>[k,v.toString()]).toString()==="0,2,1,0,-3","regular limit linear times square");
 const d=det(mon(1,-r,0,0,0),new Map(),mon(1,-r,0,0,0),mon(1,s,0,0,0));
 assert(val(d)===s-r,"Pluecker determinant valuation");
 cancellation++;
 const x=add(mon(1,-r,0,0,1),mon(1,s,1,0,0)), y=add(mon(1,-r,0,0,1),mon(2,s,1,0,0));
 const line=add(add(mul(mon(2,r,0,0,0),x),mul(mon(-1,r,0,0,0),y)),mon(1,0,0,0,1),-1n);
 assert(!line.size,"rank-two projected line normalized directional vanishing r");
 rankTwo++;
}
for(let r=0;r<=15;r++)for(let r2=0;r2<=15;r2++)for(let s=-r;s<=r2;s++)for(let s2=-r2;s2<=r;s2++){
 const p=Math.max(0,2*r-s),p2=Math.max(0,2*r2-s2);assert(p+p2>=r+r2,"two true directed-score envelopes pay matrix poles");poleInequality++;
}
console.log(JSON.stringify({cancellation,rankTwo,poleInequality}));