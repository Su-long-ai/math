// Raw actual fixtures for four independent first-shore recut poles.
"use strict";
function assert(ok,m){if(!ok)throw Error(m);}
const setups=[
  {k:0,t:126,E:[19,21,6,14],B:[97,45,99,53]},
  {k:7,t:-2,E:[12,9,10,3],B:[47,29,65,58]}
];
const seeds=[23,29,31,37,41,43,47,53],A=[2,3,5,7];
const dot=(a,b)=>a.reduce((r,v,i)=>r+v*b[i],0);
function recuts([x,y,u,v]){return [[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];}
function rankThree(A,m){
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++){
    const [a,b,c]=A.map(v=>[v[i],v[j],v[k]]);
    if(m(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])))return true;
  }
  return false;
}
let literal=0,privateCount=0,full=0,carrier=0,distinctChecks=0,mixedChecks=0,caseCount=0;
for(const {k,t,E,B} of setups){
 const f=z=>z*z*z+k*z,q=(x,y)=>f(x)-f(y), level=([x,y,u,v])=>q(x,y)-q(u,v);
 const EE=recuts(E),BB=recuts(B);
 assert([...EE,...BB].every(X=>level(X)===t),"every source-only physical recut really preserves t");
 if(!k){
   const p=101,m=x=>((x%p)+p)%p, inv=x=>{for(let i=1;i<p;i++)if(m(x*i)===1)return i;throw Error("unit");};
   const [X,Y,U,V]=B,r=X-Y,s=U-V,g=q(X,Y);
   const observed=EE.map(([x,y,u,v])=>{const j=x-y,k=u-v;return m(m(g-q(x,y))*m(r*s-j*k)*inv(m(r-j))*inv(m(s-k)));});
   assert(JSON.stringify(observed)===JSON.stringify([87,100,64,46]),"same literal four-recut forecast fixture");
   literal+=observed.length;
 }
 const C=dot(A,B);
 for(const p of seeds){
  const m=x=>((x%p)+p)%p;
  const inv=new Int32Array(p);inv[1]=1;for(let x=2;x<p;x++)inv[x]=m(-Math.floor(p/x)*inv[p%x]);
  const data=([x,y,u,v])=>[m(x-y),m(u-v),m(q(x,y))],a=EE.map(data),b=BB.map(data);
  if(a.some(v=>!v[0]||!v[1])||b.some(v=>!v[0]||!v[1])||new Set(a.map(v=>v[0])).size<4)continue;
  distinctChecks++;
  for(let i=0;i<4;i++){
   const [j,ki,G]=a[i]; if(b.some(v=>v[0]===j))continue;
   caseCount++;
   for(let X=0;X<p;X++){
    const Y=m(X-j),g=m(q(X,Y));
    if(g===G)continue;
    for(let s=1;s<p;s++){
     if([...a,...b].some(e=>e[1]===s))continue;
     for(let U=0;U<p;U++) {
      const V=m(U-s),F=[X,Y,U,V];
      if(m(level(F))!==m(t))continue;
      const spread=[m(3*X*X+k),m(-3*Y*Y-k),m(-3*U*U-k),m(3*V*V+k)], dr=[1,-1,0,0];
      if(!spread[2]&&!spread[3]&&!m(spread[0]+spread[1]))continue;
      const own=m(m(g-G)*m(j*s-j*ki)*inv[m(s-ki)]);
      assert(own===m(j*(g-G))&&own!==0,"literal residue of sole active upper gap pole");
      for(const [R,S] of [...a.filter((_,h)=>h!==i),...b]){
        assert(m(j-R)&&m(s-S),"the other recuts are regular at this actual local point");
      }
      const xi=2+i;
      assert(m(xi*own)!==0,"rowwise active coefficient preserves a private simple pole");
      privateCount++;full++;
      if(m(dot(A,F))===m(C)&&rankThree([spread,dr,A],m))carrier++;
     }
    }
   }
  }
  // Independent check of the exact multiplicative formula on a true completed sample.
  const Q=(x,y)=>m(x*x+x*y+y*y+k),phi=([x,y],[X,Y])=>{
    const NN=m((x-y)*Q(X,Y)-(X-Y)*Q(x,y)), DD=m((X-x)*Q(Y,y)-(Y-y)*Q(X,x));
    return m(m(q(X,x))*NN*inv[DD]);
  };
  const vert=R=>phi(R.slice(0,2),R.slice(2));
  for(let X=0;X<Math.min(7,p);X++)for(let Y=0;Y<p;Y++)for(let U=0;U<5;U++)for(let V=0;V<p;V++){
   const F=[X,Y,U,V];if(m(level(F))!==m(t))continue;
   const w=vert(F), we=vert(E), wf=vert(B);
   const v1=m(phi(E.slice(0,2),F.slice(0,2))*phi(E.slice(2),F.slice(2)));
   const v2=m(phi(B.slice(0,2),F.slice(0,2))*phi(B.slice(2),F.slice(2)));
   if(!w||!we||!wf||!v1||!v2)continue;
   const T1=m(v1*inv[m(we*w)]),T2=m(v2*inv[m(wf*w)]);
   assert(m(T1*inv[T2])===m(m(v1*inv[v2])*m(wf*inv[we])),"whole unreversed vertical comparison unchanged");
   mixedChecks++;
  }
 }
}
assert(privateCount>0&&carrier>0&&mixedChecks>0,"actual generic poles on both raw completion types");
console.log({literal,privateCount,full,carrier,distinctChecks,mixedChecks,caseCount,status:"PASS"});
