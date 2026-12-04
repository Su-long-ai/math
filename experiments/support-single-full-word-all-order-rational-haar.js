'use strict';
const assert=(b,m)=>{if(!b)throw Error(m);};
const pow=(x,e)=>x**BigInt(e), abs=x=>x<0n?-x:x;
const fac=(v)=>{let x=abs(v), out=[];for(let p=2n;p*p<=x;p+=(p===2n?1n:2n)){let e=0;for(;x%p===0n;x/=p)e++;if(e)out.push([p,e]);}if(x>1n)out.push([x,1]);return out;};
function split(v,m,forbid) {
 let u=1n,w=1n,R=1n;
 for(const [p,e] of fac(v)){u*=pow(p,e%m); w*=pow(p,Math.floor(e/m));if(e%m&&forbid%p!==0n)R*=p;}
 return [u,w,R];
}
function det(A){const d=A.length,B=A.map(r=>r.slice());let s=1n,b=1n;
 for(let i=0;i<d-1;i++){let k=i;while(k<d&&!B[k][i])k++;if(k===d)return 0n;
  if(k!==i){[B[i],B[k]]=[B[k],B[i]];s=-s;}
  const c=B[i][i];for(let r=i+1;r<d;r++)for(let j=i+1;j<d;j++){const x=B[r][j]*c-B[r][i]*B[i][j];assert(x%b===0n,'Bareiss denominator');B[r][j]=x/b;}
  for(let r=i+1;r<d;r++)B[r][i]=0n;b=c;
 }
 return s*B[d-1][d-1];
}
let splitChecks=0,normChecks=0,privateChecks=0;
const h=[19n,27n,42n,68n], Hdiff=h.reduce((Q,x,i)=>Q*h.slice(0,i).reduce((R,y)=>R*(x-y),1n),1n);
for(let m=2;m<=40;m++)for(let a=-110;a<=230;a++){const A=BigInt(a);if(h.includes(A))continue;const marks=[];
 for(const x of h){const [u,w,R]=split(A-x,m,30n*Hdiff);
  assert(u*pow(w,m)===abs(A-x),'exact order decomposition');
  assert(fac(u).every(([p,e])=>e<m&&(30n*Hdiff*R)%p===0n),'fixed forbidden+reduced supports');marks.push(R);splitChecks++;
 }
 for(let i=0;i<marks.length;i++)for(let j=0;j<i;j++){assert(fac(marks[i]).every(([p])=>marks[j]%p!==0n),'mark privacy');privateChecks++;}
}
for(const l of [3,5,7])for(let c1=1n;c1<=5n;c1++)for(let c2=1n;c2<=5n;c2++)for(let u=-3n;u<=3n;u++)for(let v=1n;v<=3n;v++){
 const D=pow(c1,l-1)*c2, x=c1*u, y=v;
 const A=Array.from({length:l},(_,i)=>Array.from({length:l},(_,j)=>(i===j?x:0n)-(i===j+1?y:0n)-(i===0&&j===l-1?D*y:0n)));
 const N=c1*pow(u,l)-c2*pow(v,l);
 assert(det(A)===pow(c1,l-1)*N,'diagonal norm determinant');normChecks++;
}
console.log(JSON.stringify({splitChecks,normChecks,privateChecks}));