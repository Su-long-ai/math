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

const padd=(a,b)=>{const r=Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));while(r.length>1&&!r.at(-1))r.pop();return r;};
const pscale=(a,z)=>a.map(y=>y*z);
const pmul=(a,b)=>{let r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r;};
const peval=(a,x)=>a.reduceRight((r,z)=>r*x+z,0n);
const resultant=(Af,Ag)=>{
 const f=[...Af].reverse(),g=[...Ag].reverse(),a=f.length-1,b=g.length-1,n=a+b,mat=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<b?(f[j-i]||0n):(g[j-(i-b)]||0n)));
 let den=1n,sign=1n;
 for(let k=0;k<n-1;k++){let t=k;while(t<n&&!mat[t][k])t++;if(t===n)return 0n;if(t!==k){[mat[k],mat[t]]=[mat[t],mat[k]];sign=-sign;}
  const q=mat[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){const z=mat[i][j]*q-mat[i][k]*mat[k][j];assert.equal(z%den,0n);mat[i][j]=z/den;}
  for(let i=k+1;i<n;i++)mat[i][k]=0n;den=q;
 }
 return sign*mat[n-1][n-1];
};
const [v1,v4,v2,v3]=E.raw,h=v1-v2,H=v1*v1+v1*v2+v2*v2;
const Fs=[h*H-v3**3n,0n,0n,1n],FN=[v3*H-h*v3*v3,-H-h*v3,-h];
assert.equal(peval(Fs,v4),E.s);assert.equal(peval(FN,v4),E.N);const basic=resultant(Fs,FN);assert.ok(basic);
let required=[];
for(const d of [sigma*A*B,-sigma*A*B]){
 const a=padd(pscale(FN,d),pscale(Fs,-1n)),b=padd(FN,pscale(Fs,d));
 const val=F.N*peval(b,v4)-peval(Fs,v4)*peval(a,v4),R=resultant(b,padd(pmul(Fs,a),[val]));
 assert.ok(R);assert.equal(R%peval(b,v4),0n);required.push(String(val).length);
}
const zz=rf(E.N*F.N+E.s*E.s,E.s*(E.N-F.N)),aZ=padd(pscale(FN,zz[0]),pscale(Fs,-zz[1])),bZ=padd(pscale(FN,zz[1]),pscale(Fs,zz[0]));
const R=resultant(bZ,pmul(Fs,aZ));assert.ok(R&&peval(bZ,v4));assert.equal(R%peval(bZ,v4),0n);
let exceptional=0,primeInheritance=0;
for(let i=1;i<15;i++){
 const v=BigInt(i)*123457n,r=rf(-peval(FN,v),peval(Fs,v));
 const a=padd(pscale(FN,r[0]),pscale(Fs,-r[1])),b=padd(pscale(FN,r[1]),pscale(Fs,r[0]));
 assert.equal(peval(b,v),0n);
 const val=-peval(Fs,v)*peval(a,v),R=resultant(b,padd(pmul(Fs,a),[val]));
 assert.equal(R,0n);exceptional++;
 for(let p=5;p<179;p++)if(prime(p)){
  const pp=BigInt(p);if(val%pp!==0n||r[0]%pp===0n||r[1]%pp===0n||(r[0]**2n+r[1]**2n)%pp===0n)continue;
  assert.equal(basic%pp,0n);primeInheritance++;
 }
}
console.log(JSON.stringify({ordinaryReceivers:required,exceptional,primeInheritance,earlyResultantDigits:String(basic).length}));
