'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]],Vh=(e,g)=>V(cube(e,g),0,1,2),mix=(e,g)=>mul(div(Vh(e,g),Vh(rev(e),rev(g))),div(Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g))))),q=503n;
const factorBank=[17,23,29,41,47,53,59],raw=[[4,7,43,45],[6,61,112,118],[9,15,28,33],[12,24,37,42]],nativeBad={"p":503,"small":83,"t":41749,"E":[56,36,171,170],"F":[1,37,175,176],"n":283,"Ds":0,"Nv":0,"qRaw":[56,36,5,4],"qScore":[71,10,42,64]},wanted=11339;
const ok=(s,m)=>{if(!s)throw Error(m)};
const mod=x=>(x%q+q)%q,qp=x=>Number(mod(x)),Nq=Number(q), m=a=>((a%Nq)+Nq)%Nq;
function liveframe(e,g){const [x,y,z,w]=e,[a,b,c,d]=g;const face=(x,y,u,v)=>[x-y,u-v,(x-y)-(u-v),f(x)-f(y),f(u)-f(v),f(u)-f(x),(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)].every(s=>s%q!==0n);return (f(x)-f(y)-f(a)+f(b))%q!==0n && face(x,y,z,w)&&face(a,b,c,d)&&face(x,y,a,b)&&face(z,w,c,d);}
const unit=r=>mod(r[0])&&mod(r[1]);

const A=raw.flat().concat([41]),F=[];
for(let a=0;a<factorBank.length;a++)for(let b=a+1;b<factorBank.length;b++)for(let c=b+1;c<factorBank.length;c++){
 const V=[factorBank[a],factorBank[b],factorBank[c]];
 F.push({pr:V,D:V.reduce((r,s)=>r*s,1)});
}
function eqMod(a,b,D){return (a-b)%D===0 || (a+b)%D===0;}
for(const D of F)D.U=A.filter(x=>D.pr.every(r=>x%r)&&A.every(y=>x===y||(!eqMod(x,y,D.D)&&!eqMod(x**3,y**3,D.D))));
const count=A.map(x=>F.filter(D=>D.U.includes(x)).length);
ok(count.every(z=>2*z>=F.length)&&new Set(count).size>=2,'finite genuine balanced marginals feasible, with unequal eligibility');
for(const B of F){
 const c=new Map();
 for(const a of B.U)for(const b of B.U){const s=a**3+b**3;c.set(s,(c.get(s)||0)+1);}
 const r=new Map();for(const [x,w] of c)for(const [y,z] of c)r.set(x-y,(r.get(x-y)||0)+w*z);
 let T=0,E=0;for(const [t,z] of r){T+=z*z;if(t%B.D===0)E+=z*z;}
 ok(B.D*E>=T,'all finite exact selected-D projectors satisfy (1)');
 B.r=r.get(wanted)||0;
}
const I=F.find(x=>x.D===wanted);
ok(raw.every(r=>r.every(x=>I.U.includes(x))&&r[0]**3-r[1]**3-r[2]**3+r[3]**3===wanted),'all four observed exact true rows are in one genuinely three-prime D|t cell');
ok(I.r>=raw.length,'nonzero actual marked records present');
const [E,G]=[nativeBad.E,nativeBad.F].map(a=>a.map(BigInt)),p2=BigInt(nativeBad.small),old=q;
const m2=x=>(x%p2+p2)%p2;
const sroot=(x,m,p)=>{x=m(x);return x<p-x?x:p-x;};
const all=[...E,...G];
for(const [p,mp] of [[old,mod],[p2,m2]])for(const fun of [x=>x,f]){
 const A=all.map(x=>sroot(fun(x),mp,p));
 ok(A.every(Boolean)&&new Set(A.map(String)).size===8,'true two-native portrait with no raw or score aliases at either p');
}
ok([E,G].every(([x,y,u,v])=>f(x)-f(y)-f(u)+f(v)===BigInt(nativeBad.t))&&BigInt(nativeBad.t)===old*p2,'exact same two-native level');
ok([[E,G],[rev(E),rev(G)],[tr(E),tr(G)],[rev(tr(E)),rev(tr(G))]].every(([a,b])=>liveframe(a,b)&&unit(Vh(a,b))),'four complete original p charts genuinely live');
const [x,y,u,v]=E;
const dv=(u-x)*Q(v,y)-(v-y)*Q(u,x),tn=(x-u)*Q(y,v)-(y-v)*Q(x,u);
ok(m2(x+y-u-v)===0n&&m2(dv)===0n&&m2(tn)===0n&&m2(f(x)-f(y))!==0n,'wrong midpoint kills h-vertical D and v-vertical N at auxiliary prime despite full isolation');
if(require.main===module)process.stdout.write(JSON.stringify({trueFamily:F.length,rootEligibility:[...new Set(count)],actualD:wanted,trueMarkedAtT:I.r,verticalDual:{p:Number(old),q:Number(p2),t:nativeBad.t,E:nativeBad.E,F:nativeBad.F}})+'\n');
