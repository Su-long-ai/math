// Literal line/plane interpolation and seven genuine measurements on fixed physical roots.
'use strict';

const f=(x,k=0n)=>x**3n+k*x;
const rows=[[1n,9n,25n,26n],[82n,76n,193n,192n],[83n,85n,42n,49n],[187n,223n,142n,195n]];
function keys([x,y,u,v],k=0n){
 const j=x-y,l=u-v,g=f(x,k)-f(y,k),t=g-(f(u,k)-f(v,k)),A=j+l,B=j-l;
 const BB=x+y-u-v,S=x+y+u+v;
 const D=3n*S*S+A*A+BB*BB+3n*B*B+16n*k;
 const p0=j*l,p1=(x-u)*(y-v);
 const J=16n*t*B+32n*p0*p1; // J numerator / D
 const uf0=J; // numerator /16
 return {j,l,g,t,A,B,BB,S,D,p0,p1,J,uf0};
}
const vLine=(E,F,w)=>{
 const X=keys(E),Y=keys(F),d=Y.g*2n-Y.t;
 // target K=d/(2*A_Y), source line slope D_X/16
 const N=8n*d*(2n*X.B*Y.B+4n*Y.p0)-Y.A*X.uf0;
 const L=Y.A*X.D-8n*d; // v_star=N/L
 return {X,Y,d,N,L,num:N-w*L};
};
const mod=(x,q)=>(x%q+q)%q;
function live(E,F,q,k=0n){
 const C=keys(F,k);
 const [x,y,u,v]=E, cuts=[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];
 return [C.j,C.l,C.A,C.g,C.g-C.t,2n*C.g-C.t,...cuts.flatMap(R=>{const A=keys(R,k);return [A.j,A.l,A.g,A.g-A.t,A.j-C.j,A.l-C.l,A.g-C.g,A.p0-C.p0]})].every(x=>mod(x,q)!==0n);
}

const EQ=(a,b,m)=>{if(a!==b)throw Error(m+': '+a+' != '+b);};
const OK=(x,m)=>{if(!x)throw Error(m);};
const E=rows[0],F=rows[2],X=keys(E),Y=keys(F),old=1223n;
EQ(X.t,old,'true original old level');EQ(Y.t,old,'true common old level');
const raw=[...E,...F].flatMap(x=>[x,-x]);
EQ(new Set(raw.map(x=>mod(x,old))).size,16,'old signed raw dictionary');
EQ(new Set(raw.map(x=>mod(f(x),old))).size,16,'old signed score dictionary');
const [x,y,u,v]=E, E2=[x,u,y,v];
for(const R of [E,E2]){
 const S=keys(R), ui=S.A*(2n*S.g-S.t), vi=4n*S.p0;
 EQ(16n*ui,X.D*vi+X.J,'actual two anti-point supports define one line');
}
const z=vLine(E,F,0n);
EQ(z.N,9327936n,'exact interpolation numerator');EQ(z.L,569544n,'exact interpolation denominator');
const forecasts=[
 [401n,1000000000082n],[409n,1000000000124n],[419n,1000000000012n],
 [443n,1000000000092n],[461n,1000000000057n],[509n,1000000000123n],
 [577n,1000000000087n],
];
let prod=1n;
const inv=(a,p)=>{let x=1n;for(let j=1n;j<p-1n;j++)x=mod(x*a,p);return x;};
let crt=0n,R=1n;
for(const [q,w] of forecasts){
 let prime=true;for(let r=2n;r*r<=q;r++)if(q%r===0n){prime=false;break;}
 OK(prime&&q>=400n&&q<=800n&&w>=10n**12n&&w<10n**12n+130n,'one actual bank and forecast window');
 EQ(mod(z.N-w*z.L,q),0n,'same physical pair, literal geometric v=w');
 OK(mod(z.L*old,q)&&mod(X.D*Y.A*(X.p0-X.p1),q),'unique nonnative actual intersection');
 OK(mod(w*X.D+X.uf0,q),'u coordinate not zero');
 OK(live(E,F,q),'all four directed H have actual units');
 // Original H^+ + H^- shrunk to its actual anti numerator; then interpolate.
 const X2=keys(E2),ui=X2.A*(2n*X2.g-X2.t),u1=X.A*(2n*X.g-X.t),v1=4n*X.p0,v2=4n*X.p1;
 const k=mod((2n*Y.g-Y.t)*inv(2n*Y.A,q),q);
 const T1=mod(u1-k*(v1+2n*X.B*Y.B+4n*Y.p0),q);
 const T2=mod(ui-k*(v2+2n*X.B*Y.B+4n*Y.p0),q);
 EQ(mod((v2-w)*T1+(w-v1)*T2,q),0n,'literal two-port anti interpolation');
 crt+=R*mod((w-crt)*inv(R,q),q);R*=q;prod*=q;
}
OK(prod>2n*z.N*z.L,'same-pair CRT primes cross rational height');
EQ(mod(z.L*crt-z.N,R),0n,'common CRT rational reconstruction');
const W=z.N,Vden=z.L,U=X.D*W+X.J*Vden,Uden=16n*Vden;
const r=Y.j,s=Y.l,d=2n*Y.g-Y.t;
const Ns=2n*U*r-d*(W*16n+2n*X.B*r*Uden);
const Ds=d*(4n*r-2n*X.B)*Uden-2n*U;
EQ(Ns,s*Ds,'exact five-root terminal s ratio');
console.log(JSON.stringify({old:String(old),t:String(X.t),marks:forecasts.map(p=>p.map(String)),rational:[String(z.N),String(z.L)],CRT:String(prod),allLiteralHLive:true}));

