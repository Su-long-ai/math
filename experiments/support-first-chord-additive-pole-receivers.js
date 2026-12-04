'use strict';
const ok=(v,m)=>{if(!v)throw Error(m)},f=x=>x**3,Q=(a,b)=>a*a+a*b+b*b;
const d=([a,b])=>a-b,g=([a,b])=>f(a)-f(b);
const mod=(a,p)=>(a%p+p)%p,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const rat=(a,b)=>{a=BigInt(a);b=BigInt(b);ok(b!==0n,'rational denominator');const n=gcd(a,b)*(b<0n?-1n:1n);return[a/n,b/n];};
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
const vp=(a,p)=>{p=BigInt(p);ok(a!==0n,'nonzero valuation');let v=0;while(a%p===0n){v++;a/=p;}return v;},vr=(a,p)=>vp(a[0],p)-vp(a[1],p);
const mB=(a,p)=>Number((a%BigInt(p)+BigInt(p))%BigInt(p));
const pw=(b,n,p)=>{let v=1;for(b=mod(b,p);n;n>>=1,b=b*b%p)if(n&1)v=v*b%p;return v;};
const mr=(a,p)=>{ok(vp(a[1],p)===0,'integral native residue');return mod(mB(a[0],p)*pw(mB(a[1],p),p-2,p),p);};
const depthLead=(a,p,w)=>mr(mul(a,rat(BigInt(p)**BigInt(w),1)),p);
const qfun=([x,y],[u,v])=>({N:d([x,y])*Q(u,v)-d([u,v])*Q(x,y),D:(u-x)*Q(v,y)-(v-y)*Q(u,x),head:f(u)-f(x)});
const phi=(a,b)=>{const z=qfun(a,b);return rat(BigInt(z.head)*BigInt(z.N),z.D);};
const word=(E,I,C,D)=>{
 const [j,k,r,s]=[E,I,C,D].map(d),t=g(E)-g(I),del=g(E)-g(C);
 ok(t&&del&&t===g(C)-g(D)&&del===g(I)-g(D),'exact levels');
 const H=[[del*r,j-r],[del*k,k-s],[t*k,k-j],[t*r,s-r]].map(x=>rat(...x)).reduce(add,[0n,1n]);
 return{j,k,r,s,t,del,H};
};
const ex=[[59,12],[362,148],[31,355],[129,142]],A=ex.flat(),p=167,q=53;
const [E,I,C,D]=ex,{j,k,r,s,t,del,H}=word(...ex);
const U=A.flatMap(a=>A.filter(b=>b!==a).map(b=>[a,b]));
const prob=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const eI=U.filter(x=>d(x)!==j&&mod(d(x)-j,p)===0),eC=U.filter(x=>d(x)!==j&&mod(d(x)-j,q)===0);
ok(mB(H[1],p)===0&&mB(H[1],q)===0&&eI.some(x=>prob(x,I))&&eC.some(x=>prob(x,C)),'only actual first-chord denominator + two gap rosters');
const [a,b]=add(H,neg(rat(t*k,k-j)));
const RHS=b*BigInt(t*r*(j-r)*(k-r));
ok(RHS&&RHS%BigInt(s-r)===0n,'true second ordinary divisor read');
ok(b*BigInt((s-r)*(j*k-r*s)*del)===BigInt((j-r)*(k-s))*(a*BigInt(s-r)-b*BigInt(t*r)),'exact cleared additive receiver');
const [lm,ln]=[depthLead(H,p,1),depthLead(H,q,1)];
const kp=(k-j)/p, rq=(j-r)/q;
const tp=mod(lm*kp*pw(k,p-2,p),p),dq=mod(ln*rq*pw(r,q-2,q),q);
ok(tp===mod(t,p)&&dq===mod(del,q),'actual two leading residue readings');
const iRead=U.filter(x=>mod(d(x)-k,p)===0&&mod(g(x)-(g(E)-tp),p)===0);
const cRead=U.filter(x=>mod(d(x)-r,q)===0&&mod(g(x)-(g(E)-dq),q)===0);
ok(iRead.length===1&&cRead.length===1&&prob(iRead[0],I)&&prob(cRead[0],C),'physical relatives after true native digit');
const curveAlias=[
 {x:[[77,117],[83,185],[281,3],[260,14]],type:'N',depth:1},
 {x:[[178,255],[133,135],[266,237],[258,94]],type:'D',depth:-1}
];
const charts=[];
for(const {x,type,depth} of curveAlias){
 const [e,i,c,d]=x,z=word(...x),A=x.flat(),own1=phi(e,i),own2=phi(c,d),front=phi(e,c),back=phi(i,d),V=div(mul(front,back),mul(own1,own2));
 ok(new Set(A).size===8&&A.every(x=>mod(x,q)&&A.every(y=>x===y||mod(x-y,q)&&mod(x+y,q)&&mod(f(x)-f(y),q)&&mod(f(x)+f(y),q))),'whole actual signed ambient q privacy');
 ok(mod(z.j-z.r,q)===0&&mod(z.k-z.s,q)&&mod(z.k-z.j,q)&&mod(z.s-z.r,q),'actual simple additive pole chart');
 ok(vr(own1,q)===0&&vr(own2,q)===0&&vr(front,q)===0&&mr(front,q)===mod(f(e[0])-f(c[0]),q),'true vertical units and front quotient');
 ok(mod(qfun(i,d)[type],q)===0&&mod(qfun(i,d)[type==='N'?'D':'N'],q),'true moving lower numerator or switch');
 ok(vr(z.H,q)<0&&Math.sign(vr(V,q))===depth,'simultaneous real integer additive pole vs mixed zero/pole');
 charts.push({type,alias:q,vH:vr(z.H,q),vV:vr(V,q)});
}
let tests=0,nonzero=0;
for(const κ of [-3,0,2])for(let x=4;x<=13;x++)for(let y=4;y<=13;y++)if(x!==y)
 for(let u=4;u<=13;u++)for(let v=4;v<=13;v++)if(u!==v){
  const cub=w=>w**3n+BigInt(κ)*w;
  const j=x-y,k=u-v,I=cub(BigInt(u))-cub(BigInt(v)),t=cub(BigInt(x))-cub(BigInt(y))-I;
  if(!t||!I)continue;
  const [a,b]=rat(I,k*k),J=BigInt(j),F=z=>cub(BigInt(x))-cub(BigInt(x)-z)-t;
  // End coefficients of Gamma=(Y^2)(b²+J−j)+(J−j−a²).
  const R0=F(J+a*a),RD=F(J-b*b);
  tests++;if(R0&&RD){nonzero++;ok(R0%a===0n&&(RD*RD)%b===0n,'literal integer resultant numerator and denominator divisibility');}
 }
console.log(JSON.stringify({rosters:[eI.length,eC.length],shortDigits:[kp,rq],nativeResidues:[lm,ln],sMinusR:s-r,dividend:String(RHS),charts,resultantTests:tests,resultantNonzero:nonzero}));
