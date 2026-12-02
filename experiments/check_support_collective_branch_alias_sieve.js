(() => {
"use strict";
const check=(x,s)=>{if(!x)throw Error(s);};
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
const scale=(a,s)=>a.map(x=>x*s);
function mul(a,b){
 const out=Array(a.length+b.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]+=a[i]*b[j];
 return out;
}
function disc(a,b,c,d){
 return add(add(mul(mul(b,b),mul(c,c)),scale(mul(a,mul(c,mul(c,c))),-4n)),
      add(scale(mul(mul(b,mul(b,b)),d),-4n),
       add(scale(mul(mul(a,a),mul(d,d)),-27n),scale(mul(mul(a,b),mul(c,d)),18n))));
}
const P=(x,k)=>x*x*x+k*x;
const score=(e,k)=>P(e[0],k)-P(e[1],k);
const level=(e,k)=>score(e,k)+P(e[2],k)-P(e[3],k);
function branch(e,k){
 const [X,Y,A,B]=e, av=A-X,bv=B-X,h=Y-X;
 const H=av-bv-h, C=av*av-bv*bv-h*h, D=av**3n-bv**3n-h**3n;
 return disc([D],[0n,3n*C],[k*H,0n,3n*H],[-level(e,k)]);
}
function bareiss(grid){
 const m=grid.map(r=>r.slice()),n=m.length;
 let prev=1n,sign=1n;
 for(let i=0;i<n-1;i++){
  if(m[i][i]===0n){
   const p=m.findIndex((r,j)=>j>i&&r[i]!==0n);
   if(p<0)return 0n;
   [m[i],m[p]]=[m[p],m[i]];sign=-sign;
  }
  const pivot=m[i][i];
  for(let r=i+1;r<n;r++){
   const before=m[r][i];
   for(let j=i+1;j<n;j++){
    const numerator=m[r][j]*pivot-before*m[i][j];
    check(numerator%prev===0n,"Bareiss exact division");
    m[r][j]=numerator/prev;
   }
   m[r][i]=0n;
  }
  prev=pivot;
 }
 return sign*m[n-1][n-1];
}
function res(f,g){
 f=f.slice().reverse();g=g.slice().reverse();
 const m=f.length-1,n=g.length-1;
 const rows=[];
 for(const [A,count] of [[f,n],[g,m]])for(let i=0;i<count;i++){
  const r=Array(m+n).fill(0n);
  for(let j=0;j<A.length;j++)r[i+j]=A[j];
  rows.push(r);
 }
 return bareiss(rows);
}
const mod=(x,q)=>((x%q)+q)%q;
const evalAt=(a,x)=>a.reduceRight((r,b)=>r*x+b,0n);
function noRationalRootProof(f,ell){
 // Unit leading coefficient at ell forces any exact rational root of f
 // to be ell-integral by the rational-root theorem.
 return mod(f.at(-1),ell)!==0n &&
   Array.from({length:Number(ell)},(_,j)=>BigInt(j)).every(j=>mod(evalAt(f,j),ell)!==0n);
}
const e=[19n,56n,57n,16n],f=[13n,6n,22n,7n],k=3n,q=2441n;
const be=branch(e,k),bf=branch(f,k), ae=score(e,k),af=score(f,k);
check(level(e,k)===12352n&&level(f,k)===12352n&&ae!==af&&mod(ae-af,q)===0n,"same genuine t and actual q row");
check(noRationalRootProof(be,7n)&&noRationalRootProof(bf,13n),"neither true sextic has a rational lift");
const zz=1321n;
check(mod(evalAt(be,zz),q)===0n&&mod(evalAt(bf,zz),q)===0n,"shared literal finite field branch");
// F(a,Z) interpolates the full exact reference sextic at its own score.
// This is only one real reference (a certificate for the implication,
// not a claim to exhibit a hypothetical large sample).
const Fe=add(be,scale([1n,0n,1n],ae-ae));
const Ff=add(be,scale([1n,0n,1n],af-ae));
check(Fe.every((x,i)=>x===be[i]),"exact pre-q interpolation at reference");
const A=res(Ff,bf);
check(A!==0n&&mod(A,q)===0n,"actual q divides the nonzero saturated-target resultant");
// Pure physical/quotient branch-polynomial identity using arbitrary
// nonzero integral normalized C,D and t.
const C=2n,D=5n,t=7n;
const phys=disc([D],[0n,3n*C],[0n,0n,3n],[-t]);
const cub=[-27n*D*D*t*t,(108n*C**3n-162n*C*D)*t,81n*C*C-108n*D];
check(phys.every((v,i)=>v===(i%3===0?cub[i/3]:0n)),"pure physical branch seen in literal cube coordinate");
const result={exact_no_rational_lift_primes:[7,13],actual_t:12352,
 actual_q:2441,shared_residue_branch:1321,nonzero_interpolated_resultant_divisible:true,
 quotient_cube_branch_identity:true};
if(typeof console!=="undefined")console.log(result);
return result;
})()
