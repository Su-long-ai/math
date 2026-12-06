/* Scaled ideal-wedge regression; exact integer determinants and weights. */
const ck=(ok,m)=>{if(!ok)throw Error(m)};
function mons(d,k){
 if(k===1)return [[d]];
 let out=[];for(let j=0;j<=d;j++)for(const a of mons(d-j,k-1))out.push([j,...a]);
 return out;
}
function bareiss(A){
 const a=A.map(x=>x.slice());let den=1n;
 for(let i=0;i<a.length-1;i++){
  const p=a[i][i];if(!p)throw Error("unexpected Gram pivot");
  for(let j=i+1;j<a.length;j++)for(let k=i+1;k<a.length;k++){
   let z=p*a[j][k]-a[j][i]*a[i][k];ck(z%den===0n,"Bareiss exact division");a[j][k]=z/den;
  }
  for(let j=i+1;j<a.length;j++){a[j][i]=0n;a[i][j]=0n;}
  den=p;
 }
 return a.at(-1).at(-1);
}
const scale=(e,B)=>e.reduce((p,x,i)=>p*B[i]**BigInt(x),1n);
const monadd=(x,y)=>x.map((z,i)=>z+y[i]);
let cases=0,nonVertex=0;
for(const n of [2,3])for(let d=2;d<=4;d++)for(let N=d;N<=d+3;N++){
 const m=mons(d,n),col=mons(N-d,n),big=mons(N,n);
 const index=new Map(big.map((x,i)=>[String(x),i]));
 for(let seed=0;seed<9;seed++){
  let coeff=m.map((e,i)=>BigInt((3+seed*7+i*(8+seed)*13+i*i*7)%25-12));
  if(seed===0) coeff=m.map(e=>BigInt(e[0]===d||e[1]===d?1:(e[0]===1&&e[1]===d-1?40:0)));
  let B=Array.from({length:n},(_,i)=>BigInt(1+(seed+i*3)%5));if(seed===0)B=B.map(()=>2n);
  const ponderado=coeff.map((c,i)=>c*scale(m[i],B));
  const abs=x=>x<0n?-x:x,T=ponderado.map(abs).reduce((u,v)=>u>v?u:v);
  if(seed===0){
   const witness=m[ponderado.findIndex(x=>abs(x)===T)];ck(witness[0]===1&&witness[1]===d-1,"largest coefficient not a monomial polytope vertex");
   nonVertex++;
  }
  const mat=col.map(g=>{
   let v=big.map(()=>0n);
   for(let i=0;i<m.length;i++)v[index.get(String(monadd(m[i],g)))]=ponderado[i]*scale(g,B);
   return v;
  });
  const gram=mat.map(v=>mat.map(w=>v.reduce((a,x,i)=>a+x*w[i],0n)));
  const D=bareiss(gram), R=BigInt(col.length), prod=col.reduce((a,g)=>a*scale(g,B),1n);
  ck(D>0n&&D*2n**(2n*BigInt(n*d)*R)>=T**(2n*R)*prod*prod,"weighted Mahler wedge lower");
  const vol=big.reduce((a,g)=>a*scale(g,B),1n), V=B.reduce((t,b)=>t*b,1n);
  ck((vol/prod)**BigInt(n)===V**BigInt(N*(big.length-col.length)+d*col.length),"exact symmetric volume difference");
  cases++;
 }
}
ck(cases===216&&nonVertex===24,"coverage");
console.log(JSON.stringify({status:"pass",cases,nonVertex}));
