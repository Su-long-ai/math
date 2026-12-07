// Exact affine-rank/CRT diagnostic. Numerical congruence model, not a cubic-energy supplier.
// A distinct prime per cell is genuine input here; the physical checked 22-root square is separate.
const H=90,r=12,c=12,f=x=>x*x*x,pr=[];for(let p=29;pr.length<r*c;p++)if(p%3===2&&!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))pr.push(p);
const X=Array.from({length:r},(_,i)=>(17*i+6)%72),Y=Array.from({length:c},(_,j)=>(13*j+7)%67);
const P=Array.from({length:r},(_,i)=>pr.slice(i*c,(i+1)*c)), mod=(x,p)=>(x%p+p)%p;
const mates=P.map((row,i)=>row.map((p,j)=>{for(let v=0;v<p;v++)if(mod(f(v)+X[i]-Y[j],p)===0)return v;throw Error("no cubic residue")}));
let vectors=[],tested=0;
for(let x0=-H;x0<=H;x0++){let Ys=[0,1].map(j=>Array.from({length:2*H+1},(_,a)=>a-H).filter(y=>mod(x0-y+f(mates[0][j]),P[0][j])===0));
for(let y0 of Ys[0])for(let y1 of Ys[1]){tested++;
let xs=P.map((row,i)=>Array.from({length:2*H+1},(_,a)=>a-H).filter(x=>!mod(x-y0+f(mates[i][0]),row[0])&&!mod(x-y1+f(mates[i][1]),row[1])));
if(xs.some(a=>a.length===0))continue;if(xs.some(a=>a.length!==1)||xs[0][0]!==x0)throw Error("two-prime source CRT failed");
let ys=P[0].map((p,j)=>Array.from({length:2*H+1},(_,a)=>a-H).filter(y=>P.every((row,i)=>!mod(xs[i][0]-y+f(mates[i][j]),row[j]))));
if(ys.some(a=>a.length===0))continue;if(ys.some(a=>a.length!==1))throw Error("column CRT failed");
vectors.push([...xs,...ys].map(q=>q[0]))}}
let rankBlock=(i0,len)=>{let basis=[];for(let v of vectors.slice(1)){let w=v.slice(i0,i0+len).map((x,j)=>mod(x-vectors[0][i0+j],1009));
for(let [j,q] of basis){let t=w[j];w=w.map((x,l)=>mod(x-t*q[l],1009))}
let j=w.findIndex(x=>x!==0);if(j>=0){let inv=1;while(inv*w[j]%1009!==1)inv++;w=w.map(x=>mod(x*inv,1009));basis.push([j,w])}}
return basis.length};
let m=5; if(!(BigInt(pr[0])**BigInt(m*m)>BigInt(4*m*H)**BigInt(2*m)))throw Error("determinant threshold");
if(vectors.length<=1||!vectors.every(v=>v.every((x,j)=>x-vectors[0][j]===v[0]-vectors[0][0])))throw Error('expected exactly translation lifts in this example');
console.log(JSON.stringify({model:"distinct prime names and actual cube RHS; not full cubic rows",grid:[r,c],height:H,boundedCandidates:vectors.length,partialLiftsTried:tested,rankLeft:rankBlock(0,r),rankRight:rankBlock(r,c),commonTranslationObserved:true,thresholdBlock:m}));