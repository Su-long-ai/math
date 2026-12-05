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

const p=1223n,qs=[47n,71n],D=qs[0]*qs[1],M=85n;
const wv=[17n,29n,41n];
const crt=(a,b,p,q)=>mod(a+p*mod((b-a)*iv(p,q),q),p*q);
const per=qs.map(q=>wv.map(w=>mod(rd(K,q)-rd(R,q)*iv(w-rd(y.H,q),q),q)));
const kv=wv.map((_,i)=>crt(per[0][i],per[1][i],...qs)+(1n+BigInt(i))*D);
const det=([a,b,c])=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const Mat=wv.map((w,i)=>[w,1n,-w*kv[i],-kv[i]]);
const [aa,bb,cc,dd]=Mat[0].map((_,i)=>(i%2?-1n:1n)*det(Mat.map(z=>z.filter((_,j)=>j!==i))));
const Kpred=rat(aa,cc),Hpred=rat(-dd,cc),Rpred=minus(rat(-bb,cc),times(Kpred,Hpred));
OK(minus(Kpred,K)[0]&&minus(Hpred,y.H)[0],'both genuine unary names nonzero exactly');
OK(D>8n*M,'packet crosses full integer B,S lift box');
for(const q of qs){
 OK(live(E,F,q)&&live(E,F2,q),'all eight actual denominator charts live');
 OK(new Set(E.concat(F).map(z=>String(mod(z,q)))).size===8,'all eight signed slots private');
 OK(mod(p,q)&&rd(R,q),'fresh prime and nonconstant finite correspondence');
 EQ(rd(Kpred,q),rd(K,q),'source names q');EQ(rd(Hpred,q),rd(y.H,q),'target names q');EQ(rd(Rpred,q),rd(R,q),'R criterion');
}
function fromRaw(B,S,x,q,t){
 const m=mod((S-B)*iv(2n,q),q),v=mod((S+B)*iv(2n,q)-x,q);
 if(!m){
   if(mod(f(x)+f(v)-t,q))return [];
   return [...Array(Number(q)).keys()].map(y=>[x,BigInt(y),mod(-BigInt(y),q),v]);
 }
 const prod=mod((t-f(x)-f(v)+m**3n)*iv(3n*m,q),q),ans=[];
 for(let y=0n;y<q;y++)if(mod(y*(m-y)-prod,q)===0n)ans.push([x,y,mod(m-y,q),v]);
 return ans;
}
function receiver(q,source){
 const act=source?E:F,xh=act[0], out=[];
 for(let B=0n;B<q;B++)for(let S=0n;S<q;S++){
   for(const Y of fromRaw(B,S,xh,q,p)){
    const W=keys(Y);
    if(!mod(W.D,q)||new Set(Y.map(String)).size!==4)continue;
    if(source){
     if(rd(rat(W.D,16n),q)!==rd(Kpred,q))continue;
     const rn=minus(y.S, times(rat(W.D,16n),plus(rat(W.J,W.D),minus(y.H,rat(2n*W.B*y.d)))));
     if(rd(rn,q)!==rd(Rpred,q))continue;
    }else{
     if(!mod(W.A*W.BB*W.J - W.A*W.BB*W.B*W.B*W.D,q))continue;
     const V=dual(Y);
     if(rd(V.H,q)!==rd(Hpred,q))continue;
     const rn=minus(V.S,times(K,plus(J,minus(V.H,rat(2n*x.B*V.d)))));
     if(rd(rn,q)!==rd(Rpred,q))continue;
    }
    out.push([B,S]);break;
   }
 }
 const W=keys(act);OK(out.some(([b,s])=>b===mod(W.B,q)&&s===mod(W.S,q)),'original physical moments survive');return out;
}
const dec=(source)=>{
 const lists=qs.map(q=>receiver(q,source)), out=[];
 for(const [B,S] of lists[0])for(const [b,s] of lists[1]){
   let d=crt(B,b,...qs);if(d>D/2n)d-=D;
   const h=crt(S,s,...qs);
   if(d>=-4n*M&&d<=4n*M&&h>=0&&h<=4n*M)out.push([d,h]);
 }
 const real=keys(source?E:F);
 OK(out.some(([b,s])=>b===real.B&&s===real.S),'original integer moment reconstruction');
 return {sizes:lists.map(a=>a.length), recovered:out.map(a=>a.map(String))};
};
console.log(JSON.stringify({p:String(p),qs:qs.map(String),D:String(D),M:String(M),w:wv.map(String),k:kv.map(String),source:dec(true),target:dec(false)}));
