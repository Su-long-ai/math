'use strict';
const assert=(x,m)=>{if(!x)throw Error(m);};
const f=x=>x*x*x,Q=(a,b)=>a*a+a*b+b*b;
const opH=E=>E,opV=([x,y,u,v])=>[x,u,y,v],rev=([x,y,u,v])=>[y,x,v,u];
const ops=[opH,opV,rev,E=>rev(opV(E))];
const level=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
function face([x,y],[u,v]) {return {U:f(u)-f(x), N:(x-y)*Q(u,v)-(u-v)*Q(x,y), D:(u-x)*Q(v,y)-(v-y)*Q(u,x)};}
function good(face,p){return Object.values(face).every(x=>x%p!==0n);}
function vunit(E,p){return ops.slice(0,2).every(O=>{const a=O(E),[x,y,u,v]=a;return good(face([x,y],[u,v]),p)&&[x-y,u-v,x-y-u+v].every(z=>z%p!==0n);});}
function addSafe(E,F,p){const [x,y,u,v]=E,[a,b,c,d]=F,j=x-y,k=u-v,r=a-b,s=c-d;return [j,k,r,s,j-r,k-s,f(x)-f(y)-f(a)+f(b),j*k-r*s].every(z=>z%p!==0n);}
function horiz(E,F,p){return good(face(E.slice(0,2),F.slice(0,2)),p)&&good(face(E.slice(2),F.slice(2)),p);}
function complete(E,F,p){return vunit(E,p)&&vunit(F,p)&&addSafe(E,F,p)&&horiz(E,F,p);}
const real=[[4,7,43,45],[6,61,112,118],[9,15,28,33],[12,24,37,42]].map(E=>E.map(BigInt)),native=[17n,23n,29n];
const D=native.reduce((a,b)=>a*b,1n);
assert(real.every(E=>level(E)===D)&&new Set(real.flat()).size===16,'real source and exact native product');
assert(native.every(p=>complete(rev(real[0]),rev(real[1]),p)),'one reversed complete full mixed orientation on all actual native factors');
assert(native.some(p=>ops.every(o=>!complete(o(real[1]),o(real[2]),p))&&vunit(real[1],p)&&vunit(real[2],p)),'genuine horizontal-dead pair at common vertical-live prime');
let endpointChecks=0,revChecks=0,pairChecks=0,allBad=0,sharedHeads=0;
for(const p of [11n,17n]){
 for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if((x-y)%p&&x%p&&y%p){
  for(let a=0n;a<p;a++){
   const v0=face([x,y],[a,0n]),v1=face([x,y],[a,1n]),v2=face([x,y],[a,2n]);
   assert([v0,v1,v2].some(F=>F.N%p!==0n),'N never a vertical fixed-coordinate component');
   assert([v0,v1,v2].some(F=>F.D%p!==0n),'D never a vertical fixed-coordinate component');
   const w0=face([x,y],[0n,a]),w1=face([x,y],[1n,a]),w2=face([x,y],[2n,a]);
   assert([w0,w1,w2].some(F=>F.N%p!==0n),'N never a horizontal fixed-coordinate component');
   assert([w0,w1,w2].some(F=>F.D%p!==0n),'D never a horizontal fixed-coordinate component');
   endpointChecks++;
  }
 }
 const rows=[];
 for(let x=1n;x<p;x++)for(let y=1n;y<p;y++)for(let u=1n;u<p;u++)for(let v=1n;v<p;v++){
  const E=[x,y,u,v];
  if(level(E)%p===0n&&vunit(E,p)&&new Set(E.flatMap(z=>[z,p-z])).size===8)rows.push(E);
 }
 for(const E of rows.slice(0,25))for(const F of rows){
  for(const o of [opH,opV]){
   const R=o(E),S=o(F);
   for(const i of [0,2]){
    const A=face(R.slice(i,i+2),S.slice(i,i+2)),B=face(rev(R).slice(i,i+2),rev(S).slice(i,i+2));
    assert(A.N===-B.N&&A.D===-B.D,'true reversal N,D signs');revChecks++;
   }
   assert(addSafe(R,S,p)===addSafe(rev(R),rev(S),p),'horizontal nonzero/liveness invariant under reversal');
  }
  pairChecks++;
  if(ops.some(o=>complete(o(E),o(F),p)))continue;
  allBad++;
  if(addSafe(E,F,p)&&addSafe(opV(E),opV(F),p)){
   // Head-only simultaneous failure fixes at least two distinct raw slots.
   const Uonly=ops.every(o=>[0,2].every(i=>{const R=face(o(E).slice(i,i+2),o(F).slice(i,i+2));return R.N%p&&R.D%p;}));
   if(Uonly){assert(E.filter((z,i)=>(f(z)-f(F[i]))%p===0n).length>=2,'four head-only failures force at least two distinct raw-slot score aliases');sharedHeads++;}
  }
 }
}
console.log(JSON.stringify({D:Number(D),native:native.map(Number),realReverseH:[real[0],real[1]].map(E=>rev(E).map(Number)),endpointChecks,revChecks,pairChecks,allBad,sharedHeads}));