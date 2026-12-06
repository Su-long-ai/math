"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
const frac=(a,b=1n)=>{assert(b!==0n,"division");if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];};
const mul=([a,b],[c,d])=>frac(a*c,b*d),div=([a,b],[c,d])=>frac(a*d,b*c);
const sqr=n=>{if(n<0n)return false;let a=0n,b=n+1n;while(b-a>1n){const m=(a+b)/2n;if(m*m<=n)a=m;else b=m;}return a*a===n;};
const f=x=>x*x*x,tr=([x,y,u,v])=>[x,u,y,v];
const t=([x,y,u,v])=>f(x)+f(v)-f(y)-f(u);
const labels=([x,y,u,v])=>[x-y,u-v,f(x)-f(y),f(y)+f(u)];
const Q=(a,b)=>a*a+a*b+b*b;
const phi=(x,y,u,v)=>frac((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),
 (u-x)*Q(v,y)-(v-y)*Q(u,x));
function compound(E,F){
 const rows=[E,tr(F)];
 const X=(i,j,k)=>rows[k][i+2*j];
 const face=(a,b,c,h)=>{
  const get=(i,j)=>{const z=[0,0,0];z[a]=i;z[b]=j;z[c]=h;return X(...z);};
  return phi(get(0,0),get(1,0),get(0,1),get(1,1));
 };
 let V=frac(1n);
 for(const [a,b,c] of [[0,1,2],[1,2,0],[2,0,1]])for(const h of [0,1])
  V=mul(V,div(face(a,c,b,h),face(a,b,c,h)));
 const s=(...z)=>f(X(...z));
 const J=(s(1,1,0)-s(1,0,0))*(s(1,1,0)-s(0,1,0))*
  (s(1,0,1)-s(0,0,1))*(s(0,1,1)-s(0,0,1));
 return div(V,frac(J));
}
function inv(a,p){for(let b=1n;b<p;b++)if(mod(a*b,p)===1n)return b;throw Error("nonunit");}
function leg([a,b],p){
 assert(a*b!==0n,"zero local character");
 while(a%p===0n)a/=p;
 while(b%p===0n)b/=p;
 const v=mod(a*inv(b,p),p);
 for(let i=1n;i<p;i++)if(i*i%p===v)return 1;
 return -1;
}
function edge(E,F,P,R,D,lam,weight){
 const [j,k,g,S]=labels(E),[r,s,G,S1]=labels(tr(F));
 const [a,b,c,d]=F, C=(f(c)-f(E[1]))*(f(b)-f(E[2]));
 const V=compound(E,F), a2=div(V,frac(C));
 assert(a2[0]>0n&&sqr(a2[0])&&sqr(a2[1]),"literal squareclass");
 const chi=P.reduce((out,p)=>{
  assert([j-r,k-s,g-G,C].every(x=>x%p!==0n),"unit");
  assert(leg(V,p)===leg(frac(C),p),"local-unit compound");
  if(mod(S-S1,p)===0n)assert(leg(V,p)===-1,"score match sign");
  return -leg(V,p)*out;
 },1);
 const [hn,hd]=frac((g-G)*(j*k-r*s),(j-r)*(k-s));
 const [h,c0,u]=[mod(j-k-r+s,R),mod(g-G-lam*(j-r),R),mod(S-S1,D)];
 const hz=mod(hn*inv(hd,R)-lam*(k+r),R);
 if(h===0n && c0===0n && u===0n)assert(hz===0n&&chi===1,"coherent centered term");
 return [Number(h),Number(c0),Number(u),Number(hz),chi,weight];
}
function modes(rows,weights,P,R,D,lambda,t0){
 assert(R>1n&&D%R===0n,"subproduct");
 const pairs=[];
 for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){
  assert(t(rows[i])===t0&&t0%D===0n,"exact native level");
  if(new Set([...rows[i],...rows[j]]).size!==8)continue; // only literal private live pairs
  pairs.push(edge(rows[i],rows[j],P,R,D,lambda,weights[i]*weights[j]));
 }
 const W=pairs.filter(([h,c,s])=>h===0&&c===0&&s===0).reduce((out,a)=>out+a[5],0);
 let real=0,imag=0,max=-Infinity, sectors=0;
 for(let a=0;a<Number(R);a++)for(let b=0;b<Number(R);b++)for(let c=0;c<Number(D);c++){
  let re=0,im=0;
  for(const [h,l,s,z,chi,w] of pairs){
   const theta=2*Math.PI*((z+a*h+b*l)/Number(R)+c*s/Number(D));
   re+=w*chi*Math.cos(theta);im+=w*chi*Math.sin(theta);
  }
  real+=re;imag+=im;max=Math.max(max,re);sectors++;
 }
 assert(W>0&&Math.abs(real/sectors-W)<1e-8&&Math.abs(imag/sectors)<1e-8&&max>=W-1e-8,
        "private exact Fourier average");
 return {W,pairs:pairs.length,sectors,total:pairs.reduce((o,a)=>o+a[5],0)};
}
const E=[16n,46n,93n,68n],F=[14n,39n,91n,61n],D=253n,R=11n;
const stock=[...E,...F];
for(const g of [x=>x,f])for(let i=0;i<stock.length;i++)for(let j=0;j<i;j++)
 assert(mod(g(stock[i])-g(stock[j]),D)!==0n&&mod(g(stock[i])+g(stock[j]),D)!==0n,"full D signed isolation");
assert(t(E)===-583165n&&mod(labels(E)[3],D)===1n&&mod(labels(F)[3],D)===1n,"private native fixture");
const [j,k,g]=labels(E),[r,s,G]=labels(tr(F));
const l=mod((g-G)*inv(j-r,R),R);
const one=modes([E,F],[2,3],[11n,23n],R,D,l,-583165n);
assert(one.W>=6&&one.pairs===2,"isolated matched pair "+JSON.stringify(one));
const B=[[79n,250n,1234n,712n],[2n,1328n,310n,943n],[23n,635n,2333n,2252n]];
const [j2,k2,g2]=labels(B[0]),[r2,s2,G2]=labels(tr(B[1]));
const l2=mod((g2-G2)*inv(j2-r2,7n),7n);
const two=modes(B,[2,3,5],[7n,11n],7n,77n,l2,-1533268737n);
assert(two.W<two.total&&two.pairs===6,"real off-bin sectors "+JSON.stringify(two));
console.log("Genuine two-factor native compound and private centered averages:",JSON.stringify({one,two}));
function unitAverage(rows,weights,P,R,D,t0){
 const A=[...Array(Number(R)).keys()].filter(a=>gcd(BigInt(a),R)===1n);
 const C=[...Array(Number(D)).keys()].filter(a=>gcd(BigInt(a),D)===1n);
 let actual=0,pred=0,diag=0,offBound=0,N=0;
 const subP=P.filter(p=>R%p===0n);
 const tau=(d,P)=>P.reduce((w,p)=>w*(BigInt(d)%p===0n?1:-1/(Number(p)-1)),1);
 for(const l of A){
  const pairs=[];
  for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){
   if(new Set([...rows[i],...rows[j]]).size!==8)continue;
   assert(t(rows[i])===t0&&t(rows[j])===t0,"actual unit-mode rows");
   const z=edge(rows[i],rows[j],P,R,D,BigInt(l),weights[i]*weights[j]);
   pairs.push(z);
   const [h,b,s,x,q,w]=z;
   if(b!==0)continue;
   const term=q*w*tau(h,subP)*tau(s,P)*Math.cos(2*Math.PI*x/Number(R));
   pred+=term/A.length;
   if(h===0&&s===0)diag+=w/A.length;
   else offBound+=Math.abs(term)/A.length;
  }
  for(const a of A)for(let b=0;b<Number(R);b++)for(const c of C){
   let re=0;
   for(const [h,k,s,x,q,w] of pairs)
    re+=q*w*Math.cos(2*Math.PI*((x+a*h+b*k)/Number(R)+c*s/Number(D)));
   actual+=re;N++;
  }
 }
 assert(Math.abs(actual/N-pred)<1e-8,"all-unit tau identity");
 assert(diag>0&&pred>=diag-offBound-1e-8&&offBound<diag,"strict primitive off-diagonal control");
 return {diag,pred,offBound,sectors:N};
}
console.log("Every A/C local additive frequency nonprincipal, literal mixed sum:",
 JSON.stringify({
  isolated:unitAverage([E,F],[2,3],[11n,23n],R,D,-583165n),
  offBin:unitAverage(B,[2,3,5],[7n,11n],7n,77n,-1533268737n)
 }));
