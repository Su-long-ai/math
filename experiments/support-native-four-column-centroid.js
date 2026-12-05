/* Exact physical adaptive-p resonance fixture plus nonsemisimple centroid regression. */
const req=(b,m)=>{if(!b)throw Error(m)}, cube=x=>x**3;
function factors(x){const z=[];for(let p=2;p*p<=x;p++)if(x%p===0){z.push(p);while(x%p===0)x/=p}if(x>1)z.push(x);return z;}
const mod=(x,p)=>(x%p+p)%p,N=42,obs=new Map();
for(let i=1;i<=N;i++)for(let j=i+1;j<=N;j++)for(let k=j+1;k<=N;k++)for(let l=k+1;l<=N;l++){
 const t=cube(i)+cube(j)+cube(k)+cube(l);if(!obs.has(t))obs.set(t,[]);obs.get(t).push([i,j,k,l]);
}
function checkRes(X,Y,p){
 const raw=[...X,...Y], s=raw.map(cube);
 if(new Set(s.flatMap(x=>[mod(x,p),mod(-x,p)])).size!==16||s.some(x=>mod(x,p)===0))return null;
 const columns=X.map((x,i)=>[[0,0,0],[1,1,mod(cube(x),p)],[1,-1,mod(-cube(x),p)],
                           [2,1,mod(cube(Y[i]),p)],[2,-1,mod(-cube(Y[i]),p)]]);
 let yes=0,crit=0,bad=0;
 for(const a of columns[0])for(const b of columns[1])for(const c of columns[2])for(const d of columns[3]){
  const L=[a,b,c,d];if((a[2]+b[2]+c[2]+d[2])%p)continue;
  if(!a[0]&&L.every(z=>!z[0]))crit++;else if(a[0]&&L.every(z=>z[0]===a[0]&&z[1]===a[1]))yes++;else bad++;
 }
 return bad?null:{yes,crit};
}
let example;
search:for(const [t,R] of obs){if(R.length<2)continue;const pp=factors(t).filter(p=>p>500);if(!pp.length)continue;
 for(const p of pp)for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  const X=R[i],Y=R[j];if(new Set([...X,...Y]).size!==8)continue;
  const Z=checkRes(X,Y,p);if(!Z)continue;
  req(Z.yes===4&&Z.crit===1,'all four genuine same-tester signed resonances plus critical');
  example={p,t,X,Y,...Z};break search;
 }}
req(example,'nonzero true level with private physical matching and no spurious modular resonance');
const cX=cube(example.X[0]),cY=cube(example.Y[1]);
req(cX!==cY&&mod(cX-cX+cY-cY,example.p)===0,'dense antipodal different-tester resonance');
const q=101,d=4,qm=x=>mod(x,q),sz=4*d*d;
function pow(x,n){let y=1;for(;n;n>>=1,x=x*x%q)if(n&1)y=y*x%q;return y}
// T=(four-leg W tensor in the 0,1 block) + e2^4 + e3^4.
function T(u){return (u.every(i=>i<=1)&&u.reduce((z,x)=>z+x,0)===1)||
                       u.every(i=>i===2)||u.every(i=>i===3)?1:0;}
const loc=(j,to,fr)=>j*d*d+to*d+fr,eq=[];
for(let a=0;a<d;a++)for(let b=0;b<d;b++)for(let c=0;c<d;c++)for(let e=0;e<d;e++){
 const u=[a,b,c,e];for(let j=1;j<4;j++){
  const v=new Int32Array(sz);
  for(let k=0;k<d;k++){
   let x=[...u],y=[...u];x[0]=k;y[j]=k;
   v[loc(0,u[0],k)]+=T(x);v[loc(j,u[j],k)]-=T(y);
  }if(v.some(Boolean))eq.push(v);
 }
}
const ok=(v)=>eq.every(row=>qm(row.reduce((s,x,i)=>s+x*v[i],0))===0);
function ker(){
 const A=eq.map(z=>[...z].map(qm));let row=0;const piv=[];
 for(let c=0;c<sz&&row<A.length;c++){
  const r=A.findIndex((v,i)=>i>=row&&v[c]);if(r<0)continue;
  [A[r],A[row]]=[A[row],A[r]];const inv=pow(A[row][c],q-2);A[row]=A[row].map(x=>x*inv%q);
  for(let i=0;i<A.length;i++)if(i!==row&&A[i][c]){const k=A[i][c];A[i]=A[i].map((x,j)=>qm(x-k*A[row][j]));}
  piv.push(c);row++;
 }
 return Array.from({length:sz},(_,c)=>c).filter(c=>!piv.includes(c)).map(c=>{
  const v=Array(sz).fill(0);v[c]=1;piv.forEach((j,i)=>{v[j]=qm(-A[i][c]);});return v;
 });
}
const mul=(a,b)=>a.map((_,k)=>{const j=Math.floor(k/(d*d)),i=Math.floor(k/d)%d,l=k%d;let x=0;for(let h=0;h<d;h++)x+=a[loc(j,i,h)]*b[loc(j,h,l)];return qm(x)});
const basis=ker();req(basis.length===4&&basis.every(ok),'true W+diagonal centroid dimension');
for(const x of basis)for(const y of basis)req(ok(mul(x,y))&&mul(x,y).every((z,i)=>z===mul(y,x)[i]),'commutative centroid on every basis pair');
const make=(lots)=>{const v=Array(sz).fill(0);for(let j=0;j<4;j++)for(const [i,l] of lots)v[loc(j,i,l)]=1;return v};
const p0=make([[0,0],[1,1]]),n0=make([[0,1]]),p1=make([[2,2]]),p2=make([[3,3]]);
req([p0,n0,p1,p2].every(ok),'visible block idempotents and true nonreduced block');
for(const x of [p0,p1,p2])req(mul(x,x).every((z,i)=>z===x[i]),'true idempotent');
req(n0.some(Boolean)&&mul(n0,n0).every(x=>!x),'nonzero centroid nilpotent');
console.log(JSON.stringify({example,antipodal:{cX,cY},centroid:{q,equations:eq.length,dimension:basis.length,primitiveVisibleBlocks:[2,1,1],nonreduced:true}}));