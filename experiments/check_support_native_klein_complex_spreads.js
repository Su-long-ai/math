"use strict";
function ck(b,s){if(!b)throw Error(s)}

const P=[[[0,0,1]],[[1,0,3]],[[0,1,1]],[[2,0,3],[0,1,-1]],[[3,0,1]],[[4,0,3],[2,1,-3],[0,2,1]]], pairs=[];
for(let i=0;i<6;i++)for(let j=i;j<6;j++)pairs.push([i,j]);
function mon(a,b){const X=new Map();for(const [u,v,c] of a)for(const [u2,v2,c2] of b){const k=(u+u2)+","+(v+v2);X.set(k,(X.get(k)||0)+c*c2);}return X;}
const c=pairs.map(([i,j])=>mon(P[i],P[j])), all=[...new Set(c.flatMap(T=>[...T.keys()]))];
const matrix=all.map(k=>c.map(T=>T.get(k)||0));
function rank(q){const M=matrix.map((row,i)=>({row:row.slice(),i}));let r=0,d=1,C=[],R=[];const mod=x=>(x%q+q)%q;for(let j=0;j<pairs.length;j++){let s=r;while(s<M.length&&!mod(M[s].row[j]))s++;if(s===M.length)continue;[M[r],M[s]]=[M[s],M[r]];const x=mod(M[r].row[j]);let a=1;while(mod(a*x)!==1)a++;
 d=mod(d*x);for(let k=j;k<pairs.length;k++)M[r].row[k]=mod(M[r].row[k]*a);for(let y=r+1;y<M.length;y++){const h=M[y].row[j];for(let k=j;k<pairs.length;k++)M[y].row[k]=mod(M[y].row[k]-h*M[r].row[k]);}
 C.push(pairs[j]);R.push(all[M[r].i]);r++;
}return{r,d,C,R};}

function exactMinor(){const {C,R}=rank(101);const J=C.map(([a,b])=>pairs.findIndex(([x,y])=>x===a&&y===b));const I=R.map(r=>all.indexOf(r));let M=I.map(i=>J.map(j=>BigInt(matrix[i][j])));let den=1n,sw=1n;for(let j=0;j<M.length-1;j++){let r=j;while(r<M.length&&M[r][j]===0n)r++;if(r===M.length)return 0n;if(r!==j){[M[r],M[j]]=[M[j],M[r]];sw=-sw;}
 const v=M[j][j];for(let i=j+1;i<M.length;i++)for(let k=j+1;k<M.length;k++){const N=v*M[i][k]-M[i][j]*M[j][k];if(N%den)throw Error("nonexact");M[i][k]=N/den;}
 for(let i=j+1;i<M.length;i++)M[i][j]=0n; den=v;
}return sw*M.at(-1).at(-1);}

function complexTests(){
 let boundary=0,dirs=0,chart=0;
 for(const q of [5,7,11,13]){
  const h=2,m=x=>(x%q+q)%q;
  function visit(v){const [a,b,c,d,e,f]=v;if(m(a*f-b*e+c*d)||m(h*a*c+b*e))return;
   ck(a===0,"boundary emitter");
   ck(b===0&&c===0||b===0&&d===0||e===0&&c===0||e===0&&d===0,"all projective boundary planes and point pencils");boundary++;}
  for(let i=1;i<6;i++){const V=Array(6).fill(0);V[i]=1;function walk(j){if(j===6){visit(V);return;}for(let x=0;x<q;x++){V[j]=x;walk(j+1);}}walk(i+1);}
  const D=new Set();for(let j=0;j<q;j++)for(let k=0;k<q;k++)for(let g=0;g<q;g++){
   const [a,b,c,d,e,f]=[1,-j,j*k,-g,h*k,(g-h)*j*k];ck(!m(a*f-b*e+c*d)&&!m(h*a*c+b*e),"true chart satisfies both quadrics");
   if(j&&k)D.add(m(-j)+":"+m(j*k));chart++;
  }
  ck(D.size===(q-1)*(q-1),"unit chart infinity direction count");dirs+=D.size;
 }
 return{boundary,dirs,chart};
}
function pencils(){
 let cases=0;
 for(const q of [5,7,11,13]){const m=x=>(x%q+q)%q;
 function det(M){let out=1;for(let i=0;i<6;i++){let j=i;while(j<6&&!m(M[j][i]))j++;if(j===6)return 0;if(j!==i){[M[i],M[j]]=[M[j],M[i]];out=-out;}let inv=1;while(m(inv*M[i][i])!==1)inv++;out=m(out*M[i][i]);
  for(let r=i+1;r<6;r++){const a=m(M[r][i]*inv);for(let c=i;c<6;c++)M[r][c]=m(M[r][c]-a*M[i][c]);}}
 return m(out);}
 function native(v,h){const [a,b,c,d,e,f]=v;return[0,-b,0,h*a,-e,h*c];}
 function B0(v,l,a,b,c){const [x,y,s,e,f,z]=v;
  return [l*x, (l-3*b)*y-9*c*x,(l-4*b)*s+6*a*x-2*c*y,(l-3*b)*e+2*a*y+c*s,l*f+3*a*s+9*c*e,l*z];}
 for(let x=0;x<q;x++)for(const abc of [[0,0,0],[1,0,2],[1,2,3],[0,q-1,1]]){
  const [a,b,c]=abc,l=2;
  const M0=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>native(Array.from({length:6},(_,k)=>+(j===k)),2)[i]-(i===j?x:0)));
  const M1=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>B0(Array.from({length:6},(_,k)=>+(j===k)),l,a,b,c)[i]-(i===j?x:0)));
  ck(det(M0)===m(x**4*(x+1)**2),"native pencil two distinct characteristic roots");
  ck(det(M1)===m((l-x)**3*(l-3*b-x)**2*(l-4*b-x)),"Betten--Walker pencil one or three distinct characteristic roots");cases++;
 }
 }
 return cases;
}
function test(){const D=exactMinor();ck(D===-2n*3n**12n,"fixed quadratic parametrization minor");return {CayleyMinor:String(D),CayleyRank:rank(101).r,quadraticPencilChecks:pencils(),nativeComplex:complexTests()};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
