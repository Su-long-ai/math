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
const X=qMul(rf(E.N,E.s),2),Y=qMul(rf(F.N,F.s),2),[a,b]=X,[c,d]=Y,S=b*d*E.s,U=a*d*E.s,V=b*c*E.s;
assert.ok(S&&U&&V);const forms=(t)=>aK(U,V,S,t);
const lf=(d,sign)=>U*V+S*S-BigInt(sign)*d*S*(U-V);
const WX=qMul(X,2),WY=qMul(Y,2);
const phi=(W,t,u)=>{const [a,b]=W;return (t-u)**2n*a*a-2n*(t+u)*(t*u-1n)*a*b+(t*u+1n)**2n*b*b;};
const info=[];
for(let p=19;p<139;p++)if(prime(p)){
 const pp=BigInt(p),{mod,inv}=fa(p);if(!mod(S)||[WX,WY].some(w=>!mod(w[1])||!mod(w[0])||md(mod(w[0])**2-mod(w[1])**2,p)===0))continue;
 const x=md(mod(U)*inv(mod(S)),p),y=md(mod(V)*inv(mod(S)),p);if(x===y||!x||!y||md(x*x-1,p)===0||md(y*y-1,p)===0||md(x*y+1,p)===0)continue;
 const Z=md((x*y+1)*inv(x-y),p), roots=Array.from({length:p},(_,i)=>i).filter(t=>mod(forms(BigInt(t)))===0);
 const sq=new Set(Array.from({length:p},(_,i)=>md(i*i,p))),el=x=>sq.has(md(x*x*x-x,p))?1:-1;
 if(roots.length===2&&roots.every(t=>t&&md(t*t-1,p)!==0)){
  assert.ok(roots.every(t=>(sq.has(t)?1:-1)===el(x)));
  assert.equal(md(roots[0]*roots[1],p),md(Z*Z,p));
 }
 info.push({p,Z,x,y,sq,pos:el(x),roots});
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
  if(slot>0&&[WX,WY].some(W=>phi(W,BigInt(q*aa*aa),BigInt(q*bb*bb))%BigInt(p)===0n))continue;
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
const difference=B*B*g[0]-A*A*g[1];
assert.ok(g[0]%19n&&g[1]%19n&&difference%19n);
for(const z of slots){
 assert.equal(JSON.stringify(mapv(z.p,sigma,A,B)),JSON.stringify(targets[z.slot]));
 for(const W of [WX,WY]) assert.equal(phi(W,t,u)%BigInt(z.p)===0n,z.slot===0);
 if(z.slot===3||z.slot===4){const p=BigInt(z.p),v=B*B*g[0]-A*A*g[1];assert.equal(v%p,0n);assert.ok(v%(p*p)!==0n&& (t-u)%p!==0n);}
}
console.log(JSON.stringify({s:String(E.s),oldRows:[E.raw,F.raw].map(z=>z.map(String)),slots:[Qx,...extras.map(z=>z.p)],sigma:String(sigma),A:String(A),B:String(B),p2flags:slots.map(z=>targets[z.slot])}));

const AA=9n,BB=16n,H=220,early=[2n,3n], candidates=new Map;
const radOut=(x)=>{if(x<0n)x=-x;let z=1n;
 for(const p of early)while(x%p===0n)x/=p;
 for(let p=2n;p*p<=x;p++)if(x%p===0n){z*=p;while(x%p===0n)x/=p;}
 return z*x;};
let checked=0,below=0;
for(let i=-30n;i<=30n;i++)for(let j=1n;j<=30n;j++){
 if(i===0n||gcd(i,j)!==1n)continue;const vals=[i,j,BB*i-AA*j];if(!vals[2])continue;
 const rs=vals.map(radOut),out=rs[0]*rs[1]*rs[2];
 assert.equal(gcd(rs[0],rs[1]),1n);assert.equal(gcd(rs[0],rs[2]),1n);assert.equal(gcd(rs[1],rs[2]),1n);
 checked++;if(out>BigInt(H))continue;below++;
 const ord=[0,1,2].sort((a,b)=>Number(rs[a]-rs[b])),[a,b]=ord;
 assert.ok((rs[a]*rs[b])**3n<=BigInt(H)**2n);
 const forms=[[1n,0n],[0n,1n],[BB,-AA]],D=forms[a][0]*forms[b][1]-forms[a][1]*forms[b][0];
 const I=(vals[a]*forms[b][1]-vals[b]*forms[a][1])/D,J=(forms[a][0]*vals[b]-forms[b][0]*vals[a])/D;
 assert.equal(I,i);assert.equal(J,j);
}
console.log(JSON.stringify({radicalRows:checked,radicalAccepted:below}));

const p=19,m=BigInt(p),pp=m*m;
const modp=(x,p)=>((x%p)+p)%p, invX=(x,p)=>{let a=modp(x,p),b=p,c=1n,d=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[c,d]=[d,c-q*d];}assert.equal(a,1n);return modp(c,p);};
const X0=modp(U*invX(S,m),m),Y0=modp(V*invX(S,m),m);
let joint0=null,chartLive=0;
const qmap=(a,b)=>{const x=X0+m*BigInt(a),y=Y0+m*BigInt(b);
 const qa=aK(x,y,1n,t),qb=aK(x,y,1n,u),la=x*y+1n-D*(x-y);
 for(const z of [qa,qb,la])assert.equal(z%m,0n);
 return [qa/m,qb/m,la/m].map(z=>modp(z,m));};
for(let a=0;a<p;a++)for(let b=0;b<p;b++){
 const [v,w,z]=qmap(a,b);
 if(!v&&!w){assert.equal(joint0,null);assert.equal(z,0n);joint0=[a,b];}
 if(v&&w&&z)chartLive++;
}
assert.ok(joint0);const [er,fr]=joint0,q0=qmap(0,0);
assert.ok(modp(qmap(1,0)[2]-q0[2],m)&&modp(qmap(0,1)[2]-q0[2],m));
const phiLevel=x=>{const X=rf((x*x+1n)**2n,4n*x*(x*x-1n));assert.ok(X[1]%m);return modp(phi(X,t,u),pp);};
for(let a=0;a<p;a++)for(const [x,h] of [[X0,er],[Y0,fr]]){assert.equal(phiLevel(x+m*BigInt(a))===0n,a===h);}
console.log(JSON.stringify({earlyShiftedZero:joint0,threeUnitChart:chartLive}));

const oldModulus=slots.reduce((u,z)=>u*BigInt(z.p*z.p),1n),earlyM=U*V+S*S,earlyW=S*(U-V),abs=x=>x<0n?-x:x;
const sigmaPadded=sigma+(2n*abs(earlyM)+1n)*oldModulus,dPadded=sigmaPadded*A*B;
assert.ok(dPadded>2n*abs(earlyM));
for(const value of [earlyM-dPadded*earlyW,earlyM+dPadded*earlyW]){
 const folded=(value%dPadded+dPadded)%dPadded;
 const r0=2n*folded>dPadded?folded-dPadded:folded;
 assert.equal(r0,earlyM);
 assert.equal(abs((value-r0)/dPadded),abs(earlyW));
 const diff=earlyW/S,prod=earlyM-S*S;
 assert.equal(diff,U-V);assert.equal(prod,U*V);
}
for(const z of slots)assert.equal(JSON.stringify(mapv(z.p,sigmaPadded,A,B)),JSON.stringify(targets[z.slot]));
console.log(JSON.stringify({paddedDigitBound:true,retainedExactFlags:slots.length}));
