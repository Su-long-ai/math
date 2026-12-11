'use strict';
const assert=require('node:assert/strict');
const U=[1,12,-9,-10], signs=[[1,1,1,1],[1,1,-1,-1],[1,-1,-1,1],[1,-1,1,-1]];
const mod=(a,q)=>((a%q)+q)%q;
const mb=(a,q)=>((a%q)+q)%q;
function inv(a,p){let x=mod(a,p),y=p,u=1,v=0;while(y){const q=Math.floor(x/y);[x,y]=[y,x-q*y];[u,v]=[v,u-q*v];}assert.equal(x,1);return mod(u,p);}
const sum=a=>a.reduce((x,y)=>x+y,0);
function H(X,p){return signs.map(s=>mod(sum(X.map((x,i)=>x*s[i])),p));}
function IH(X,p){const i4=inv(4,p);return U.map((_,i)=>mod(i4*sum(X.map((x,j)=>x*signs[j][i])),p));}
function reflect(X,k,p,projective=false){
 const A=mod(sum(X.map((x,i)=>U[i]*(3*x*x+(projective?0:k)))),p),
 B=mod(3*sum(X.map((x,i)=>x*U[i]*U[i])),p);
 if(!B)return null;
 return X.map((x,i)=>mod(x-U[i]*A*inv(B,p),p));
}
function cvalue(X,k,p){return mod(sum(X.map(x=>x**3+k*x)),p);}
function surface(h,c,k,p,sq){
 const t=mod((16*c-h**3-16*k*h)*inv(3,p),p),
      reg=z=>h!==0&&mod(z*z-h*h,p)!==0&&mod(t-h*z*z,p)!==0;
 const N=Array.from({length:p},()=>new Array(p)),sz=newArray(p),sv=newArray(p);
 let count=0;
 for(let z=0;z<p;z++)for(let v=0;v<p;v++){
   let us=[];
   if(h){
     const D=mod(v*v*z*z-h*(h*(v*v+z*z)-t),p), ih=inv(h,p);
     us=sq[D].map(d=>mod((d-v*z)*ih,p));
   }else if(mod(2*v*z,p)) us=[mod(t*inv(2*v*z,p),p)];
   else if(!t)us=Array.from({length:p},(_,u)=>u);
   N[z][v]=us; sz[z]+=us.length;sv[v]+=us.length;count+=us.length;
 }
 return {h,t,reg,N,sz,sv,count,good:!!h&&!!t&&t!==mod(h**3,p)};
}
const newArray=n=>new Array(n).fill(0);
function firstSecond(Z,S,p){
 const V=newArray(p), Z2=newArray(p);
 for(let z=0;z<p;z++)if(Z[z]>0&&S.reg(z))for(let v=0;v<p;v++)if(S.reg(v))V[v]+=Z[z]*S.N[z][v].length/S.sz[z];
 for(let v=0;v<p;v++)if(V[v]>0)for(let z=0;z<p;z++)if(S.reg(z))Z2[z]+=V[v]*S.N[z][v].length/S.sv[v];
 return Z2;// Third step draws uniformly on this z-row.
}
function finite(X,k,p){
 const sq=Array.from({length:p},()=>[]);for(let d=0;d<p;d++)sq[d*d%p].push(d);
 X=X.map(x=>mod(x,p));const c=cvalue(X,k,p);if(!c)return null;
 const Y=reflect(X,k,p);if(!Y)return null;
 assert.equal(cvalue(Y,k,p),c);assert.deepEqual(reflect(Y,k,p),X);
 const [h0,, ,z0]=H(Y,p), S0=surface(h0,c,k,p,sq);if(!S0.good||!S0.reg(z0))return null;
 const all=Array.from({length:p},(_,h)=>surface(h,c,k,p,sq)), total=sum(all.map(S=>S.count));
 const init=newArray(p);init[z0]=1;
 const zLaw=firstSecond(init,S0,p);
 const firstTV=(1-sum(zLaw)+sum(zLaw.map((x,z)=>Math.abs(x-S0.sz[z]/S0.count))))/2;
 const buckets=Array.from({length:p},()=>newArray(p)), push=newArray(p), rawCounts=newArray(p);
 let missing=0, gate=0, staticB=0;
 for(let z=0;z<p;z++)for(let v=0;v<p;v++)for(const u of S0.N[z][v]){
   const w=zLaw[z]/S0.sz[z], base=IH([h0,u,v,z],p);
   assert.equal(cvalue(base,k,p),c);
   const after=reflect(base,k,p);
   if(!after){staticB++;missing+=w;continue;}
   assert.equal(cvalue(after,k,p),c);
   const [h,, ,zz]=H(after,p);push[h]+=w;rawCounts[h]++;
   if(!all[h].good||!all[h].reg(zz)){gate+=w;continue;}
   buckets[h][zz]+=w;
 }
 const hTV=(1-sum(push)+sum(push.map(x=>Math.abs(x-1/p))))/2;
 const states=[...rawCounts].filter(x=>x>0).length;
 const full=all.map((S,h)=>firstSecond(buckets[h],S,p)), mass=sum(full.map(sum));
 const distances=full.map((Z,h)=>sum(Z.map((v,z)=>Math.abs(v-all[h].sz[z]/total))));
 const finalTV=(1-mass+sum(distances))/2;
 assert(finalTV>=0&&finalTV<=1+1e-9&&hTV>=0&&hTV<=1+1e-9&&mass>0&&states>0);
 const Pplus=[1,2,-1,-2], Pminus=[1,-2,-1,2];
 for(const P of [Pplus,Pminus]){
   assert.equal(mod(sum(P),p),0);assert.equal(cvalue(P,0,p),0);assert.deepEqual(reflect(P,k,p,true),P.map(x=>mod(x,p)));
 }
 // On the line (13)(24) at infinity Z=0; reflected sigma^2+3*tau^2=336.
 let normPoint=false;
 for(let a=2;a<p&&!normPoint;a++){
   const P=[1,a,-1,-a], A=mod(3*sum(P.map((x,i)=>U[i]*x*x)),p),B=mod(3*sum(P.map((x,i)=>U[i]*U[i]*x)),p);
   if(!A||!B)continue;
   const [hh,,,zz]=H(reflect(P,k,p,true),p);
   assert(hh&&mod(hh*hh+3*zz*zz,p));
   assert.equal(mod(hh*hh+3*zz*zz,p),mod(336*(A*inv(B,p))**2,p));normPoint=true;
 }
 assert(normPoint);
 return {p,k,c,h0,z0,firstTV,hTV,finalTV,passed:mass,missing,gate,staticB,states,total,histogramL2:sum(rawCounts.map(n=>n*n))};
}
const abs=a=>a<0n?-a:a, gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return abs(a);};
const Q=(n,d=1n)=>{assert(d!==0n);if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d), neg=([a,b])=>[-a,b], sub=(a,b)=>add(a,neg(b)),
  mul=([a,b],[c,d])=>Q(a*c,b*d), div=([a,b],[c,d])=>Q(a*d,b*c), sq=a=>mul(a,a), cube=a=>mul(sq(a),a);
const qint=x=>Q(BigInt(x)), qs=V=>V.reduce(add,Q(0n));
const eq=([a,b],[c,d])=>a===c&&b===d;
const scale=(a,k)=>mul(a,qint(k));
const approx=([a,b])=>{
 const sign=a<0n?-1:1, sa=abs(a).toString(), sb=b.toString(), m=18;
 return sign*Number(sa.slice(0,m))/Number(sb.slice(0,m))*10**(Math.max(0,sa.length-m)-Math.max(0,sb.length-m));
};
const qh=X=>signs.map(s=>qs(X.map((x,i)=>scale(x,s[i]))));
const qih=X=>U.map((_,i)=>mul(Q(1n,4n),qs(X.map((x,j)=>scale(x,signs[j][i])))));
const qc=(X,k)=>qs(X.map(x=>add(cube(x),scale(x,k))));
function qr(X,k){
 const A=qs(X.map((x,i)=>scale(add(scale(sq(x),3),qint(k)),U[i]))),
       B=scale(qs(X.map((x,i)=>scale(x,U[i]*U[i]))),3);
 assert(B[0]!==0n);
 return X.map((x,i)=>sub(x,scale(div(A,B),U[i])));
}
function move(X,m,fix){
 const [h,u,v,z]=qh(X);
 const a=u,b=fix==='z'?v:z,fixed=fix==='z'?z:v;
 const D=sub(sq(fixed),sq(h)), md=mul(sq(m),D), den=sub(qint(1),md), L=add(qint(1),md);
 const M1=add(mul(fixed,a),mul(h,b)), M2=neg(add(mul(h,a),mul(fixed,b)));
 const aa=div(add(mul(L,a),scale(mul(m,M1),2)),den), bb=div(add(mul(L,b),scale(mul(m,M2),2)),den);
 assert(!eq(a,aa)||!eq(b,bb));
 return qih(fix==='z'?[h,aa,bb,z]:[h,aa,v,bb]);
}
function real(X,k,p){
 const source=X.map(qint), c=qc(source,k), q0=qr(source,k);
 assert(source.every((x,i)=>eq(x,qr(q0,k)[i])));
 const primeOld=BigInt(p), oldmod=primeOld**2n;
 assert.equal(c[0]%primeOld,0n);
 let curr=q0;const depths=[];
 for(let i=0;i<6;i++){
   if(i===3){curr=qr(curr,k);assert(eq(c,qc(curr,k)));}
   const h=qh(curr)[0];
   curr=move(curr,Q(BigInt(i+1)*primeOld**5n,101n**10n),i%3===1?'v':'z');
   assert(eq(c,qc(curr,k)));assert(eq(h,qh(curr)[0]));
   depths.push(Math.max(...curr.flat().map(x=>abs(x).toString().length)));
 }
 const diff=curr.map((x,i)=>sub(x,source[i]));
 for(const [a,b] of diff){assert.equal(b%primeOld===0n,false);assert.equal(a%oldmod,0n);}
 const sup=Math.max(...diff.map(d=>Math.abs(approx(d))));
 assert(sup>0&&sup<1e-6);
 const hc=qh(curr)[0],h=qh(source)[0];
 assert(!eq(h,hc));
 return {k,p,retainedDepth:2,genuineMoves:6,absPerturb:sup,heights:depths,c:String(c[0]),actualRawHeightChanged:true};
}
const X=[1,3,-5,-8], sv={};
for(const k of [0,2]){
 const out=[];
 for(const p of [53,59,61,67,71,73,79,83,89,97]){
   const o=finite(X,k,p);if(o)out.push(o);if(out.length>=3)break;
 }
 assert(out.length>=2);console.log('finite surfaces',JSON.stringify(out));assert(out.some(x=>x.finalTV<0.42&&x.hTV<0.30));sv[k]=out;
}
console.log(JSON.stringify({primeFiniteRConicRConic:sv,exact:[real(X,0,29),real(X,2,19)],finiteOnly:true}));
