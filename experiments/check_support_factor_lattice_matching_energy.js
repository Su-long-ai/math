// Node.js BigInt regression: genuine physical matching, native-factor polynomial shears.
const assert=require("node:assert/strict");
const mod=(a,p)=>(a%p+p)%p;
function det(A) {
 A=A.map(row=>row.slice()); let vp=1n,sign=1n;
 for(let k=0;k<A.length-1;k++) {
  let r=A.findIndex((row,i)=>i>=k && row[k]!==0n);if(r<0)return 0n;
  if(r!==k){[A[r],A[k]]=[A[k],A[r]];sign=-sign;}
  let t=A[k][k];
  for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){
    let z=A[i][j]*t-A[i][k]*A[k][j];assert.equal(z%vp,0n);A[i][j]=z/vp;
  }
  for(let i=k+1;i<A.length;i++)A[i][k]=0n;
  vp=t;
 }
 return sign*A[A.length-1][A.length-1];
}
let total=0,nonzero=0,coordinates=0,taylor=0,finiteLifts=0,powerChecks=0;
for(const D of [11n,23n,29n,11n*23n]) {
 const d=new Map();
 for(let y=1n;y<=D;y++) d.set(mod(y**3n,D),y);
 assert.equal(BigInt(d.size),D);
 for(const s of [0n,1n,7n,11n,23n]) {
  const stock=[], seen=new Set();
  for(let x=1n;x<=D;x++){
   const y=d.get(mod(s-x**3n,D))+D*(x%3n);
   assert(!seen.has(y.toString()));seen.add(y.toString());
   const h=x+y,Q=x*x-x*y+y*y,S=x**3n+y**3n;
   assert.equal(h*Q,S);assert.equal(mod(S-s,D),0n);
   assert.equal(4n*Q-h*h,3n*(x-y)**2n);
   let hcheck=0;
   for(const z of new Set([x,y])) {if(z>0n&&z<h&&z*z-z*(h-z)+(h-z)**2n===Q)hcheck++;}
   assert.equal(hcheck,x===y?1:2);finiteLifts++;
   stock.push([h,Q,S]);
  }
  for(let r=0;r<=3;r++) {
   const nc=r+4, rows=[];
   for(const [h,Q,S] of stock) {
    const u=h-1n, c=3n*u**BigInt(r)+2n, v=Q-c;
    assert.equal((u+1n)*(v+c),S);coordinates++;
    rows.push([...Array.from({length:r+2},(_,j)=>u**BigInt(j)),v,u*v]);
   }
   for(let b=0;b+nc<=rows.length;b++){
    let z=det(rows.slice(b,b+nc));assert.equal(z%D,0n);if(z)nonzero++;total++;
   }
  }
  for(let i=0;i<stock.length;i+=3)for(let j=0;j<stock.length;j+=7){
    let [h0,_,S0]=stock[i],[h,q,S]=stock[j];if(h<h0||h>=2n*h0)continue;
    const u=h-h0, w=S-S0;
    const r=q*h0*h0-S0*h0+S0*u;
    assert.equal(r*h,S0*u*u+h0*h0*w);
    taylor++;
  }
 }
}
// Completeness of the genuine product relation modulo powers, which does not rely on a prime field.
for(const D of [25n,121n,125n])for(const s of [0n,1n,9n]){
 const rows=[];
 for(let h=1n;h<=30n;h++)for(let Q=1n;Q<=30n;Q++)if(mod(h*Q-s,D)===0n)rows.push([1n,h,Q,h*Q]);
 for(let b=0;b+4<=rows.length;b++){
  assert.equal(det(rows.slice(b,b+4))%D,0n);powerChecks++;
 }
}
assert(nonzero>100&&finiteLifts>100&&taylor>100);
console.log({total,nonzero,coordinates,taylor,finiteLifts,powerChecks});
