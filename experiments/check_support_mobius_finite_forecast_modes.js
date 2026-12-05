"use strict";
const A=require("node:assert/strict");
function mod(x,p){const a=x%p;return a<0?a+p:a;}
function inv(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit "+x);}
function bet(h,w,xi,p){return mod(w.reduce((s,v,i)=>s+xi[i]*inv(v-h,p),0),p);}
function rank(rows,p){
 let k=0,r=rows.map(a=>a.map(v=>mod(v,p)));
 for(let c=0;c<r[0].length;c++){
  let j=k;while(j<r.length&&!r[j][c])j++;
  if(j===r.length)continue;
  [r[j],r[k]]=[r[k],r[j]];const m=inv(r[k][c],p);r[k]=r[k].map(v=>mod(v*m,p));
  for(let i=k+1;i<r.length;i++){const d=r[i][c];r[i]=r[i].map((v,l)=>mod(v-d*r[k][l],p));}k++;
 }
 return k;
}
const p=101,w=[2,5,7],xi=[1,3,6];
const hs=[...Array(p).keys()].filter(h=>!w.includes(h)&&bet(h,w,xi,p));
const fn=(h,d)=>{const b=bet(h,w,xi,p);return [b,b*h,-2*b*d];};
const diffs=rows=>rows.slice(1).map(v=>v.map((x,j)=>x-rows[0][j]));
const tied=hs.map(h=>fn(h,2+3*h+inv(bet(h,w,xi,p),p)));
A.equal(rank(diffs(tied),p),2);
A.equal(rank(diffs(hs.map(h=>fn(h,h*h))),p),3);
A.equal(rank(diffs(hs.map(h=>fn(h,3))),p),2);
A.equal(rank(diffs([...Array(p).keys()].map(d=>fn(hs[0],d))),p),1);
for(const h of hs){
 const vals=hs.map(v=>bet(v,w,xi,p)*(v-h));
 A(new Set(vals.map(x=>mod(x,p))).size>1);
}
const q=401, W=[17,29,41], H=mod(-22481,q), theta=817, R=mod(-177408035*inv(2,q),q);
const X=[3,8,11];
const K=W.map(w=>mod(theta-R*inv(w-H,q),q));
const left=mod(K.reduce((a,k,i)=>a+X[i]*k,0),q);
A.equal(left,mod(theta*X.reduce((a,b)=>a+b,0)-R*bet(H,W,X,q),q));
const z=[1,2,0];
z[2]=mod(-(inv(W[0]-H,q)+2*inv(W[1]-H,q))*(W[2]-H),q);
A.notEqual(z[2],0);
A.equal(bet(H,W,z,q),0);
A.equal(mod(K.reduce((a,k,i)=>a+z[i]*k,0),q),mod(z.reduce((a,k)=>a+k,0)*theta,q));
function gram(dx,dy,dz){
 let re=0,im=0;for(const h of hs)for(let d=0;d<p;d++){
  const f=fn(h,d);const arg=2*Math.PI*mod(f[0]*dx+f[1]*dy+f[2]*dz,p)/p;
  re+=Math.cos(arg);im+=Math.sin(arg);
 }return [re,im];
}
const g=gram(3,-8,5);
A(Math.abs(g[0])+Math.abs(g[1])<1e-8);
A.equal(gram(0,0,0)[0],hs.length*p);
A(Math.hypot(...gram(1,0,0))<=5*p*Math.sqrt(p));
console.log({completeCylinder:hs.length*p,uniqueResonantDirection:true,curveExamples:3,
             nativeFixture:{oldPrime:1223,freshPrime:q,H,K,zeroCenterMode:z}});
