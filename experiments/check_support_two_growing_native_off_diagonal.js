"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q, f=x=>x**3;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-c,b-d],
  conj=([a,b])=>[a,-b],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],
  scale=([a,b],c)=>[a*c,b*c];
const dist=([a,b])=>Math.hypot(a,b);
const e=(z,q)=>[Math.cos(2*Math.PI*mod(z,q)/q),Math.sin(2*Math.PI*mod(z,q)/q)];
function table(q){const a=new Int8Array(q);a.fill(-1);a[0]=0;for(let i=1;i<q;i++)a[i*i%q]=1;return a;}
function K(q,c,z,L){return scale(e(c*z,q),L[mod(z,q)]);}
function local(q,a,b,base){
 a=mod(a,q);b=mod(b,q);
 assert(a&&b,"native cross score units");
 const d=mod(a-b,q),L=table(q);
 const tau=d===0?1:-1/(q-1);
 const gauss=Array.from({length:q},(_,z)=>K(q,1,z,L)).reduce(add,[0,0]);
 const kh0=h=>scale(gauss,L[mod(-h,q)]/q);
 const P=(B,a,b)=>B.reduce((v,z)=>sub(v,scale(e(z*(a-b),q),1/q)),[a===b?1:0,0]);
 const hp0=(B,a)=>B.reduce((w,h)=>sub(w,mul(kh0(h),e(h*a,q))),[L[a],0]);
 let avg=[0,0],check=[0,0];
 for(let beta=1;beta<q;beta++){
  const B=[...new Set([...base,beta])];
  const projectedCov=sub(scale(sub(P(B,a,b),mul(P(B,a,0),conj(P(B,b,0)))),q/(q-1)),
    scale(mul(hp0(B,a),conj(hp0(B,b))),1/(q-1)));
  avg=add(avg,mul(projectedCov,e(-beta*d,q)));
  if(q<=11)for(let c=1;c<q;c++){
   const hf=h=>Array.from({length:q},(_,z)=>mul(K(q,c,z,L),e(-h*z,q))).reduce(add,[0,0]).map(x=>x/q);
   const hp=(z)=>B.reduce((w,h)=>sub(w,mul(hf(h),e(h*z,q))),K(q,c,z,L));
   for(let Z=1;Z<q;Z++){
    const term=mul(mul(hp(a),conj(hp(b))),mul(e(-beta*d,q),sub(e(Z*d,q),[1,0])));
    check=add(check,term);
   }
  }
 }
 const model=scale(avg,(tau-1)/(q-1));
 if(q<=11)assert(dist(sub(scale(check,1/(q-1)**3),model))<1e-10,"direct primitive beta/C/Z equality");
 if(d===0)assert(dist(model)<1e-12,"zero diagonal exactly annihilated");
 else{
  const main=q/(q-1)**2;
  const eps=((base.length+1)**2/(q*q)+1/q**1.5);
  assert(dist(sub(model,[main,0]))<5*eps,"off diagonal residue-uniform scale");
  assert(model[0]>0,"positive strict actual off-diagonal");
 }
 return model;
}
const E=[79,250,1234,712],F=[23,635,2333,2252],roots=[...E,...F];
const U=11*56731,V=17*53,UV=U*V;
const S=([,y,u])=>f(y)+f(u);
const t=([x,y,u,v])=>f(x)+f(v)-f(y)-f(u);
const d=S(E)-S(F),T=t(E);
assert(T===t(F)&&T===-1533268737&&d===-11059602008,"exact eight-root score rectangle");
assert(U>roots.length&&V>roots.length&&T%U===0&&d%V===0&&gcd(U,d)===1&&gcd(V,T)===1,"two actual independent over-root-count and fully anti-aliased axes");
assert(new Set(roots).size===8,"complete true private roots");
const sums=roots.flatMap(x=>roots.map(y=>f(x)+f(y)));
for(const s of [S(E),S(E)+T,S(F),S(F)+T])
 assert(sums.every(x=>x===s||(x-s)%UV!==0),"actual unique binary CRT corner");
const a=f(E[2])-f(F[1]),b=f(F[2])-f(E[1]);
assert(a-b===d,"true cross-leg difference");
const old1=local(11,a,b,[0]),old2=local(56731,a,b,[0,2,5,7]);
const V1=local(17,a,b,[0]),V2=local(53,a,b,[0]);
assert(V1[0]===0&&V2[0]===0,"on alternative bank diagonal the contrast is identically zero");
const oldBoth=mul(old1,old2);
assert(oldBoth[0]>0&&dist(sub(oldBoth,[1/U,0]))<0.8/U,"joint old-axis inverse conductor scale");
const worlds=new Map();for(const s of sums)worlds.set(s,(worlds.get(s)||0)+1);
let all=0,byU=0,byUV=0;
for(const [s,w] of worlds)for(const [r,z] of worlds)for(const [v,g] of worlds){
 const t0=r-s,d0=s-v,ww=w*z*g*(worlds.get(v+t0)||0);
 all+=ww;if(t0%U===0){byU+=ww;if(d0%V===0)byUV+=ww;}
}
assert(byU*U>=all&&byUV*V>=byU,"both true positive projections before discarding exact zero levels");
console.log("Two native products and strict tracked-beta physical off-diagonal result:",
 JSON.stringify({U,V,T,d,old1,old2,oldBoth,worlds:worlds.size,all,byU,byUV}));
