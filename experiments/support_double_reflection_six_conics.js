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
function zToV(Z,S,p){
 const V=newArray(p);
 for(let z=0;z<p;z++)if(Z[z]>0&&S.reg(z))for(let v=0;v<p;v++)if(S.reg(v))V[v]+=Z[z]*S.N[z][v].length/S.sz[z];
 return V;
}
function firstSecond(Z,S,p){
 const V=zToV(Z,S,p), Z2=newArray(p);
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
 const zLaw=firstSecond(init,S0,p), vLaw=zToV(init,S0,p);
 const firstTV=(1-sum(zLaw)+sum(zLaw.map((x,z)=>Math.abs(x-S0.sz[z]/S0.count))))/2;
 const buckets=Array.from({length:p},()=>newArray(p)), buckets2=Array.from({length:p},()=>newArray(p)), push=newArray(p), push2=newArray(p), rawCounts=newArray(p);
 let missing=0, gate=0, staticB=0;
 for(let z=0;z<p;z++)for(let v=0;v<p;v++)for(const u of S0.N[z][v]){
   const w=zLaw[z]/S0.sz[z], w2=vLaw[v]/S0.sv[v], base=IH([h0,u,v,z],p);
   assert.equal(cvalue(base,k,p),c);
   const after=reflect(base,k,p);
   if(!after){staticB++;missing+=w;continue;}
   assert.equal(cvalue(after,k,p),c);
   const [h,, ,zz]=H(after,p);push[h]+=w;push2[h]+=w2;rawCounts[h]++;
   if(!all[h].good||!all[h].reg(zz)){gate+=w;continue;}
   buckets[h][zz]+=w;buckets2[h][zz]+=w2;
 }
 const hTV=(1-sum(push)+sum(push.map(x=>Math.abs(x-1/p))))/2;
 const states=[...rawCounts].filter(x=>x>0).length;
 const full=all.map((S,h)=>firstSecond(buckets[h],S,p)), mass=sum(full.map(sum));
 const distances=full.map((Z,h)=>sum(Z.map((v,z)=>Math.abs(v-all[h].sz[z]/total))));
 const finalTV=(1-mass+sum(distances))/2;
 const full4=all.map((S,h)=>zToV(buckets2[h],S,p)), mass4=sum(full4.map(sum));
 const distances4=full4.map((V,h)=>sum(V.map((v,i)=>Math.abs(v-all[h].sv[i]/total))));
 const finalTV4=(1-mass4+sum(distances4))/2, hTV4=(1-sum(push2)+sum(push2.map(x=>Math.abs(x-1/p))))/2;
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
 return {p,k,c,h0,z0,firstTV,hTV,finalTV,passed:mass,hTV4,finalTV4,passed4:mass4,missing,gate,staticB,states,total,histogramL2:sum(rawCounts.map(n=>n*n))};
}
const abs=a=>a<0n?-a:a;
function gcd(a,b){while(b)[a,b]=[b,a%b];return abs(a);}
function bs(xs){return xs.reduce((a,b)=>a+b,0n);}
function normalize(X,d){
 assert(d);
 if(d<0n){X=X.map(x=>-x);d=-d;}
 const g=X.reduce((z,x)=>gcd(z,x),d);
 return {x:X.map(x=>x/g),d:d/g};
}
function hh(X){return signs.map(s=>bs(X.map((x,i)=>x*BigInt(s[i]))));}
function signedC(state,k,c){
 const {x,d}=state;
 return bs(x.map(a=>a**3n))+BigInt(k)*d*d*bs(x)===c*d**3n;
}
function rr(state,k){
 const {x,d}=state;
 const A=bs(x.map((a,i)=>BigInt(U[i])*(3n*a*a+BigInt(k)*d*d)));
 const B=3n*bs(x.map((a,i)=>a*BigInt(U[i])**2n));
 assert(B);
 return normalize(x.map((a,i)=>B*a-BigInt(U[i])*A),d*B);
}
function mm(state,m,n,fix){
 const {x,d}=state, [h,u,v,z]=hh(x), a=u,b=fix==='z'?v:z,f=fix==='z'?z:v;
 const D=f*f-h*h,den=n*n*d*d-m*m*D,L=n*n*d*d+m*m*D;
 const aa=L*a+2n*m*n*d*(f*a+h*b),bb=L*b-2n*m*n*d*(h*a+f*b);
 const hv=fix==='z'?[h*den,aa,bb,z*den]:[h*den,aa,v*den,bb];
 return normalize(U.map((_,i)=>bs(hv.map((b,j)=>b*BigInt(signs[j][i])))),4n*d*den);
}
function close([a,b]){
 const sign=a<0n?-1:1, sa=abs(a).toString(), sb=b.toString(), m=18;
 return sign*Number(sa.slice(0,m))/Number(sb.slice(0,m))*10**(Math.max(0,sa.length-m)-Math.max(0,sb.length-m));
}
function real(X,k,p,perBlock){
 const x=X.map(BigInt), source={x,d:1n}, c=bs(x.map(a=>a**3n+BigInt(k)*a)), q0=rr(source,k);
 assert.deepEqual(rr(q0,k),source);
 const primeOld=BigInt(p), oldmod=primeOld**2n;
 assert.equal(c%primeOld,0n);
 let curr=q0;const depths=[];
 for(let block=0;block<2;block++){
   if(block){curr=rr(curr,k);assert(signedC(curr,k,c));}
   for(let i=0;i<perBlock;i++){
     const prev=curr,h=bs(prev.x),j=block*perBlock+i;
     curr=mm(prev,BigInt(j+1)*primeOld**5n,101n**8n,i===1?'v':'z');
     assert(signedC(curr,k,c));assert.equal(bs(curr.x)*prev.d,h*curr.d);
     assert(curr.x.some((a,i)=>a*prev.d!==prev.x[i]*curr.d));
     depths.push(Math.max(...curr.x.concat(curr.d).map(x=>abs(x).toString().length)));
   }
 }
 assert.notEqual(curr.d%primeOld,0n);
 const diff=curr.x.map((a,i)=>a-source.x[i]*curr.d);
 for(const a of diff)assert.equal(a%oldmod,0n);
 const sup=Math.max(...diff.map(a=>Math.abs(close([a,curr.d]))));
 assert(sup>0&&sup<1e-4);
 assert.notEqual(bs(curr.x),bs(source.x)*curr.d);
 return {k,p,retainedDepth:2,genuineMoves:perBlock*2,absPerturb:sup,heights:depths,c:String(c),actualRawHeightChanged:true};
}
const X=[1,3,-5,-8], sv={};
for(const k of [0,2]){
 const out=[];
 for(const p of [53,59,61,67,71,73,79,83,89,97]){
   const o=finite(X,k,p);if(o)out.push(o);if(out.length>=3)break;
 }
 assert(out.length>=2);console.log('finite surfaces',JSON.stringify(out));assert(out.some(x=>x.finalTV<0.42&&x.hTV<0.30));sv[k]=out;
}
console.log(JSON.stringify({primeFiniteRConicRConic:sv,exact:[real(X,0,29,3),real(X,2,19,3),real(X,0,29,2),real(X,2,19,2)],finiteOnly:true}));
