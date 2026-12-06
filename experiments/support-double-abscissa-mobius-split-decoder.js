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

const sqr=x=>rmul(x,x),FF=x=>rsub(rmul(x,sqr(x)),x);
const L2=x=>rdiv(sqr(radd(sqr(x),rf(1))),rmul(rf(4),FF(x)));
const mu=(d,x)=>rdiv(rsub(rmul(d,x),rf(1)),radd(x,d));
const muInv=(d,x)=>{const a=rsub(d,x);if(!a[0])return null;return rdiv(radd(rmul(d,x),rf(1)),a);};
const B=[rf(0),rf(1),rf(-1)],key=x=>x?x.map(String).join("/"):"inf";
const pairs=[[0,1],[0,2],[1,2]],one=rf(1);
function select(d){
 const set=B.map(x=>muInv(d,x));
 for(const [a,b] of pairs)for(const [c,e] of pairs){
  if(new Set([B[a],B[b],set[c],set[e]].map(key)).size===4)return [B[a],B[b],B[c],B[e],set[c],set[e]];
 }
 throw Error("no disjoint branch pairs");
}
const stats={ratios:0,cubics:0,quartics:0,permute:0,special:0};
for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)for(let u=1;u<=4;u++)for(let v=1;v<=4;v++){
 if(x===0||Math.abs(x)===u||y===0||Math.abs(y)===v)continue;
 const a=rf(x,u),b=rf(y,v),X=L2(a),Y=L2(b);if(same(X,Y))continue;
 const D=rdiv(radd(rmul(X,Y),one),rsub(X,Y));
 const [e1,e2,c1,c2,t1,t2]=select(D);
 const denA=rmul(rf(4),FF(a)),denB=rmul(rf(4),FF(b));
 const root=(x,e)=>{const q=rsub(sqr(x),one);return e[0]===0n?radd(sqr(x),one):e[0]===1n?rsub(q,rmul(rf(2),x)):radd(q,rmul(rf(2),x));};
 const lhs=rmul(rmul(rsub(X,e1),rsub(X,e2)),rmul(rsub(Y,c1),rsub(Y,c2)));
 const expected=rdiv(rmul(rmul(root(a,e1),root(a,e2)),rmul(root(b,c1),root(b,c2))),rmul(denA,denB));
 assert.ok(same(lhs,sqr(expected))); assert.ok(same(mu(D,X),Y));
 if(!t1||!t2)stats.cubics++;else stats.quartics++;
 const tau=rdiv(rsub(one,X),radd(rmul(rf(3),X),one));if(tau[1]){
  const v=rdiv(rmul(tau,radd(tau,one)),rmul(rsub(X,one),radd(X,one)));assert.ok(same(rmul(v,sqr(radd(rmul(rf(3),X),one))),rf(-2)));stats.permute++;
 }
 stats.ratios++;
}
for(const z of [rf(0),rf(1),rf(-1),rf(1,2),rf(-1,2)]){
 const [...w]=select(z);assert.equal(new Set([w[0],w[1],w[4],w[5]].map(key)).size,4);stats.special++;
}
console.log(JSON.stringify(stats));
