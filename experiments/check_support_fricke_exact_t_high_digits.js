'use strict';
const assert=require('assert');
const p=23n,P2=p*p,f=x=>x**3n;
const m=(v,q)=>((v%q)+q)%q;
function inv(x,M){let a=m(x,M),b=M,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}assert.equal(a,1n);return m(u,M)}
function mm(A,B,M){const v=[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]];return M?v.map(x=>m(x,M)):v}
function pw(A,k,M){let B=[1n,0n,0n,1n];while(k){if(k%2n)B=mm(B,A,M);k/=2n;if(k)A=mm(A,A,M);}return B}
function twist(F,c,k,M){
 const [X,Y,Z]=F, v=c==="z"?Z:Y, j=c==="z"?1:2;
 const A=pw([4n*v*v-1n,-2n*v,2n*v,-1n],k,M), R=[...F];
 R[0]=A[0]*X+A[1]*F[j];R[j]=A[2]*X+A[3]*F[j];return M?R.map(x=>m(x,M)):R;
}
function raw([x,y,z],M){
 const a=[x+1n+y-z,x-1n+y+z,x-1n-y-z,x+1n-y+z];
 return M?a.map(r=>m(r*inv(2n,M),M)):a.map(r=>r/2n);
}
const K=([x,y,z])=>x*x+y*y+z*z-2n*x*y*z;
const F0=[40n,2n,9n];let E0=F0;
for(const c of "zzzyyzzzz")E0=twist(E0,c,1n);
const G=[E0,F0];
function exactBlock(G){
 assert(K(G)===245n);assert(G[1]>1n&&G[2]>1n&&G[0]>G[1]+G[2]+1n);
 assert.equal(m(G.reduce((a,b)=>a+b,0n),2n),1n);
 const [x,y,u,v]=raw(G);assert(x>0n&&y>0n&&u>0n&&v>0n);
 assert.equal(f(x)+f(v)-f(u)-f(y),368n);
 assert.equal(x+v-u-y,2n);
}
G.forEach(exactBlock);
const R=G.map(A=>raw(A,p));
assert.deepStrictEqual(R,[[3n,18n,16n,10n],[17n,2n,14n,1n]]);
assert.equal(new Set(R.flat().map(x=>String(x<p-x?x:p-x))).size,8);
const T=R.map(([x,y,u,v])=>m(f(x)+f(v),p));assert.deepStrictEqual(T,[15n,15n]);
const Q=(x,y)=>x*x+x*y+y*y;
function phi([x,y],[X,Y]){
 const a=m(f(X)-f(x),p),n=m((x-y)*Q(X,Y)-(X-Y)*Q(x,y),p),
       d=m((X-x)*Q(Y,y)-(Y-y)*Q(X,x),p);
 return a*n*d!==0n;
}
for(const E of [R[0],[R[0][3],R[0][1],R[0][2],R[0][0]]]){
 const [x,y,u,v]=E,[X,Y,U,V]=R[1], D=[[x,y],[u,v],[X,Y],[U,V]];
 assert(phi(D[0],D[2])&&phi(D[1],D[3])&&phi(D[0],D[1])&&phi(D[2],D[3]));
}
const per=[[11n,4n],[4n,11n]], expected=[[[6n,10n,0n],[0n,0n,15n]],[[3n,21n,0n],[2n,0n,22n]]],Tdet=[22n,8n];
function tplus([a,b,c]){return [m((a+b-c)*12n,p),m((a-b+c)*12n,p)];}
let jets=0,exacts=0,depthTest=0;
const Mat=G.map((P,i)=>{
 const out=["z","y"].map((axis,j)=>{
  const z=P[axis==="z"?2:1];
  assert.deepStrictEqual(pw([4n*z*z-1n,-2n*z,2n*z,-1n],per[i][j],p),[1n,0n,0n,1n]);
  const B=twist(P,axis,per[i][j],P2);
  assert(B.every((x,l)=>m(x-P[l],p)===0n));
  const J=B.map((x,l)=>m((x-m(P[l],P2))/p,p));
  assert.deepStrictEqual(J,expected[i][j]);jets++;
  const A=twist(P,axis,per[i][j]*p);exactBlock(A);exacts++;
  assert.deepStrictEqual(A.map((x,l)=>m((x-P[l])/(p*p),p)),J);
  return tplus(J);
 });
 assert.equal(m(out[0][0]*out[1][1]-out[0][1]*out[1][0],p),Tdet[i]);return out;
});
function liftPlus(i,N,[u,v]){
 const M=p**BigInt(N);let R=G[i].map(x=>m(x,M));
 const [j0,j1]=Mat[i], invDet=inv(Tdet[i],p);
 for(let j=2;j<N;j++){
  const mj=p**BigInt(j),[x,,,y]=raw(R,M);
  assert.equal(m(u-x,mj),0n);assert.equal(m(v-y,mj),0n);
  const A=m((u-x)/mj,p),B=m((v-y)/mj,p);
  const dz=m(invDet*(A*j1[1]-B*j1[0]),p),dy=m(invDet*(B*j0[0]-A*j0[1]),p);
  R=twist(R,"z",per[i][0]*(mj/p)*dz,M);R=twist(R,"y",per[i][1]*(mj/p)*dy,M);
  const [x1,,,y1]=raw(R,M);assert.equal(m(x1-u,mj*p),0n);assert.equal(m(y1-v,mj*p),0n);
 }
 const R1=raw(R,M);assert.equal(R1[0],m(u,M));assert.equal(R1[3],m(v,M));
 assert.equal(m(f(R1[0])+f(R1[3])-f(R1[1])-f(R1[2]),M),m(368n,M));
 return R1;
}
for(let N=3;N<=6;N++)for(let i=0;i<2;i++)for(let j=0n;j<17n;j++){
 const [x,,,v]=raw(G[i]);liftPlus(i,N,[x+P2*(j*8673n+24n),v+P2*(j*j*3701n+28n)]);depthTest++;
}
function cubeLift(base,val,N){
 let x=m(base,p),M=p;
 for(let j=1;j<N;j++,M*=p){assert.equal(m(f(x)-val,M),0n);x+=M*m((val-f(x))/M*inv(3n*x*x,p),p);}
 return x;
}
let cancellations=0;
for(let N=3;N<=6;N++){
 const M=p**BigInt(N), step=p**BigInt(N-1), [s,,,w]=raw(E0,M);
 const [X,,,V]=raw(F0,M), SVal=f(X)+f(V);
 for(let j=0n;j<p;j++){
  const val=m(SVal+j*step-f(X),M), V2=cubeLift(V,val,N), F1=liftPlus(1,N,[X,V2]);
  const r=f(F1[0]),v=f(F1[3]),P=f(s),W=f(w);
  const atom=m((P-r)*(P-v)*inv((W-r)*(W-v),M),M);
  const ref0=m((P-f(X))*(P-f(V))*inv((W-f(X))*(W-f(V)),M),M);
  const a=m(atom*inv(ref0,M),M),want=m(1n-j*step,M);assert.equal(a,want);
  cancellations++;
 }
}

const pA=59n,pA2=pA*pA,ds=[107n,599n],DC=ds[0]*ds[1],localZ=[53n,23n],globalCrtMod=pA2*DC;
function crt(x,M,y,N){return m(x+M*m((y-x)*inv(M,N),N),M*N);}
let GD=[crt(crt(30n,pA2,13n,107n),pA2*107n,95n,599n)+4n*globalCrtMod,
 crt(crt(5n,pA2,12n,107n),pA2*107n,512n,599n)+globalCrtMod,16n];
if(m(GD.reduce((a,b)=>a+b,0n),2n)===0n)GD[0]+=globalCrtMod;
const ED=twist(GD,"z",1n), exactTD=(3n*K(GD)+1n)/2n;
assert(exactTD!==0n&&m(exactTD,DC)===0n&&m(exactTD,pA)===0n);
assert.equal(K(ED),K(GD));assert.equal(m(exactTD,pA2),m(-5428n,pA2));
for(const F of [ED,GD]){
 const [a,b,c,d]=raw(F);
 assert(F[0]>F[1]+F[2]+1n&&[a,b,c,d].every(x=>x>0n));
 assert.equal(f(a)+f(d)-f(b)-f(c),exactTD);
}
function gates(q,E,F){
 const [x,y,u,v]=E,[X,Y,U,V]=F, g=(x,y,X,Y)=>
 m(f(X)-f(x),q)&&m((x-y)*Q(X,Y)-(X-Y)*Q(x,y),q)&&m((X-x)*Q(Y,y)-(Y-y)*Q(X,x),q);
 return g(x,y,X,Y)&&g(u,v,U,V)&&g(x,y,u,v)&&g(X,Y,U,V);
}
for(const q of [pA,...ds]){
 const [E,F]=[ED,GD].map(w=>raw(w,q)),[x,y,u,v]=E,all=E.concat(F);
 assert.equal(new Set(all.map(x=>String(x<q-x?x:q-x))).size,8);
 assert.equal(m(f(E[0])+f(E[3])-f(F[0])-f(F[3]),q),0n);
 assert(reduceGatesForCRT(q,E,F));function reduceGatesForCRT(q,E,F){return gates(q,E,F)&&gates(q,[v,y,u,x],F);}
}
for(let i=0;i<2;i++){
 const q=ds[i];
 assert.deepStrictEqual(pw([1023n,-32n,32n,-1n],localZ[i],q),[1n,0n,0n,1n]);
 assert.equal(m((q-1n)/2n,localZ[i]),0n);
}
const CRTpower=29n*59n, CD=ds.reduce((a,q)=>a*q*(q*q-1n),1n), Gcode=[];
for(const a of [0n,1n])for(const b of [0n,1n]){
 const t=crt(crt(a,CRTpower,a,localZ[0]),CRTpower*localZ[0],b,localZ[1]), R5=twist(GD,"z",t,pA**5n*DC);
 assert.deepStrictEqual(raw(R5,pA2),raw(a?ED:GD,pA2));
 assert.deepStrictEqual(raw(R5,ds[0]),raw(a?ED:GD,ds[0]));
 assert.deepStrictEqual(raw(R5,ds[1]),raw(b?ED:GD,ds[1]));
 Gcode.push({R5,a});
}
const codescores=Gcode.flatMap(({R5})=>raw(R5,DC).map(x=>m(f(x),DC)));
assert.equal(new Set(codescores.map(x=>String(x<DC-x?x:DC-x))).size,16);
const Pcr=[[29n,15n],[29n,30n]], Qjet=[[[11n,33n,0n],[51n,0n,25n]],[[49n,24n,0n],[36n,0n,46n]]];
let DRetained=0;
for(const {R5,a} of Gcode){
 const i=Number(a), Smod=pA**5n*DC;
 const jets1=["z","y"].map((axis,j)=>{
  const Nj=twist(R5,axis,Pcr[i][j],pA2),B=R5.map(x=>m(x,pA2)),J=Nj.map((x,k)=>m((x-B[k])/pA,pA));
  assert.deepStrictEqual(J,Qjet[i][j]);return [m((J[0]+J[1]-J[2])*30n,pA),m((J[0]-J[1]+J[2])*30n,pA)];
 });
 const [j0,j1]=jets1,det=m(j0[0]*j1[1]-j0[1]*j1[0],pA);
 assert.equal(det,i?25n:35n);
 for(let t=0n;t<4n;t++){
  const [r,,,s]=raw(R5,Smod),U=m(r+pA2*(t*197n+102n),pA**5n),V=m(s+pA2*(t*t*373n+8n),pA**5n);
  let G=R5;const invC=inv(det*CD,pA);
  for(let j=2;j<5;j++){
   const Qp=pA**BigInt(j),[A,,,B]=raw(G,Smod);assert.equal(m(U-A,Qp),0n);assert.equal(m(V-B,Qp),0n);
   const du=m((U-A)/Qp,pA),dv=m((V-B)/Qp,pA);
   const k0=m(invC*(du*j1[1]-dv*j1[0]),pA),k1=m(invC*(dv*j0[0]-du*j0[1]),pA);
   G=twist(G,"z",Pcr[i][0]*(Qp/pA)*k0*CD,Smod);G=twist(G,"y",Pcr[i][1]*(Qp/pA)*k1*CD,Smod);
  }
  assert.deepStrictEqual(raw(G,DC),raw(R5,DC));
  const [A,,,B]=raw(G,pA**5n);assert.equal(A,U);assert.equal(B,V);DRetained++;
 }
}
console.log(JSON.stringify({jets,exactPositiveHigherRows:exacts,depthTest,primitiveTopDigits:cancellations,
 sourceDigits:raw(E0).map(x=>String(x).length),determinants:Tdet.map(String),codedOldD:String(DC),p59Codes:Gcode.length,p59DAndHighRequests:DRetained}));
