import assert from 'node:assert/strict';
const N=64, pairs=[], MAX=4*N**3, C=6000;
const r2=new Uint32Array(2*N**3+1), R=new Uint32Array(MAX+1), v=x=>x**3;
for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)r2[v(x)+v(y)]++;
const weights=Array.from(r2.entries()).filter(([,w])=>w);
for(const [a,w] of weights)for(const [b,z] of weights)R[a+b]+=w*z;
let maxR=0;for(const x of R)maxR=Math.max(maxR,x);
for(let x=1;x<=N;x++)for(let y=x+1;y<=N;y++)pairs.push({raw:[x,y],s:v(x)+v(y)});
pairs.sort((x,y)=>x.s-y.s);
const disjoint=(a,b)=>a.every(x=>!b.includes(x));
const bins=Array.from({length:C+1},()=>[]);
for(let i=0;i<pairs.length;i++){
 for(let j=i-1;j>=0;j--){
 const u=pairs[i],l=pairs[j],c=u.s-l.s;
 if(c>C)break;if(!c||!disjoint(u.raw,l.raw))continue;
 bins[c].push({u,l,raw:[...u.raw,...l.raw]});
 }
}
const mod=(x,p)=>(x%p+p)%p;
const poly=xs=>xs.reduce((A,xi)=>{
 const B=Array(A.length+1).fill(0n),x=BigInt(xi);
 for(let i=0;i<A.length;i++){B[i]-=x*A[i];B[i+1]+=A[i];}
 return B;},[1n]);
const evalAt=(a,z)=>a.reduceRight((s,x)=>s*z+x,0n);
const cubeDiscr=([d,c,b,a])=>b*b*c*c-4n*a*c**3n-4n*b**3n*d-27n*a*a*d*d+18n*a*b*c*d;
const primeList=Array.from({length:180},(_,i)=>i+2).filter(p=>{
 for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;
});
function proper(X,Y){
 const E=[...X.map(v),...Y.map(x=>-v(x))];
 for(let mask=1;mask<255;mask++){let s=0;for(let j=0;j<8;j++)if(mask>>j&1)s+=E[j];if(!s)return false;}
 return true;
}
function edge(a,b,cap){
 if(!disjoint(a.raw,b.raw))return;
 const s=a.u.s+b.l.s;if(R[s]<cap)return;
 const X=[...a.u.raw,...b.l.raw],Y=[...a.l.raw,...b.u.raw];
 if(!proper(X,Y))return;
 const A=poly(X),B=poly(Y),D=A.slice(0,4).map((x,i)=>x-B[i]),disc=cubeDiscr(D);
 if(!D[3]||!disc)return;
 let pin,neg;
 for(const p0 of primeList){const p=BigInt(p0);if(!mod(D[3],p)||!mod(disc,p))continue;
 let root=0;for(let z=0n;z<p;z++)if(!mod(evalAt(D,z),p))root++;
 if(root===0&&!pin)pin=p0;
 if(root===1&&!neg)neg=p0;
 if(pin&&neg)break;
 }
 if(pin&&neg)return {X,Y,s,D,disc,pin,neg};
}
const rel=[];
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){
 if(a===d&&b===c&&a===-b)continue;
 rel.push([a,b,c,d]);
}
function independent(ds){
 let basis=Array(4).fill(0);
 for(const p0 of primeList){let mask=0,p=BigInt(p0);
 for(let i=0;i<4;i++){
 let n=ds[i],e=0;while(n%p===0n){n/=p;e^=1;}
 if(e)mask|=1<<i;
 }
 for(let j=3;j>=0&&mask;j--)if(mask>>j&1){if(basis[j])mask^=basis[j];else{basis[j]=mask;break;}}
 if(basis.every(Boolean))return true;
 }
 return false;
}
const gaps=bins.map((V,c)=>[V,c]).filter(x=>x[0].length>=4).sort((a,b)=>b[0].length-a[0].length);
let found;
for(const factor of [4,6,8,12]){
 for(const [V,c] of gaps.slice(0,650)){
 const mat=Array.from(V,()=>V.map(()=>null));
 for(let i=0;i<V.length;i++)for(let j=0;j<i;j++){
 const out=edge(V[i],V[j],Math.floor(maxR/factor));
 if(out) mat[i][j]=mat[j][i]=out;
 }
 outer: for(let i=0;i<V.length;i++)for(let j=0;j<i;j++){
   if(!disjoint(V[i].raw,V[j].raw))continue;
   const common=[];for(let k=0;k<V.length;k++)if(mat[i][k]&&mat[j][k])common.push(k);
   for(let a=0;a<common.length;a++)for(let b=0;b<a;b++){
    const k=common[a],l=common[b];if(!disjoint(V[k].raw,V[l].raw))continue;
    const E=[mat[i][k],mat[i][l],mat[j][k],mat[j][l]], S=E.map(x=>x.s);
    if(new Set(S).size!==4||rel.some(w=>w.reduce((y,z,q)=>y+z*S[q],0)===0))continue;
    if(!independent(E.map(a=>a.disc)))continue;
    assert.equal(S[0]+S[3],S[1]+S[2]);
    const W=[V[i],V[j],V[k],V[l]];
    assert.equal(new Set(W.flatMap(x=>x.raw)).size,16);
    for(const x of E){assert.equal(x.X.reduce((s,r)=>s+v(r),0),x.s);assert.equal(x.Y.reduce((s,r)=>s+v(r),0),x.s);}
    found={c,q:V.length,maxR,counts:S.map(s=>R[s]),vertices:W,edges:E};break outer;
   }
 }
 if(found)break;
 }
 if(found)break;
}
assert.ok(found);
console.log(JSON.stringify(found,(_k,x)=>typeof x==='bigint'?x.toString():x));
