#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),md=(a,p)=>((a%p)+p)%p;
const prime=(n)=>n>1&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).every(z=>n%z);
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function rf(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n)[a,b]=[-a,-b];let g=gcd(a,b);assert.ok(b);return [a/g,b/g];}
const radd=([a,b],[c,d])=>rf(a*d+b*c,b*d),rsub=([a,b],[c,d])=>rf(a*d-b*c,b*d),rdiv=([a,b],[c,d])=>rf(a*d,b*c),rmul=([a,b],[c,d])=>rf(a*c,b*d);
const same=(A,B)=>A[0]===B[0]&&A[1]===B[1];
const fa=(p)=>{const I=Array(p).fill(0);I[1]=1;for(let i=2;i<p;i++)I[i]=md(-Math.floor(p/i)*I[p%i],p);
 return {inv:(x)=>{assert.ok(md(x,p));return I[md(x,p)];},mod:(x)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))};};
function ffModel(p,d){
 const {inv}=fa(p),add=(P,Q)=>{if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;
  if(x===z&&md(y+w,p)===0)return null;
  const m=x===z?md((3*x*x-1)*inv(2*d*y),p):md((w-y)*inv(z-x),p);
  const t=md(d*m*m-x-z,p);return [t,md(m*(x-t)-y,p)];};
 return {add,points:[null,...Array.from({length:p},(_,x)=>Array.from({length:p},(_,y)=>[x,y])).flat().filter(([x,y])=>md(d*y*y-x*x*x+x,p)===0)]};
}
function qAdd(P,Q,d){
 if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;
 if(same(x,z)&&radd(y,w)[0]===0n)return null;
 const m=same(x,z)?rdiv(rsub(rmul(rf(3),rmul(x,x)),rf(1)),rmul(rf(2),rmul(d,y))):rdiv(rsub(w,y),rsub(z,x));
 const t=rsub(rsub(rmul(d,rmul(m,m)),x),z);return [t,rsub(rmul(m,rsub(x,t)),y)];
}
function mul(P,j,add){let R=null;while(j){if(j&1)R=add(R,P);P=add(P,P);j>>=1;}return R;}
function qMul(X,j){const d=rsub(rmul(X,rmul(X,X)),X);return mul([X,rf(1)],j,(A,B)=>qAdd(A,B,d))?.[0]??null;}
function arm(r,k,t){r=BigInt(r);k=BigInt(k);t=BigInt(t);const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=v-3n*k**3n*t;
 const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};}
function aK(x,y,s,t){return s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n;}

function crt(cons){
 let x=0n,m=1n;for(const [z,q] of cons){let a=((m%q)+q)%q,b=q,c=1n,d=0n;
  while(b){const u=a/b;[a,b]=[b,a-u*b];[c,d]=[d,c-u*d];}assert.equal(a,1n);
  let v=(((z-x)*c)%q+q)%q;x+=m*v;m*=q;
 }return [x,m];
}
const E=arm(16,1,113),F=arm(1,2,187);assert.equal(E.s,F.s);assert.equal(new Set([...E.raw,...F.raw]).size,8);
const X=rf(E.N,E.s),Y=rf(F.N,F.s),S=E.s,U=E.N,V=F.N;
assert.ok(S&&U&&V);const forms=(t)=>aK(U,V,S,t);
const lf=(d,sign)=>U*V+S*S-BigInt(sign)*d*S*(U-V);
const info=[];let signDiff=0;
for(let p=19;p<139;p++)if(prime(p)){
 const pp=BigInt(p),{mod,inv}=fa(p);if(!mod(S))continue;
 const x=md(mod(U)*inv(mod(S)),p),y=md(mod(V)*inv(mod(S)),p);if(x===y||!x||!y||md(x*x-1,p)===0||md(y*y-1,p)===0||md(x*y+1,p)===0)continue;
 const Z=md((x*y+1)*inv(x-y),p), roots=Array.from({length:p},(_,i)=>i).filter(t=>mod(forms(BigInt(t)))===0);
 const sq=new Set(Array.from({length:p},(_,i)=>md(i*i,p))),el=x=>sq.has(md(x*x*x-x,p))?1:-1;
 if(roots.length===2&&roots.every(t=>t&&md(t*t-1,p)!==0)){
  assert.equal(sq.has(roots[0]),sq.has(roots[1]));if((sq.has(roots[0])?1:-1)!==el(x))signDiff++;
  assert.equal(md(roots[0]*roots[1],p),md(Z*Z,p));
 }
 info.push({p,Z,x,y,sq,pos:sq.has(roots[0])?1:-1,roots});
}
function mapv(p,sig,A,B){
 sig=BigInt(sig);A=BigInt(A);B=BigInt(B);const M=BigInt(p),D=sig*A*B,T=sig*A*A,W=sig*B*B;
 const flag=z=>z%M!==0n?0:z%(M*M)!==0n?1:2;
 return [flag(forms(T)),flag(forms(W)),flag(lf(D,1)),flag(lf(D,-1))];
}
const targets=[[1,1,1,0],[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const used=new Set,slots=[];
for(let slot=0;slot<5;slot++){
 let result;
 for(const {p,Z,sq,pos,roots} of info){
  if(used.has(p))continue;
  const inv=fa(p).inv;
  if(slot<=2&&!(roots.length===2&&roots.every(t=>t&&md(t*t-1,p)!==0)))continue;
  const q=slot<3?Array.from({length:p-1},(_,j)=>j+1).find(j=>(sq.has(j)?1:-1)===pos):1;
  let aa,bb;
  if(slot===0||slot===1){
   aa=Array.from({length:p-1},(_,j)=>j+1).find(a=>md(q*a*a,p)===roots[0]);
   if(slot===0)bb=md(Z*inv(q*aa),p);else bb=Array.from({length:p-1},(_,j)=>j+1).find(b=>!roots.includes(md(q*b*b,p)));
  }
  if(slot===2){
   bb=Array.from({length:p-1},(_,j)=>j+1).find(b=>md(q*b*b,p)===roots[0]);
   aa=Array.from({length:p-1},(_,j)=>j+1).find(a=>!roots.includes(md(q*a*a,p)));
  }
  if(slot>2){
   for(let a=1;a<p;a++){
    let b=md((slot===3?Z:-Z)*inv(q*a),p);
    if(b&&md(a*a-b*b,p)!==0&&!roots.includes(md(q*a*a,p))&&!roots.includes(md(q*b*b,p))){aa=a;bb=b;break;}
   }
  }
  if(!aa||!bb)continue;
  for(let j=0;j<p&&!result;j++)for(let k=0;k<p&&!result;k++){
   const a=aa+j*p,b=bb+k*p;
   if(JSON.stringify(mapv(p,q,a,b))===JSON.stringify(targets[slot]))result={p,q,a,b,slot,Z};
  }
  if(result)break;
 }
 assert.ok(result);used.add(result.p);slots.push(result);
}
const [sigma,A,B]=["q","a","b"].map(k=>{const [x,m]=crt(slots.map(z=>[BigInt(z[k]),BigInt(z.p*z.p)]));return x+2n*m;});
const t=sigma*A*A,u=sigma*B*B,D=sigma*A*B;assert.equal(t*u,D*D);assert.ok(t!==u);
const g=rf(forms(t),forms(u));assert.ok(g[0]&&g[1]&&lf(D,1)&&lf(D,-1));
assert.equal(u*forms(t)-t*forms(u),(u-t)*lf(D,1)*lf(D,-1));
const {Qx,extras}={Qx:slots[0].p,extras:slots.slice(1)};
for(const z of slots){
 assert.equal(JSON.stringify(mapv(z.p,sigma,A,B)),JSON.stringify(targets[z.slot]));
 if(z.slot===3||z.slot===4){const p=BigInt(z.p),v=B*B*g[0]-A*A*g[1];assert.equal(v%p,0n);assert.ok(v%(p*p)!==0n&& (t-u)%p!==0n);}
}
console.log(JSON.stringify({s:String(E.s),oldRows:[E.raw,F.raw].map(z=>z.map(String)),slots:[Qx,...extras.map(z=>z.p)],sigma:String(sigma),A:String(A),B:String(B),p2flags:slots.map(z=>targets[z.slot]),rootSignDiffersFromTwist:signDiff}));

{const pp=787n;const z=rf(U*V+S*S,S*(U-V));assert.ok((U-V)%pp===0n&&S%pp!==0n&&(U*U+S*S)%pp!==0n&&z[1]%pp===0n&&z[0]%pp!==0n);assert.ok(forms(2n)%pp!==0n&&forms(3n)%pp!==0n);assert.ok([forms(t),forms(u),lf(D,1),lf(D,-1)].every(w=>w%pp!==0n));console.log(JSON.stringify({R5:Number(pp),literalDenominator:String(z[1]),actualPlainKFound:[2n,3n].map(v=>String(forms(v)%pp))}));}
const pMb=(z,m)=>((z%m)+m)%m;
function pinv(z,m){let [a,b,c,d]=[m,pMb(z,m),0n,1n];while(b){let k=a/b;[a,b]=[b,a-k*b];[c,d]=[d,c-k*d];}assert.equal(a,1n);return pMb(c,m);}
let branches=0,digits=0;
for (const p0 of [19,31,37,43,53,61,67]){
 const p=BigInt(p0),pf=p**3n;
 if(S%p===0n||(U-V)%p===0n||(U*V+S*S)%p===0n)continue;
 const rr=Array.from({length:p0-1},(_,i)=>BigInt(i+1)).filter(r=>forms(r)%p===0n);
 if(rr.length!==2)continue;
 function lifts(r,h){for(let j=1;j<h;j++){const g=p**BigInt(j);const ok=Array.from({length:p0},(_,a)=>r+BigInt(a)*g).filter(r=>forms(r)%(p*g)===0n);assert.equal(ok.length,1);r=ok[0];}return r;}
 for(const a of [2,3]){
  const modulus=p**BigInt(a),low=modulus/p,dr=pMb((U*V+S*S)*pinv(S*(U-V),modulus),modulus);
  for(const r0 of rr){
   const rt=lifts(r0,a),ru=pMb(dr*dr*pinv(rt,modulus),modulus);
   assert.ok(forms(rt)%modulus===0n&&forms(ru)%modulus===0n&&lf(dr,1)%modulus===0n);
   const L=(i,j)=>{const t=rt+low*BigInt(i),d=dr+low*BigInt(j),u=pMb(d*d*pinv(t,modulus),modulus);
    const prev=[forms(t),forms(u),lf(d,1)];assert.ok(prev.every(x=>x%low===0n));return prev.map(x=>Number(pMb(x/low,p)));};
   const m=L(1,0),n=L(0,1);
   for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)assert.ok(md(m[i]*n[j]-m[j]*n[i],p0)!==0);
   const k=[m[1]*n[2]-m[2]*n[1],m[2]*n[0]-m[0]*n[2],m[0]*n[1]-m[1]*n[0]].map(x=>md(x,p0));
   for(const lamb of [[0,0,0],[1,1,1],[1,2,3],k]){
    let out=[0,0];
    for(let i=0;i<p0;i++)for(let j=0;j<p0;j++){
     const ll=L(i,j);
     assert.equal(JSON.stringify(ll),JSON.stringify(m.map((v,h)=>md(i*v+j*n[h],p0))));
     const v=ll.map(x=>x?-1:p0-1).reduce((a,b)=>a*b,1),b=ll.reduce((x,y,r)=>x+y*lamb[r],0);
     out[0]+=v*Math.cos(2*Math.PI*md(b,p0)/p0);out[1]+=v*Math.sin(2*Math.PI*md(b,p0)/p0);
     digits++;
    }
    const cut=new Set(lamb.map((y,j)=>Number(pMb(BigInt(y)*pinv(BigInt(k[j]),p),p)))).size;
    assert.ok(Math.abs(out[0]-(p0-cut)*p0*p0)<1e-6&&Math.abs(out[1])<1e-6);
   }
   branches++;
  }
 }
}
console.log(JSON.stringify({trueHenselBranchesP2P3:branches,topDigitWeights:digits}));
