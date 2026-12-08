
"use strict";
// Reproducible same physical layer, common true prime and fully calibrated old CRT box.
const assert=(v,label)=>{if(!v)throw new Error(label);};
const mod=(a,p)=>((a%p)+p)%p;
const C=728,Qc=(x,y)=>x*x+x*y+y*y, cube=(x,p)=>mod(mod(x*x,p)*x,p);
function pw(x,k,p){let y=1;while(k){if(k&1)y=mod(y*x,p);x=mod(x*x,p);k>>=1;}return y;}
function rows(a,b,p){
 const make=(z,c,h)=>[h,mod(c*9*pw(z,4,p),p),mod(c*(1+9*pw(z,3,p)),p),mod(c*(9*pw(z,4,p)+3*z),p)];
 return [make(b,1,9),make(a,10,12)];
}
function nums(E,F,p){
 const [x,y,X,Y]=E,[u,v,U,V]=F;
 const [j,k,r,s]=[x-y,u-v,X-Y,U-V].map(z=>mod(z,p));
 const G=mod(cube(x,p)-cube(y,p),p),d=mod(G-C,p);
 const B=mod(C*mod(j*k-r*s,p),p), dH=mod((j-r)*(k-s),p);
 const I=mod(mod(B*dH,p)*mod(k*s,p),p);
 const cprime=mod(cube(x,p)-cube(X,p)-cube(u,p)+cube(U,p),p);
 const dd=mod((x-u-X+U)*(y-v-Y+V),p);
 const nh=mod(cprime*mod((u-x)*(v-y)-(U-X)*(V-Y),p),p);
 return {G,d,B,dH,I,dd,nh,j,k,r,s,live:[G,d,2*G-C,B,dH,I,dd,nh,j,k,r,s,j+r,k+s,
   pw(r,3,p)*G-pw(j,3,p)*d,pw(r,3,p)*pw(G,3,p)-pw(j,3,p)*pw(d,3,p),
   pw(s,3,p)*G-pw(k,3,p)*d,pw(s,3,p)*pw(G,3,p)-pw(k,3,p)*pw(d,3,p)].every(t=>mod(t,p))};
}
function points(p){
 const bins=new Map();for(let b=1;b<p;b++){const z=pw(b,12,p),f=bins.get(z);if(f)f.push(b);else bins.set(z,[b]);}
 const out=[];
 for(let a=1;a<p;a++)for(const b of bins.get(mod(1000*pw(a,12,p)-37*pw(27,p-2,p),p))||[]){
  const [E,F]=rows(a,b,p), V=E.concat(F).map(x=>Math.min(x,p-x));
  if(V.includes(0)||new Set(V).size!==8)continue;
  const P=nums(E,F,p),B=nums(F,E,p);if(!P.live||!B.live)continue;
  const X=mod(Qc(F[0],F[1]),p),Y=mod(Qc(F[2],F[3]),p);
  out.push({a,b,E,F,G:P.G,d:P.d,row:[1,X,Y,mod(X*X,p),mod(X*Y,p),mod(Y*Y,p)]});
 }
 return out;
}
function rank(rows,p){
 const A=rows.map(a=>a.slice());let r=0;
 for(let c=0;c<6&&r<A.length;c++){
  let l=r;while(l<A.length&&!A[l][c])l++;if(l===A.length)continue;
  [A[l],A[r]]=[A[r],A[l]];
  for(let j=r+1;j<A.length;j++){const u=A[j][c],v=A[r][c];if(!u)continue;for(let k=c;k<6;k++)A[j][k]=mod(v*A[j][k]-u*A[r][k],p);}
  r++;
 }
 return r;
}
function combos(A,k,cb,i=0,p=[]){
 if(p.length===k){cb(p);return;}
 for(let j=i;j<=A.length-(k-p.length);j++)combos(A,k,cb,j+1,[...p,A[j]]);
}
function residueTable(L,p){
 const A=[...new Set(L.flatMap(o=>o.E.concat(o.F)))],X=new Map(A.map(x=>[x,cube(x,p)])),T=new Map();
 for(const x of A)for(const y of A)if(x!==y){let z=mod(X.get(x)-X.get(y),p), a=T.get(z);if(!a)T.set(z,[[x,y]]);else a.push([x,y]);}
 return {A,T};
}
function proper(L,p){
 const {A,T}=residueTable(L,p);
 if(A.length!==6*L.length+2||new Set(A.map(x=>Math.min(x,p-x))).size!==A.length)return false;
 if(new Set(L.flatMap(o=>[o.G,o.d])).size!==2*L.length)return false;
 for(const o of L){
  const eq=(u,v)=>u.length===v.length&&u.map(x=>x.join(",")).sort().join(";")===v.map(x=>x.join(",")).sort().join(";");
  if(!eq(T.get(o.G)||[],[o.E.slice(0,2),o.F.slice(0,2)])||!eq(T.get(o.d)||[],[o.E.slice(2),o.F.slice(2)]))return false;
 }
 return true;
}
let p=10007, q1=307,q2=311, ph=points(p), qh1=points(q1),qh2=points(q2);
assert(ph.length>7000&&qh1.length&&qh2.length,"curve lists");
let L=[];
for(const o of ph){
 let M=[...L,o];if(!proper(M,p))continue;
 let ok=true;combos(L,Math.min(L.length,5),A=>{if(rank([...A.map(t=>t.row),o.row],p)!==A.length+1)ok=false;});
 if(!ok)continue; L=M; if(L.length===12)break;
}
assert(L.length===12,"twelve full cells");
let ranks=0;combos(L,6,A=>{assert(rank(A.map(t=>t.row),p)===6,"all six full rank");ranks++;});
function CRT(bs,ps){
 let x=0n,M=1n;for(let i=0;i<ps.length;i++){
   const n=ps[i],d=Number(M%BigInt(n)),t=mod((bs[i]-Number(x%BigInt(n)))*pw(d,n-2,n),n);
   x+=M*BigInt(t);M*=BigInt(n);
 }return x||M;
}
function introw(z,k,h){return [h,k*9n*z**4n,k*(1n+9n*z**3n),k*(9n*z**4n+3n*z)];}
const choose=(v,r)=>Number(v%BigInt(r));
const testP=(E,F,r)=>nums(E.map(x=>choose(x,r)),F.map(x=>choose(x,r)),r);
const tensor=[];
for(const o of L){
 let a=CRT([o.a,qh1[0].a,qh2[0].a],[p,q1,q2]),b=CRT([o.b,qh1[0].b,qh2[0].b],[p,q1,q2]);
 let E=introw(b,1n,9n),F=introw(a,10n,12n);
 const score=X=>X[0]**3n-X[1]**3n, level=X=>score(X)-X[2]**3n+X[3]**3n;
 assert(E.concat(F).every(x=>x>0n)&&new Set(E.concat(F)).size===8,"eight physical roots");
 assert(level(E)===728n&&level(F)===728n,"exact level");
 let t=score(E)-score(F);assert(t!==0n&&t%BigInt(p*q1*q2)===0n,"all actual lag names");
 for(const r of [p,q1,q2])assert(testP(E,F,r).live&&testP(F,E,r).live,"literal units");
 tensor.push({E,F,k:o.G});
}
for(const q of[q1,q2]){
 const old=([E,F])=>{const v=testP(E,F,q);return [mod(v.nh*pw(v.dd,q-2,q),q),v.I,v.B,mod(v.B*pw(v.dH,q-2,q),q)].join(",");};
 assert(new Set(tensor.map(v=>old([v.E,v.F]))).size===1,"old active literal values coherent");
}
let A=[...new Set(tensor.flatMap(o=>o.E.concat(o.F)))],used=new Set(A.map(x=>Math.min(choose(x,p),p-choose(x,p))));
const ks=new Set(L.flatMap(o=>[o.G,o.d]));
for(let x=1;x<p&&A.length<119;x++){
 const c=Math.min(x,p-x);if(used.has(c))continue;
 const u=cube(x,p);
 if(A.some(y=>{const v=cube(choose(y,p),p);return ks.has(mod(u-v,p))||ks.has(mod(v-u,p));})) continue;
 A.push(BigInt(x));used.add(c);
}
assert(A.length===119,"no-alias actual padding");
const stock=new Map();
for(const x of A)for(const y of A)if(x!==y){
 const g=x**3n-y**3n,z=mod(Number(g%BigInt(p)),p);
 if(!ks.has(z))continue;
 if(!stock.has(g))stock.set(g,[[x,y]]);else stock.get(g).push([x,y]);
}
let completed=0;for(const q of tensor){
 const fs=[];for(const [g,upper]of stock){if(mod(Number(g%BigInt(p)),p)!==q.k)continue;for(const u of upper)for(const l of stock.get(g-728n)||[])fs.push(u.concat(l).join(","));}
 assert(fs.length===2&&fs.includes(q.E.join(","))&&fs.includes(q.F.join(",")),"full original true K1 cell");
 completed++;
}
const msg={nativePrime:p,oldPrimes:[q1,q2],fieldLiveRows:ph.length,literalOlderModesCoherent:true,rankSixSubsets:ranks,fullTwoRowCells:completed,physicalRoots:A.length,rawDigits:Math.max(...A.map(x=>x.toString().length))};
if(typeof text==="function")text(msg);else console.log(JSON.stringify(msg));
