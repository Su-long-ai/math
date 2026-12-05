// Bilateral q forecast from a literal Möbius interpolation of two recuts on each shore.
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

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;for(;b;)[a,b]=[b,a%b];return a;}
function rat(a,b=1n){if(!b)throw Error('denom0');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const plus=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const minus=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const times=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
const iv=(x,p)=>{x=mod(x,p);if(!x)throw Error('nonunit');let z=1n;for(let i=1n;i<p-1n;i++)z=mod(z*x,p);return z;};
const rd=(a,p)=>mod(a[0]*iv(a[1],p),p);
function dual(F){
 const K=keys(F),A=K.A,B=K.BB,d=K.B;
 const T=minus(rat(K.J,K.D),rat(d*d)),H0=div(rat(A*A*B*B),T);
 const H=plus(rat(d*d),H0);
 const S=times(rat(K.D,32n),plus(rat(A*A+B*B),plus(T,H0)));
 return {K,A,B,d,T,H0,H,S};
}
const E=rows[0],F=rows[2],x=keys(E),y=dual(F),F2=[F[0],F[2],F[1],F[3]];
const K=rat(x.D,16n),J=rat(x.J,x.D);
const R=minus(y.S,times(K,plus(J,minus(y.H,rat(2n*x.B*y.d)))));

const EQ=(a,b,msg)=>{if(a!==b)throw Error(msg+': '+a+' != '+b);};
const OK=(x,msg)=>{if(!x)throw Error(msg);};
const p=1223n,q=401n;
EQ(x.t,p,'native source');EQ(y.K.t,p,'native target');OK(mod(x.t,q),'fresh q');
OK(live(E,F,q)&&live(E,F2,q),'eight literal horizontal gap/score charts live');
OK(rd(R,q),'nonconstant actual-Mobius chart');
const Q=(x,y)=>x*x+x*y+y*y;
for(const V of [F,F2]){
 const z=keys(V),k=rat(2n*z.g-z.t,2n*z.A),w=4n*z.p0;
 const L=minus(y.S,times(k,y.H));
 EQ(L.map(String).join(','),times(k,rat(w)).map(String).join(','),'physical target plane intercept is on dual line');
}
const wtest=[10000003n,10000013n,10000019n],ktest=[1000000365n,1000000223n,1000000311n];
for(let i=0;i<3;i++){
 let r=times(minus(K,rat(ktest[i])),minus(rat(wtest[i]),y.H));
 EQ(rd(r,q),rd(R,q),'three genuine finite affine correspondences');
}
const A=wtest.map((w,i)=>[w,1n,-w*ktest[i],-ktest[i]]);
const det=([a,b,c])=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const cof=A[0].map((_,i)=>(i%2?-1n:1n)*det(A.map(row=>row.filter((_,j)=>j!==i))));
const [a,b,c,d]=cof;
OK(mod(c,q),'forecast Möbius still has finite asymptotes');
for(const r of A)EQ(r.reduce((s,x,i)=>s+x*cof[i],0n),0n,'three exact cofactor equations');
const Ename=minus(rat(a),times(K,rat(c))),Fname=plus(rat(d),times(y.H,rat(c)));
OK(Ename[0]&&Fname[0],'neither exact unary numerator vanishes');
EQ(rd(Ename,q),0n,'q independently read by complete E');
EQ(rd(Fname,q),0n,'q independently read by complete F');
console.log(JSON.stringify({p:String(p),t:String(x.t),q:String(q),asymptotes:[K.map(String),y.H.map(String)],R:R.map(String),Ename:Ename.map(String),Fname:Fname.map(String)}));

