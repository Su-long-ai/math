"use strict";
const ok=(b,s)=>{if(!b)throw Error(s);};
const p=30029,m=x=>(x%p+p)%p;const inv=a=>{a=m(a);ok(a,'unit');let r=1;for(let k=p-2;k;k>>=1,a=a*a%p)if(k&1)r=r*a%p;return r;};
const a=[195,272,416,344],b=[91,290,336,260],FF=[[106,340,348,331],[687,271,800,547]];
const f=x=>m(m(x)**3),M=([x,y,u,v])=>{const d=m(x-y-u+v);return [d,d?m((x*x-y*y-u*u+v*v)*inv(d)):null];};
const tt=a=>a[0]**3-a[1]**3-a[2]**3+a[3]**3;
ok([a,b,...FF].every(x=>tt(x)===-43992485&&m(tt(x))===0),'real exact old levels');
const raw=[a,b,...FF].flat().flatMap(x=>[x,-x]);for(const u of [m,f])ok(new Set(raw.map(u)).size===32,'all real raw/score signs isolated');
const [d,g]=M(a),[e,h]=M(b),lambda=m((h-g)*inv(d-e)),z=m(g+lambda*d);
const X1=m(a[0]-a[1]),Y1=m(a[2]-a[3]),X2=m(b[0]-b[1]),Y2=m(b[2]-b[3]);
const gamma=m((X1-X2)*inv(Y1-Y2)),K0=m((f(a[0])-f(b[0]))*inv(f(a[3])-f(b[3])));
ok(m(h+lambda*e)===z&&lambda!==1&&m(3*lambda**2+1)!==0&&gamma&&m(gamma**3)!==p-1,'real source projected chart');
const cube=Array(p),sq=Array(p);for(let i=0;i<p;i++){cube[f(i)]=i;let j=i*i%p;if(!sq[j])sq[j]=[];sq[j].push(i);}
const Q=(x,y)=>m(m(x)**2+m(x)*m(y)+m(y)**2);
const phi=(x,y,u,v)=>{const n=m((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y))),d=m((u-x)*Q(v,y)-(v-y)*Q(u,x));if(!n||!d)return null;return m(n*inv(d));};
const word=(a,b)=>{const r=[...a,...b],W=[phi(r[0],r[1],r[4],r[5]),phi(r[2],r[3],r[6],r[7]),phi(r[0],r[1],r[2],r[3]),phi(r[4],r[5],r[6],r[7])];
 if(W.some(x=>x===null))return null;return m(m(W[0]*W[1])*inv(m(W[2]*W[3])));};
const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]];
const rec=(e,t)=>{const A=[word(e,t),word(rev(e),rev(t)),word(tr(e),tr(t)),word(rev(tr(e)),rev(tr(t)))];if(A.some(x=>x===null))return null;return m(m(A[0]*A[2])*inv(m(A[1]*A[3])));};
const obs=(E,[X,Y,U,V])=>{
 const j=m(E[0]-E[1]),k=m(E[2]-E[3]),r=m(X-Y),s=m(U-V),g=m(f(E[0])-f(E[1])),h=m(f(X)-f(Y));
 if(!r||!s||j===r||k===s||g===h||f(X)===f(E[0])||f(V)===f(E[3]))return null;
 const J=m(m((f(X)-f(E[0]))*inv(f(V)-f(E[3])))**2);
 const H=m((g-h)*m(j*k-r*s)*inv((j-r)*(k-s)));
 return {H,J};
};
const ob=F=>{
 const r=obs(a,F),s=obs(b,F);if(!r||!s||!r.J||!s.J)return null;
 return {H:m(r.H-s.H),J:m(r.J*inv(s.J))};
};
const A=(a,b=0)=>[m(a),m(b)],plus=(x,y)=>A(x[0]+y[0],x[1]+y[1]),times=(x,y)=>A(x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]);
const neg=x=>A(-x[0],-x[1]),zero=x=>x[0]===0&&x[1]===0;
const iv=x=>{const y=A(x[0]-x[1],-x[1]),z=times(x,y);ok(!z[1],'quadratic norm');return times(y,A(inv(z[0])));};
function trim(a){while(a.length&&zero(a[a.length-1]))a.pop();return a;}
const add=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>plus(a[i]||A(0),b[i]||A(0))));
const scale=(a,b)=>trim(a.map(x=>times(x,b)));
const mul=(a,b)=>a.reduce((s,x,i)=>add(s,[...Array(i).fill(A(0)),...scale(b,x)]),[]);
function remainder(a,b){while(a.length>=b.length&&a.length){const n=a.length-b.length,c=neg(times(a[a.length-1],iv(b[b.length-1])));a=add(a,[...Array(n).fill(A(0)),...scale(b,c)]);}return a;}
function gcd(a,b){while(b.length)[a,b]=[b,remainder(a,b)];return a;}
function bad(P,V){
 const Sp=plus(P,V),sumSq=plus(times(P,P),times(V,V)),
  u=[A(0),A(1)],y=[plus(P,neg(times(A(gamma),V))),A(gamma)],sig=add(y,u);
 const R=add(add(scale(mul(sig,sig),A(1-3*lambda)),scale(sig,times(A(1+3*lambda),Sp))),[plus(times(Sp,Sp),neg(times(A(3),sumSq)))]);
 const C=add(add(mul(mul(y,y),y),mul(mul(u,u),u)),[neg(plus(times(times(P,P),P),times(times(V,V),V)))]);
 let g=gcd(C,R);
 if(zero(P)||zero(V)){const t=[neg(V),A(1)];while(g.length>1&&!remainder(g,t).length)g=gcd(g,t).length===2?divide(g,t):g;}
 return g.length>1;
}
function divide(a,b){let c=[];while(a.length>=b.length&&a.length){const i=a.length-b.length,x=times(a[a.length-1],iv(b[b.length-1]));c[i]=x;a=add(a,[...Array(i).fill(A(0)),...scale(b,neg(x))]);}ok(!a.length,'exact linear division');return c.map(x=>x||A(0));}
ok(!bad(A(0),A(1))&&!bad(A(1),A(0)),'generic actual nonaffine infinity directions');
for(const rot of [A(1),A(0,1),A(-1,-1)])ok(!bad(times(A(cube[K0]),rot),A(1)),'generic actual affine source directions');
function solve(aa,bb,cc){aa=m(aa);bb=m(bb);cc=m(cc);if(!aa){ok(bb||cc,'fixed original real residual slice');return bb?[m(-cc*inv(bb))]:[];}return (sq[m(bb*bb-4*aa*cc)]||[]).map(x=>m((x-bb)*inv(2*aa)));}
function targets(Z,J){
 const A1=f(a[0]),A2=f(b[0]),D1=f(a[3]),D2=f(b[3]),all=[];
 for(const K of sq[J])for(let V=0;V<p;V++){
  const w=f(V),den=m(w-D2-K*(w-D1));if(!den)continue;
  const X=cube[m(m(A1*(w-D2)-K*A2*(w-D1))*inv(den))],S=m(X+V),Q=m(X*X+V*V);
  for(const s of solve(1-3*lambda,(1+3*lambda)*S-3*Z,S*S-3*Q)){
   const d=m(S-s);if(!d)continue;
   for(const rho of (sq[m(2*m(Q-Z*d+lambda*d*d)-s*s)]||[])){
    const Y=m((s+rho)*(p+1)/2),U=m(s-Y),F=[X,Y,U,V];
    if(new Set(F.flatMap(x=>[x,m(-x)])).size!==8)continue;
    ok(m(f(X)-f(Y)-f(U)+f(V))===0,'typed residual original t native');
    const w=ob(F);if(w&&w.J===J)all.push([F,w.H]);
   }
  }
 }return all;
}
// The fixed exceptional-row forecasts: κ=0 on this actual regression.
const trim0=a=>{while(a.length&&!a[a.length-1])a.pop();return a;};
const add0=(a,b)=>trim0(Array.from({length:Math.max(a.length,b.length)},(_,i)=>m((a[i]||0)+(b[i]||0))));
const sc0=(a,b)=>trim0(a.map(x=>m(x*b)));
const mul0=(a,b)=>a.reduce((s,x,i)=>add0(s,[...Array(i).fill(0),...sc0(b,x)]),[]);
function gcd0(a,b){while(b.length){let d=a;while(d.length>=b.length&&d.length){
 const x=m(-d[d.length-1]*inv(b[b.length-1]));d=add0(d,[...Array(d.length-b.length).fill(0),...sc0(b,x)]);
 }[a,b]=[b,d];}return a;}
function power0(a,k){let b=[1];for(let i=0;i<k;i++)b=mul0(a,b);return b;}
const eval0=(p,x)=>p.reduceRight((a,b)=>m(a*x+b),0);
function forecastFree(F,Z){
 const r=m(F[0]-F[1]),s=m(F[2]-F[3]),g=m(r*inv(s));
 if(!Z||m(r+s)===0)return false;
 const C=m(3*Z*Z),B=m(1+3*lambda*lambda);
 const Ps=mul0([C,m(-6*Z*lambda),B],[Z,m(1-lambda)]),Pr=mul0([C,m(6*Z*lambda),B],[Z,m(lambda-1)]);
 if(!eval0(Ps,r)||!eval0(Pr,s))return false;
 let T=[];for(let i=0;i<Pr.length;i++)T=add0(T,sc0(mul0(power0([0,m(-s)],i),power0([r,p-1],3-i)),Pr[i]));
 if(gcd0(Ps,T).length>1)return false;
 const disc=m(36*m(Z*lambda)**2*m(g-1)**2-4*m(B*m(g-1)**2+3*g)*C);
 return disc!==0;
}
function lineStats(F,Z,arr){
 let c=new Map(),flat=0,okN=0;
 const r0=m(F[0]-F[1]),s0=m(F[2]-F[3]);
 for(const [v] of arr){
  if(!forecastFree(v,Z))continue;
  okN++;
  const dr=m(v[0]-v[1]-r0), ds=m(v[2]-v[3]-s0);
  if(!dr&&!ds){flat++;continue;}
  const line=ds?m(dr*inv(ds)):-1;c.set(line,(c.get(line)||0)+1);
 }
 return {goodRows:okN,maxGapLine:Math.max(0,...c.values())+flat,identicalGaps:flat};
}

for(const F of FF){
 const Z=m(M(F)[1]+lambda*M(F)[0]),o=ob(F);
 ok(Z&&rec(a,F)&&rec(b,F)&&m(rec(a,F)*inv(rec(b,F)))===o.J,'actual four-recut quotient on two true sources');
 const whole=targets(Z,o.J);ok(forecastFree(F,Z),'genuine physical target on fixed raw forecast complement');
 const r=whole.filter(v=>v[1]===o.H);ok(r.some(v=>v[0].every((x,i)=>x===F[i])),'real target recovered');
 console.log(JSON.stringify({actual:F,zSource:z,zTarget:Z,Jrel:o.J,Hrel:o.H,count:r.length,gapLineFibre:lineStats(F,Z,whole)}));
}
const zTest=1, rr=targets(zTest,1);ok(rr.length,'complete finite affine old test');
const count=rr.filter(v=>v[1]===rr[0][1]).length;
console.log(JSON.stringify({p,lambda,gamma,K0,affineUnitFieldOnly:{all:rr.length,cell:count}}));
