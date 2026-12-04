// Run: node experiments/check_c4_principal_thin_completion_alias.mjs
import assert from "node:assert/strict";

const f=x=>x**3-x,p=67,T=16080;
const a=[25,29,41,8],v=[0,8760,69360,984];
const L={"01":[[25,29]],"02":[[43,53]],"03":[[2,10],[7,11]],
         "12":[[55,61]],"13":[[37,35]],"23":[[41,8]]};
const A=[...new Set(Object.values(L).flat(2))],M=x=>((x%p)+p)%p,
      signed=x=>Math.min(M(x),p-M(x));
assert.equal(A.length,14);
assert.equal(T,240*p);
assert.equal(new Set(A.map(f)).size,14);
assert.equal(new Set(A.map(signed)).size,14);
assert.equal(new Set(A.map(x=>signed(f(x)))).size,14);
assert(A.every(x=>M(x)&&M(f(x))&&M(3*x*x-1)));
for(const [ij,rows] of Object.entries(L)){
 const i=+ij[0],j=+ij[1],s=v[j]-v[i],r=[];
 for(const x of A)for(const y of A)if(f(y)-f(x)===s)r.push([x,y]);
 assert.deepEqual(r,rows);
 if(i<2&&j>=2)assert.equal(s-(f(a[j])-f(a[i])),T);
 for(const [x,y] of rows)assert.equal(v[i]-f(x),v[j]-f(y));
}
for(const s of [1,-1]){
 const seen=new Map;
 for(const x of A)for(const y of v){
   const b=y-s*f(x);
   seen.set(b,(seen.get(b)||0)+1);
   assert(seen.get(b)<=2);
 }
}
const Q=(x,y)=>M(x*x+x*y+y*y-1);
const phi=([x,y],[z,w])=>{
 const n=M(((x-y)*Q(z,w)-(z-w)*Q(x,y))*M(f(z)-f(x)));
 const d=M((z-x)*Q(w,y)-(w-y)*Q(z,x));
 assert(n&&d);
 return [n,d];
};
const H=(c,e,d,f)=>{ // c,d connector row; e,f physical witness row
 const [n1,d1]=phi(c,e),[n2,d2]=phi(d,f),[n3,d3]=phi(c,d),[n4,d4]=phi(e,f);
 return [M(n1*n2*d3*d4),M(d1*d2*n3*n4)];
};
const e02=L["02"][0], e13=L["13"][0],e12=L["12"][0];
const H1=H([a[0],a[2]],e02,[a[1],a[3]],e13);
const H2=L["03"].map(e03=>H([a[0],a[3]],e03,[a[1],a[2]],e12));
assert.deepEqual(H1,[23,23]);
assert.deepEqual(H2,[[52,52],[14,9]]);
const beta=(a,z)=>f(a)-f(z);
const t1=beta(a[1],e13[0])-beta(a[0],e02[0]),
      t2=L["03"].map(e03=>beta(a[1],e12[0])-beta(a[0],e03[0]));
assert.equal(t1,37608);
assert.deepEqual(t2,[-157554,-157224]);
console.log("Fully hollow 14-root dictionary, both true completions share E02 and E13");
console.log("old p=67: H1=1 twice, H2=1 versus 14/9");