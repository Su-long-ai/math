'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const f=(x,k)=>x*x*x+k*x,Q=(x,y,k)=>x*x+x*y+y*y+k;
const mod=(x,p)=>((x%p)+p)%p;
const inv=(x,p)=>{for(let z=1;z<p;z++)if(mod(x*z,p)===1)return z;throw Error('no inverse');};
const N=(x,y,a,b,k)=>(x-y)*Q(a,b,k)-(a-b)*Q(x,y,k);
const B=(x,y,a,b,k)=>(a-x)*Q(b,y,k)-(b-y)*Q(a,x,k);
const sh=(x,a,k)=>f(a,k)-f(x,k);
const phi=(x,y,a,b,k)=>[sh(x,a,k)*N(x,y,a,b,k),B(x,y,a,b,k)];
const val=(x,p)=>{if(!x) return 1000;let j=0;while(x%p===0){j++;x/=p;}return j;};
const cost=(t,E,F,p,k)=>{
 const [x,y,u,v]=E,[a,b,c,d]=F,j=x-y,i=u-v,r=a-b,s=c-d,g=f(x,k)-f(y,k)-f(a,k)+f(b,k);
 const w=j-r,z=i-s;
 if(!w||mod(w,p)||!mod(g*j*z,p))return null;
 const [P0,Q0]=phi(x,y,a,b,k),[P1,Q1]=phi(u,v,c,d,k),[P2,Q2]=phi(x,y,u,v,k),[P3,Q3]=phi(a,b,c,d,k);
 if([P0,Q0,P1,Q1,P2,Q2,P3,Q3].some(x=>mod(x,p)===0))return null;
 const K=N(x,y,a,b,k)+B(x,y,a,b,k);
 assert(K===w*(a-y)*(b-x),'universal exact horizontal cancellation');
 assert(mod(B(x,y,a,b,k)-g,p)===0,'literal cofactor matches D at true pole');
 const hnum=g*(j*i-r*s), hden=w*z;
 const Wnum=K, Wden=Q0;
 const dH=val(hnum,p)-val(hden,p),dW=val(Wnum,p)-val(Wden,p);
 const ph=mod(hnum/p**val(hnum,p)*inv(hden/p**val(hden,p),p),p);
 const pw=mod(Wnum/p**(-dH)*inv(Wden,p),p);
 const observed=mod(ph*pw,p),pred=mod(j*((a-x)**2-j*j),p);
 assert(observed===pred,'genuine same-prime angular product');
 assert(dH<0&&dW>=-dH,'first allowed angular order, may vanish at its digit');
 const candidates=[];
 for(let X=0;X<p;X++)if(mod(j*((X-x)**2-j*j),p)===observed)candidates.push(X);
 assert(candidates.includes(mod(a,p))&&candidates.length<=2,'actual head always read from one angular bin');
 return {p,k,t,E,F,dH,dW,ph,pw,observed,candidates,normV:mod(mod(P0,p)*inv(Q0,p)*mod(P1,p)*inv(Q1,p)*mod(Q2,p)*inv(P2,p)*mod(Q3,p)*inv(P3,p),p)};
};
const A=Array.from({length:58},(_,i)=>i+2);
const levels=[-539,-4518,-49266,456,17,35,70,105,234,264,511,527,777,955,1089,1440,-8730,-34465,157760,121128,113004,18092,53229];
let anchors=[], counts=0,deep=0,zeroAngular=0,old=0,oldFixture;
for(const k of [0,5]){
 const pairs=new Map();
 for(const a of A)for(const b of A)if(a!==b){
  const g=f(a,k)-f(b,k);if(!pairs.has(g))pairs.set(g,[]);pairs.get(g).push([a,b]);
 }
 for(const t of levels){
  const rows=[];
  for(const [g,R] of pairs)for(const a of R)for(const b of pairs.get(g-t)||[])if(new Set([...a,...b]).size===4)rows.push([...a,...b]);
  for(const E of rows)for(const F of rows)if(new Set([...E,...F]).size===8)
   for(const p of [5,7,11,13,17,19,23]){
    const u=cost(t,E,F,p,k);
    if(!u)continue;
    counts++;if(u.dH<=-2)deep++;if(!u.observed)zeroAngular++;if(t%p===0){old++;if(!oldFixture&&mod(3*E[2]**2+k,p))oldFixture=u;}
    if((u.dH<=-2&&!anchors.some(a=>a.dH<=-2&&a.k===k))||(!anchors.some(a=>a.k===k)))anchors.push(u);
   }
 }
}
assert(counts>0&&anchors.some(a=>a.dH<=-2),'actual originally private second-leading digit shell');
console.log(JSON.stringify({counts,deep,zeroAngular,old,oldFixture,anchors}));
const degenerate=[];
for(const sample of [oldFixture,...anchors]){
 assert(sample,'verified actual p|t test');
 const {p,t,k,E:[x,y,u,v]}=sample,j=x-y,g1=f(x,k)-f(y,k);
 const bins=new Map();let visited=0,live=0;
 for(let X=0;X<p;X++){
   const Y=mod(X-j,p);
   for(let U=0;U<p;U++)for(let V=0;V<p;V++){
     const g2=f(X,k)-f(Y,k),s=U-V;
     if(mod(g2-f(U,k)+f(V,k)-t,p))continue;
     visited++;
     const [P0,Q0]=phi(x,y,X,Y,k),[P1,Q1]=phi(u,v,U,V,k),[P2,Q2]=phi(x,y,u,v,k),[P3,Q3]=phi(X,Y,U,V,k);
     if([P0,Q0,P1,Q1,P2,Q2,P3,Q3,j,g1-g2,s,u-v-s].some(a=>mod(a,p)===0))continue;
     const out=mod(mod(P0,p)*inv(Q0,p)*mod(P1,p)*inv(Q1,p)*mod(Q2,p)*inv(P2,p)*mod(Q3,p)*inv(P3,p),p);
     const ang=mod(j*((X-x)**2-j*j),p);
     if(!bins.has(ang))bins.set(ang,new Set());
     bins.get(ang).add(out);live++;
   }
 }
 const widths=[...bins.values()].map(b=>b.size);
 degenerate.push({p,t,k,visited,live,bins:bins.size,maxV:Math.max(0,...widths)});
}
assert(degenerate.some(o=>o.maxV>=3),'actual full word varies along a fixed angular residue on a pole');
console.log(JSON.stringify({completePoleSlices:degenerate}));
const diag=(()=>{
 const {p,k,E,t}=oldFixture,[x,y,u,v]=E,j=mod(x-y,p),s=mod(u-v,p),xm=mod(j-x,p),ym=mod(xm-j,p);
 const sq=mod(f(u,k)-f(v,k),p),crit=z=>mod(3*z*z+k,p);
 const tp=mod(3*j*(2*x-j),p),sp=mod(2*tp,p);
 // Use the symmetric carrier s(X)=s+2(Theta(X)-Theta(x)) locally at this genuine old E.
 const up=mod((tp-crit(v)*sp)*inv(crit(u)-crit(v),p),p),vp=mod(up-sp,p);
 const kp=mod(tp*inv(s*s,p)-2*sq*sp*inv(s*s*s,p),p);
 const bp=mod(up*crit(v)-vp*crit(u),p),np=mod(s*s*kp,p);
 const directNp=mod(s*((2*u+v)*up+(u+2*v)*vp)-(up-vp)*Q(u,v,k),p);
 assert(np===directNp&&bp&&np&&crit(u)*up&&crit(x),'nonzero actual elementary local leading factors');
 const kshift=mod((crit(u)*vp-crit(v)*up)*inv(s*s,p),p);
 assert(kshift===mod(kp-sp,p),'exact derivative of opposite curvature minus its gap');
 assert([phi(...E,k),phi(xm,ym,u,v,k)].flat().every(z=>mod(z,p)),'true ordinary and algebraic mirrored vertical units');
 const lead=mod(crit(u)*up*np*inv(bp,p),p);
 assert(mod(-crit(x)*lead,p)&&mod(-sh(x,xm,k)*lead,p),'diagonal full order two and mirror full order one');
 return {E,t,p,k,j,lowerGap:s,up,vp,bp,np,degreeTwo:mod(-crit(x)*lead,p),degreeOneMirror:mod(-sh(x,xm,k)*lead,p),mirrorUpper:[xm,ym]};
})();
console.log(JSON.stringify({sameCurveJets:diag}));
const lowerMirrorProof=(()=>{
 const {p,k,t,E:[x,y,u,v]}=oldFixture;
 const j=mod(x-y,p),s=mod(u-v,p),f1=z=>mod(3*z*z+k,p),th=mod(f(u,k)-f(v,k),p);
 const tp=mod(3*j*(2*x-j),p),sp=mod(2*tp,p);
 const up=mod((tp-f1(v)*sp)*inv(f1(u)-f1(v),p),p),vp=mod(up-sp,p);
 const V0=mod(-u,p),U0=mod(-v,p);
 const gap=mod(U0-V0,p),K=mod(th*inv(s*s,p),p);
 const kp=mod(tp*inv(s*s,p)-2*th*sp*inv(s*s*s,p),p);
 const dI=mod(7*(7*K-4*s)**2*s**3*(3*s*kp+4*(K-s)*sp),p);
 const c=mod((U0-v)*(V0-u),p),np=mod(s*s*kp,p),bp=mod(-np-sp*c,p);
 const heading=mod(sh(u,U0,k),p);
 const Vert=phi(x,y,U0,V0,k).map(z=>mod(z,p));
 assert(gap===s&&mod(f(U0,k)-f(V0,k),p)===th,'actual lower reversal over the same pole curve');
 assert(mod(N(u,v,U0,V0,k),p)===0&&mod(B(u,v,U0,V0,k),p)===0,'exact lower zero/zero at second branch');
 assert(dI&&bp&&np&&heading&&Vert.every(Boolean),'lower ratio has unit first jets at the other same-X branch');
 assert(Vert[0]&&Vert[1]&&mod(-f1(x)*heading*np*inv(bp,p),p),'upper private simple zero survives');
 return {p,t,k,source:[x,y,u,v],otherLower:[U0,V0],Nprime:np,Bprime:bp,Iprime:dI,unitLower:mod(heading*np*inv(bp,p),p)};
})();
let twistChecks=0;
for(const p of [11,13,17])for(let j=1;j<p;j++)for(let X=0;X<p;X++)for(let w=0;w<3;w++) {
 const t=7,a=3*j,B=mod(j**3*inv(4,p)-t,p),th=mod(a*(X-j*inv(2,p))**2+B,p);
 const d=mod(-(a**3)*B,p),Z=mod(a*a*(X-j*inv(2,p)),p),W=mod(a*w,p);
 assert(mod(Z*Z-W**3-d,p)===mod(a**3*(th-w**3),p),'exact cube-pullback elliptic twist scaling');
 twistChecks++;
}
console.log(JSON.stringify({lowerMirrorProof,twistChecks}));