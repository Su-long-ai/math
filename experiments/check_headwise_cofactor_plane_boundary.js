'use strict';
// node experiments/check_cofactor_plane_boundary.js
const assert=(x,msg)=>{if(!x)throw Error(msg);};
const abs=a=>a<0n?-a:a;
function det(A){if(!A.length)return 1n;if(A.length===1)return A[0][0];return A[0].reduce((s,a,j)=>a?s+(j%2?-a:a)*det(A.slice(1).map(row=>row.filter((_,k)=>k!==j))):s,0n);}
function res(a,b){while(a.length>1&&a[0]===0n)a=a.slice(1);while(b.length>1&&b[0]===0n)b=b.slice(1);let m=a.length-1,n=b.length-1,rows=[];for(let [v,k] of [[a,n],[b,m]])for(let i=0;i<k;i++)rows.push([...Array(i).fill(0n),...v,...Array(k-1-i).fill(0n)]);return det(rows);}
let checks=0,line=0,conic=0,badHead=0,testRoots=0,graphs=0;
for(const [A,B,D] of [[1n,0n,0n],[1n,0n,1n],[2n,3n,-1n],[3n,-5n,2n],[5n,2n,3n]]){
 const f=x=>A*x**3n+B*x*x+D*x,q=(h,z)=>A*(h*h+h*z+z*z)+B*(h+z)+D;
 let tests=0;
 outer:for(let hh=2;hh<=13;hh++)for(let zz=2;zz<=13;zz++)for(let aa=2;aa<=13;aa++)for(let bb=2;bb<=13;bb++){
   if(new Set([hh,zz,aa,bb]).size!==4)continue;
   const [h,z,a,b]=[hh,zz,aa,bb].map(BigInt),x=q(h,z),y=q(a,b),g=f(h)-f(z),S=g+f(a)-f(b);if(!S||!x||!y)continue;
   const r=3n*A*h*h+2n*B*h+D,t=3n*A*h+B,K=[1n,-r,t*S,-A*S*S];
   const evalK=v=>((v-r)*v+t*S)*v-A*S*S;
   const k=evalK(x);assert(k%y===0n,'boundary divisibility');assert(k===(S-g)*((A*(h+2n*z)+B)*x-A*(S-g)),'seam factorization');
   for(const P0 of [[1n,5n*y-x],[1n,2n,7n*y-x*x-2n*x]]){
    const R=res(K,P0);assert(R%y===0n,'resultant tag');if(R){if(P0.length===2)line++;else conic++;}
    else{let found=false;for(let v=1n;v<=A;v++)if(A%v===0n)for(let n=-400n;n<=400n;n++){if((A*n**3n+B*n*n*v+D*n*v*v)===(f(h)-S)*v**3n){found=true;break;}}assert(found,'quadratic-boundary zero requires rational terminal mate');badHead++;}
   }
   if(tests<40){const qshift=x+3n;const numerator=S-(h-z)*x;const rem=S+3n*(h-z);assert((numerator-rem)%qshift===0n,'linear graph remainder');graphs++;}
   checks++;tests++;if(tests===200)break outer;
 }
 for(let i=2n;i<9n;i++)for(let k=10n;k<16n;k++){let S=f(i)-f(k),c=q(i,k),r=3n*A*i*i+2n*B*i+D;assert(((c-r)*c+(3n*A*i+B)*S)*c-A*S*S===0n,'actual rational terminal root');assert(res([1n,-r,(3n*A*i+B)*S,-A*S*S],[1n,-c])===0n,'exact singular resultant fixture');testRoots++;}
}
const out={checks,line,conic,badHead,testRoots,graphs};if(typeof console!=='undefined')console.log(JSON.stringify(out));out;