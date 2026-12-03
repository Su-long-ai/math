
'use strict';
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function space(q,k,y,v,bias,scanN=q, fixture=null) {
 const m=x=>(x%q+q)%q;
 const inv=[0,1];for(let i=2;i<q;i++)inv[i]=m(-Math.floor(q/i)*inv[q%i]);
 const div=(a,b)=>{if(!m(b))throw 0;return m(a*inv[m(b)]);};
 const f=x=>m(x*x*x+k*x),R=(x,z)=>m(x*x+x*z+z*z+k);
 const A=Array.from({length:q},(_,i)=>i);
 const T=Array.from({length:q},()=>[]);
 for(const a of A)for(const b of A)if(a!==b)T[m(f(a)+f(b))].push([a,b]);
 function port(x,y,a,b) {
   const j=m(x-y),ell=m(a-b),r=m(a-x),s=m(b-y),h=m(j-ell),G=m(f(x)-f(y)),D=m(f(a)-f(b));
   if(!j||!ell||!r||!s||!h||!G||!D||G===D)throw 0;
   const gr=div((G-D)*r,h);
   const theta=div(m((f(a)-f(x))*m(j*j*R(a,b)-G*ell)),m(j*G*m(r*R(b,y)-s*R(a,x))));
   if(!theta)throw 0;
   return {j,ell,r,s,h,G,D,gr,theta};
 }
 const C=m(f(y)+f(v)), neg=T[m(C-bias)];
 const strat=new Map, prev=new Map;
 let live=0,varJ=0,varD=0,max=0,oldMax=0,witness;
 for(const x of (fixture?[fixture.x]:A.slice(0,scanN)))for(const u of (fixture?[fixture.u]:A)) {
  const J=m(f(x)+f(u)),t=m(J-C);if(!t)continue;
  for(const [a,w] of (fixture?[[fixture.a,fixture.w]]:T[m(J-bias)]))for(const [V,B] of (fixture?[[fixture.V,fixture.B]]:neg)) {
   if(new Set([x,u,y,v,a,w,V,B]).size!==8)continue;
   try{
    const a1=port(x,y,a,V),a2=port(u,v,w,B),e=m(a1.G-a1.D);
    assert(e===m(a2.D-a2.G),'same exact q active levels');
    const H=m(e+a1.gr-a2.gr),Q=m(div(a2.G,a2.D)*div(f(v)-f(B),f(u)-f(w))*a1.theta*a2.theta);
    if(!Q)continue;
    const rev=m(div(a1.G,a1.D)*div(f(v)-f(B),f(u)-f(w))*a1.theta*a2.theta),ratio=m(div(a1.G*a2.D,a1.D*a2.G));
    assert(ratio===div(rev,Q)&&ratio!==1,'actual literal two-gauge ratio');
    const L1=div(-e*a1.s,a1.h),L2=div(-e*a2.r,a2.h);
    assert(L1&&L2&&m(H+L1+L2)===0,'two actual q recut port voltages');
    const rc=(x,y,a,b)=>div((a-b)*m(f(x)-f(y)-f(a)+f(b)),x-y-a+b);
    assert(L1===rc(x,a,y,V)&&L2===rc(B,v,w,u),'ordered genuine q crossing; including reversed port');
    assert(a1.r===m(a1.s*(1+div(e,L1)))&&a2.r===m(a2.s*div(L2,L2-e)),'exact two raw-shift reconstructions');
    const d=m(x+u-y-v-a-w+V+B);
    const id=[H,Q,ratio,L1].join(':'), old=[H,Q].join(':');
    const item={x,u,y,v,a,w,V,B,J,d};
    if(fixture)assert(id===fixture.label&&d===fixture.d,'same literal integer atom and four outputs');
    let prior=strat.get(id);
    if(!prior){prior={item,n:0,j:false,d:false};strat.set(id,prior);}
    if(prior.item.J!==J&&!prior.j){prior.j=true;varJ++;}
    if(prior.item.d!==d&&!prior.d){prior.d=true;varD++;}
    if(!witness&&prior.j&&prior.d)witness={label:id,a:prior.item,b:item};
    prior.n++;max=Math.max(max,prior.n);
    const c=(prev.get(old)||0)+1;prev.set(old,c);oldMax=Math.max(oldMax,c);
    live++;
   }catch(e){if(e!==0)throw e;}
  }
 }
 assert(live>0&&max<=21600&&oldMax>=max,'literal field fibre size');
 return {q,k,y,v,bias,live,labels:strat.size,max,oldMax,varJ,varD,witness};
}
const intFixture={x:33,u:37,a:42,w:58,V:49,B:52,d:4,label:'20:58:6:51'},Y=35,V0=32,ff=x=>x**3-x;
const actual=[intFixture.x,intFixture.u,Y,V0,intFixture.a,intFixture.w,intFixture.V,intFixture.B];
const [x,u,y,v,a,w,V,B]=actual;
const bias=ff(y)+ff(v)-ff(V)-ff(B);
assert(new Set(actual).size===8&&ff(a)+ff(w)===ff(x)+ff(u)-bias&&x+u-y-v-a-w+V+B===4,'literal integer two-plane fixture');
console.log(JSON.stringify([space(29,0,3,5,0),space(41,-3,1,11,0,13),space(47,6,5,19,7,15),space(89,-1,Y,V0,bias,0,intFixture)]));
