// Exact whole-rectangle obstruction to replacing native H',I by the across-arm switch.
const assert=require('node:assert/strict');
const p=167, q=191, C=220n, f=x=>x*x*x-111n*x;
const mod=(a,p)=>Number((a%BigInt(p)+BigInt(p))%BigInt(p));
function row(k){
 const u=BigInt(k);
 return [140n*u*u+118n*u+17n,140n*u*u+108n*u+17n,
         70n*u*u+59n*u+10n,70n*u*u+19n*u-10n];
}
const G=u=>f(u[0])-f(u[1]), Fc=u=>G(u)-f(u[2])+f(u[3]);
const inv=(u,p)=>{for(let i=1;i<p;i++)if(u*i%p===1)return i;throw Error('not a unit');};
const vmod=(x,p)=>x.map(t=>mod(t,p));
function pow(u,m,p){let z=1;for(;m;m=Math.floor(m/2),u=u*u%p)if(m%2)z=z*u%p;return z}
function logs(p){for(let g=2;g<p;g++){const d=new Map;for(let j=0,u=1;j<p-1;j++,u=u*g%p)d.set(u,j);if(d.size===p-1)return d;}throw Error('generator');}
const crt=(a,b)=>{for(let z=a;z<p*q;z+=p)if(z%q===b)return z;throw Error('CRT');};
function ports(E,F){
 const [x,y,X,Y]=E,[u,v,U,V]=F, a=x-u,b=y-v,c=X-U,d=Y-V,
       j=x-y,r=X-Y,k=u-v,s=U-V;
 return {Hn:(f(x)-f(X)-f(u)+f(U))*(a*b-c*d), Hd:(a-c)*(b-d),
         I:Fc(E)*(j-r)*k*s*(k-s)*(j*k-r*s)};
}
function H(e,p){return mod(e.Hn,p)*inv(mod(e.Hd,p),p)%p}
function noCot(x,p){
 let reds=x.map(u=>Math.min(mod(u,p),mod(-u,p)));
 assert(!reds.includes(0));assert.equal(new Set(reds).size,x.length);
}
const aa=[28,119,138,148], bb=[8,71,121,146], T=aa.map((a,i)=>crt(a,bb[i])),
      S=T.map(row), all=S.flat(), g=S.map(G);
assert_equal_private_rows();
function assert_equal_private_rows(){
 assert.equal(new Set(all.map(String)).size,16);assert.equal(new Set(g.map(String)).size,4);
 for(const r of S)assert.equal(Fc(r),C);
 for(const prime of [p,q]){
  noCot(all,prime);noCot(all.map(f),prime);
  assert.equal(new Set(vmod(g,prime)).size,1);
 }
}
const order=[[0,2],[1,2],[1,3],[0,3]], sign=[1,-1,1,-1], out=[];
for(const [i,j] of order){
 const E=S[i],F=S[j], L=G(E)-G(F);assert(L!==0n);assert.equal(L%BigInt(p*q),0n);
 const O=ports(E,F), A=[E[0],F[0],E[1],F[1]], B=[E[2],F[2],E[3],F[3]], W=ports(A,B);
 assert.equal(Fc(A),L);assert.equal(Fc(B),L);assert.equal(W.I%L,0n);
 const [a,b,c,d]=E.map((x,k)=>x-F[k]);
 const J=W.I/L;assert.equal(J,(a*c-b*d)*(a-b)*(c-d)*c*d);
 const v=E[0]-E[2],w=E[1]-E[3],u=F[0]-F[2],z=F[1]-F[3];
 assert.equal(W.Hn,C*(v*u-w*z));assert.equal(W.Hd,(v-w)*(u-z));
 assert.equal(2n*(v*u-w*z),(v+w)*(u-z)+(u+z)*(v-w));
 for(const prime of [p,q]){
  assert(H(O,prime));assert(mod(O.I,prime));assert(mod(J,prime));assert.equal(mod(W.I,prime),0);
 }
 out.push({op:H(O,p),sp:H(W,p),ip:mod(O.I,p),jp:mod(J,p),oq:H(O,q),iq:mod(O.I,q)});
}
const curl=(k,p)=>mod(BigInt(out.reduce((v,x,i)=>v+sign[i]*x[k],0)),p);
const h0=curl('op',p),hs=curl('sp',p);
assert.equal(h0,16);assert.equal(hs,0);
const quad=out.reduce((v,o)=>v*pow(o.ip*o.jp%p,(p-1)/2,p)%p,1);
assert.equal(quad,p-1);
// For ANY nonprincipal original additive frequency, no tame quotient can
// offset the old additive curl; the two roots of unity have coprime orders.
for(let a=1;a<p;a++)assert((a*h0)%p);
const log=logs(q);let old;
for(let a=1;a<q&&!old;a++)for(let b=1;b<q-1&&!old;b++){
 if((q-1)%2===0&&b%2===0||b%5===0||b%19===0)continue;
 const theta=out.reduce((u,x,i)=>u+sign[i]*(a*x.oq/q+b*log.get(x.iq)/(q-1)),0);
 const re=Math.cos(2*Math.PI*theta);if(re>0.01)old={a,b,re};
}
assert(old);
console.log(JSON.stringify({p,q,T,scoreResidues:[mod(g[0],p),mod(g[0],q)],h0,hs,quad,old,out}));
