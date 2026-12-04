#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');

let seed=0xc01;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
const mod=(a,p)=>(a%p+p)%p;
const f=(x,c)=>x*x*x+c*x,Q=(x,y,c)=>x*x+x*y+y*y+c;
function factor(n){const a=[];for(let d=2;d*d<=n;d++)if(n%d===0){a.push(d);while(n%d===0)n/=d;}if(n>1)a.push(n);return a;}
function pow(a,n,p){let b=1;for(a=mod(a,p);n;n>>=1,a=a*a%p)if(n&1)b=b*a%p;return b;}
function sweep(p,c,sample,actual,mirrors=false){
 const fac=factor(p-1),omega=fac.includes(3)?Array.from({length:p-2},(_,i)=>i+2).find(x=>x*x%p*x%p===1):0;
 let g=2;while(!fac.every(d=>pow(g,(p-1)/d,p)!==1))g++;
 const logs=new Int32Array(p), cubes=new Int32Array(p), roots=Array.from({length:p},()=>[]);
 for(let i=0,j=1;i<p-1;i++,j=j*g%p)logs[j]=i;
 for(let i=0;i<p;i++){cubes[i]=mod(f(i,c),p);roots[cubes[i]].push(i);}
 function one(gg,avoid=[]){
  for(let e=0;e<300;e++){const x=1+rnd(p-1), L=roots[mod(cubes[x]-gg,p)];
   for(const y of L){const v=[x,y,...avoid];if(!x||!y||v.some((u,i)=>i<2&&v.some((w,j)=>j>i&&(u===w||mod(u+w,p)===0||cubes[u]===cubes[w]||mod(cubes[u]+cubes[w],p)===0))))continue;return [x,y];}
  }return null;
 }
 const ch=[new Float64Array(p-1),new Float64Array(p-1)];
 for(let i=0;i<p-1;i++){const th=2*Math.PI*i/(p-1);ch[0][i]=Math.cos(th);ch[1][i]=Math.sin(th);}
 function build(a,b,ord){
  const X=new Float64Array(p),Y=new Float64Array(p),[x,y]=a,[r,s]=b,J=x-y,K=r-s,QA=Q(x,y,c),QB=Q(r,s,c),dx=cubes[x],dr=cubes[r];
  for(let z=0;z<p;z++){const u=mod(cubes[z]-dx,p),v=mod(cubes[z]-dr,p);if(!u||!v)continue;
   const P=logs[u]-logs[v],lx=Q(z,x,c),lr=Q(z,r,c);
   for(let w=0;w<p;w++){
    const q=Q(z,w,c),d=z-w,n1=mod(J*q-d*QA,p),n2=mod(K*q-d*QB,p),
     d1=mod((z-x)*Q(w,y,c)-(w-y)*lx,p),d2=mod((z-r)*Q(w,s,c)-(w-s)*lr,p);
    if(!n1||!n2||!d1||!d2)continue;const l=mod(ord*(P+logs[n1]-logs[n2]-logs[d1]+logs[d2]),p-1),j=mod(cubes[z]-cubes[w],p);
    X[j]+=ch[0][l];Y[j]+=ch[1][l];
   }
  }return [X,Y];
 }
 const data=[];
 let a0=0;
 for(let tries=0;tries<10000&&data.length<sample+(actual?.length??0);tries++){
  let E,F,label='independent-native';
  if(actual&&a0<actual.length){[E,F]=actual[a0++];label='actual-integer';}else{
   const G=1+rnd(p-1),J=1+rnd(p-1),a=one(G);if(!a||G===J)continue;
   const b=mirrors&&omega?a.map(x=>x*omega%p):one(G,a);if(!b)continue;
   const e=one(J,[...a,...b]);if(!e)continue;
   const f=mirrors&&omega?e.map(x=>x*omega%p):one(J,[...a,...b,...e]);if(!f)continue;
   E=[a,b];F=[e,f];if(mirrors)label='native-scaling-model';
  }
  const z=[];
  for(const ord of [1,(p-1)/2]){
   const [x,y]=build(E[0],F[0],ord),[a,b]=build(E[1],F[1],ord);
   let r=0,t=0;
   for(let i=1;i<p;i++){r+=x[i]*a[i]-y[i]*b[i];t+=x[i]*b[i]+y[i]*a[i];}
   const shift=mod(ord*(logs[mod(E[0][0]-E[0][1],p)]+logs[mod(E[1][0]-E[1][1],p)]-logs[mod(F[0][0]-F[0][1],p)]-logs[mod(F[1][0]-F[1][1],p)]),p-1);
   const rr=r*ch[0][shift]+t*ch[1][shift];
   z.push([Math.hypot(r,t)/p**1.5,rr/p**2]);
  }
  data.push({label,z});
 }
 const stat=label=>{const B=data.filter(a=>a.label===label);if(!B.length)return;
 const combo=k=>({max:Math.max(...B.map(x=>x.z[k][0])),avg:B.reduce((s,x)=>s+x.z[k][0],0)/B.length,phaseP2:B.reduce((s,x)=>s+x.z[k][1],0)/B.length});
 return {label,N:B.length,primitive:combo(0),quad:combo(1)};};
 return {p,c,stats:['independent-native','actual-integer','native-scaling-model'].map(stat).filter(Boolean)};
}
const actualRaw=[
 [[118,139],[1039,719]],[[641,1075],[857,950]],[[732,1042],[372,341]],[[1005,774],[1096,242]]
];
const trueT=-750969947;
for(const [a,b] of actualRaw)assert.equal(f(a[0],0)-f(a[1],0)-f(b[0],0)+f(b[1],0),trueT);
assert.equal(mod(trueT,509),0);
const actual=actualRaw.map(r=>r.map(a=>a.map(x=>mod(x,509))));
const out=[sweep(47,0,35),sweep(107,0,30),sweep(191,0,25),sweep(383,0,20),sweep(509,0,15,[[actual[0],actual[1]],[actual[0],actual[2]],[actual[1],actual[3]]]),sweep(761,0,12),sweep(1013,0,8),sweep(1913,0,5),sweep(401,-1,15),sweep(601,-3,10),sweep(373,0,6,undefined,true)];
for(const row of out)for(const group of row.stats) if(group.label!=='native-scaling-model') {
 assert(group.primitive.max<3);assert(group.quad.max<4);
}
const control=out[out.length-1].stats[0];
assert.equal(control.label,'native-scaling-model');assert(control.quad.phaseP2>0.8);
console.log(JSON.stringify(out));
