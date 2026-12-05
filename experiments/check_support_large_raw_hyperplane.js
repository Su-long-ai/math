// Finite identity and lattice checks for support-large-primitive-raw-hyperplanes.md.
"use strict";
function assert(x,m){if(!x)throw Error(m);}
const A=[1,2,3,4,5,6,7,8,9,10,11,12,13,15,16,18,19,20,24,30,33,45,50,60];
const signs=[1,-1,-1,1];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0);
let probes=0,fixtures=0,exactRows=0,lines=0,normalCaps=0;
for(const P of [2,7,39,63])for(const g of [1,3,121])for(const kap of [0,7]){
  fixtures++;
  const f=x=>x*x*x+kap*x;
  const base=[3,7,13,20], normal=[1,g,g*P,g*P*P], H=normal[3];
  const t=dot(signs,base.map(f)), offset=dot(normal,base);
  const first=[-P,1,0], second=[0,-P,1], b=[1,P,P*P];
  assert(dot(first,b)===0&&dot(second,b)===0,"kernel directions");
  assert(Math.abs(dot(first,second))<=dot(first,first)/2&&dot(second,second)>=dot(first,first),"size reduced");
  assert(dot(b,b)===dot(first,first)*dot(second,second)-dot(first,second)**2,"covolume");
  assert(normal.reduce(gcd)===1,"primitive");
  const groups=new Map();let rows=0;
  for(const x of A)for(const y of A)for(const u of A)for(const v of A){
    const tuple=[x,y,u,v];
    if(new Set(tuple).size<4 || dot(tuple,normal)!==offset || dot(signs,tuple.map(f))!==t) continue;
    rows++;exactRows++;
    assert((x-offset)%g===0,"fixed root residue");
    const key=[x,v].join(",");
    const count=(groups.get(key)||0)+1;groups.set(key,count);
    assert(count<=3,"primitive shortest-direction line has at most three live roots");
  }
  lines+=groups.size;
  assert(rows>=1,"fixture contains its original four distinct roots");
  if(H>=60**3/A.length || (g===1&&H>=60*60)){normalCaps++;assert(rows<=3*A.length,"large primitive normal branch");}
}
for(let i=0;i<4;i++)for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++){
  const v=[a,b,c],ss=signs.filter((_,j)=>j!==i);
  if(!v.some(Boolean)||dot(ss,v.map(z=>z**3))) continue;
  const spare=v.map((z,j)=>z===0?-1:j).filter(j=>j!==-1);
  assert(spare.length===2,"nonzero integral isotropic tangent has exactly one stationary slot");
  for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(let z=-4;z<=4;z++){
    const X=[x,y,z];
    if(dot(ss,X.map((r,j)=>r*v[j]**2))) continue;
    const [j,k]=spare;
    assert(Math.abs(X[j])===Math.abs(X[k]),"vanishing quadratic forces an exact signed alias");
    probes++;
  }
}
console.log({fixtures,exactRows,lines,normalCaps,probes,status:"PASS"});
