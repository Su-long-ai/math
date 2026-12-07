'use strict';let ptests=0,orders=0,triples=0,planes=0;
for(const p of [7,13,19,31,37]){const W=[];for(let w=1;w<p;w++)if(w**3%p===1)W.push(w);for(let z=1;z<p;z++)for(const l of W)for(const r of W)for(let t=0;t<p;t++){const x=z,y=z*l%p,u=t,v=t*r%p;if([x-u,y-v,x+v,y+u].every(a=>a%p===0))throw Error('four gap pencils');ptests++;}for(let i=0;i<p;i++)for(let j=0;j<p;j++)for(let k=0;k<p;k++){const l=(-i-j-k)%p;if([i,j,k,l].some(Boolean)&&[i+j,i+k,i+l].every(z=>z%p===0))throw Error('three score pencils');triples++;}}
const perm=a=>a.length?a.flatMap((x,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(v=>[x,...v])):[[]];
for(let a=-3;a<=3;a++)for(let b=a;b<=3;b++)for(let c=b;c<=3;c++)for(let d=c;d<=3;d++){const v=[a,b,c,d];if(v.filter(z=>!z).length>=2||v.some(x=>v.filter(z=>z===x).length>=3))continue;let ok=false;for(const[A,B,C,D]of perm(v)){if(A===B||C===D||!B||!D)continue;
// Write cube roots in basis {1,w}, w²=-1-w.
const w=[[1,0],[0,1],[-1,-1]];
if(w.every(([x,y])=>w.every(([u,v])=>A-C-B*x+D*u!==0||-B*y+D*v!==0))){ok=true;break;}}
if(!ok)throw Error('nonresonant hyperplane '+v);planes++;}
console.log(JSON.stringify({nonzeroLeadingGapTuples:ptests,nativeScoreBoundaryVectors:triples,hyperplaneMultisets:planes}));