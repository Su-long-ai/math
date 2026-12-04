'use strict';
const assert=(b,m)=>{if(!b)throw Error(m);};
const F=(x,k)=>x*x*x+k*x,Q=(x,y,k)=>x*x+x*y+y*y+k;
function bits([a,b],[x,y],k){
 return [F(x,k)-F(a,k),(a-b)*Q(x,y,k)-(x-y)*Q(a,b,k),(x-a)*Q(y,b,k)-(y-b)*Q(x,a,k)];
}
const mod=(x,p)=>(x%p+p)%p;
const inv=(x,p)=>{let e=p-2n,a=mod(x,p),r=1n;assert(a!==0n,'unit');while(e){if(e&1n)r=r*a%p;a=a*a%p;e>>=1n;}return r;};
const pp=(R,S,p,k)=>{const [u,n,d]=bits(R,S,k);assert(mod(u*n*d,p)!==0n,'full word chart');return mod(u*n*inv(d,p),p);};
const V=(E,F,p,k)=>mod(pp(E.slice(0,2),F.slice(0,2),p,k)*pp(E.slice(2),F.slice(2),p,k)*
 inv(pp(E.slice(0,2),E.slice(2),p,k)*pp(F.slice(0,2),F.slice(2),p,k),p),p);
let branches=0,oddChecks=0,crossCandidates=0;
for(const p of [13n,17n,19n,23n])for(let k=0n;k<p;k++)for(let a=0n;a<p;a++)for(let b=0n;b<p;b++){
 if(a===b||mod(3n*a*a+k,p)===0n||mod(3n*b*b+k,p)===0n)continue;
 assert(mod(6n*(a-b),p)!==0n,'degree two secant branch sums differ');
 branches++;
}
for(let m=-7n;m<=7n;m++)for(let h=1n;h<=8n;h++)for(let k=-4n;k<=5n;k++){
 const u=m-h,v=m+h, A=[u,u*u+2n],B=[v,v*v+2n];
 const X=bits(A,B,k),Y=bits(B,A,k);
 assert(X.every((x,i)=>x===-Y[i]),'all three true diagonal factors antisymmetric');
 oddChecks++;
}
const p=29n,k=0n, rows=[[4,7,43,45],[6,61,112,118],[9,15,28,33],[12,24,37,42]].map(x=>x.map(BigInt));
const t=11339n;assert(t%p===0n&&rows.every(([x,y,u,v])=>F(x,k)-F(y,k)-F(u,k)+F(v,k)===t),'true exact four rows');
const [E0,E1,F0,F1]=[rows[2],rows[3],rows[0],rows[1]];
const vals=[V(E0,F0,p,k),V(E1,F1,p,k),V(E0,F1,p,k),V(E1,F0,p,k)];
const word=mod(vals[0]*vals[1]*inv(vals[2]*vals[3],p),p);
assert(word!==1n,'real live multiplicative holonomy nonidentity');
const p2=17n,k2=0n,ell=[];
for(let x=1n;x<p2;x++)for(let y=1n;y<p2;y++)for(let u=1n;u<p2;u++)for(let v=1n;v<p2;v++)
 if(mod(F(x,k2)-F(y,k2)-F(u,k2)+F(v,k2),p2)===0n&&new Set([x,y,u,v].flatMap(z=>[z,p2-z])).size===8&&
 bits([x,y],[u,v],k2).every(w=>mod(w,p2)!==0n))ell.push([x,y,u,v]);
for(const E of ell.slice(0,40))for(const F of ell){
 const upper=bits(E.slice(0,2),F.slice(0,2),k2),lower=bits(E.slice(2),F.slice(2),k2);
 if(mod(upper[2],p2)===0n&&[upper[0],upper[1],lower[0],lower[1]].every(w=>mod(w,p2)!==0n))crossCandidates++;
}
assert(crossCandidates>0,'finite same-level primitive denominator pole examples');
console.log(JSON.stringify({branches,oddChecks,crossCandidates,realLevel:Number(t),prime:Number(p),values:vals.map(Number),holonomy:Number(word)}));