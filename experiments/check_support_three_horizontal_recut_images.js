// Exact modular certificates for the three-H image and 3-linear noncompression proofs.
'use strict';
{

const polys={
 add(a,b,mode=1n){const c=Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+mode*(b[i]||0n));while(c.length&&c.at(-1)===0n)c.pop();return c;},
 mul(a,b){if(a.length===0||b.length===0)return [];const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;},
 scale(a,k){return a.map(x=>x*k);},
};
const {mul,add,scale}=polys;
function divide(root,pol){let c=Array(pol.length-1).fill(0n);for(let i=c.length-1;i>=0;i--)c[i]=pol[i+1]+(c[i+1]||0n)*root;return pol[0]+root*c[0]===0n?c:null;}
function Bbad(E){
 const [x,y,u,v]=E,j=x-y,k=u-v,J=x-u,L=y-v,p=j*k,G=x**3n-u**3n,g=x**3n-y**3n;
 const bad=[[0n,1n],[-J,1n],[-p,L],[-p,0n,1n],[p,0n,1n],[-G,0n,0n,1n],[-4n*G,0n,0n,1n],[-(p**3n),0n,0n,G],[-(p**3n),0n,0n,4n*G]];
 for(const X of E.flatMap(x=>[x,-x]))for(const a of [-1n,1n]){
  bad.push([-G,3n*X*X,3n*a*X,1n]);bad.push([p**3n,3n*a*p*p*X,3n*p*X*X,-G]);
 }
 for(const a of [-1n,1n])for(const b of [-1n,1n]){
  const A=[0n,3n],B=[0n,0n,3n*a],C=[-G,0n,0n,1n],D=[0n,0n,3n*p],F=[0n,3n*b*p*p],Z=[p**3n,0n,0n,-G];
  const i=add(mul(A,Z),mul(C,D),-1n),l=add(mul(A,F),mul(B,D),-1n),w=add(mul(B,Z),mul(C,F),-1n);
  bad.push(add(mul(i,i),mul(l,w),-1n));
 }
 const dx=k*u*u*v*v+j*y*y*u*u,dy=k*u*u*v*v+j*x*x*v*v;
 const du=x*x*(k*v*v+j*y*y),dv=y*y*(k*u*u+j*x*x);
 const jp=dx-dy,kp=du-dv,gp=3n*x*x*dx-3n*y*y*dy;
 const L0=-2n*G*gp*j*k+(g*g-G*G)*(kp*j-jp*k),Dl=(g*g-G*G)*j*k;
 bad.push([-L0*j*k-2n*Dl*(jp*k-kp*j),L0*(k-j)-2n*Dl*(jp+kp),L0]);
 let P=bad.reduce(mul,[1n]);if(!P.length)throw Error("identically bad");
 for(const a of [j,-k]){let q;while(q=divide(a,P))P=q;}
 const av=(g+G)*k,bv=(g-G)*j;
 return {j,k,P,av,bv};
}


const p=1009,m=x=>((x%p)+p)%p;
function pw(a,k){let v=1;a=m(a);while(k){if(k%2)v=m(v*a);k=Math.floor(k/2);a=m(a*a);}return v;}
const iv=x=>{x=m(x);if(!x)throw Error("zero");return pw(x,p-2);};
function tr(a){while(a.length&&!a.at(-1))a.pop();return a;}
function ad(a,b,w=1){return tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>m((a[i]||0)+w*(b[i]||0))));}
function mu(a,b){if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return tr(c);}
function re(a,b){a=a.slice();let r=iv(b.at(-1));while(a.length>=b.length){let h=m(a.at(-1)*r),k=a.length-b.length;for(let i=0;i<b.length;i++)a[k+i]=m(a[k+i]-h*b[i]);tr(a);}return a;}
function gcd(a,b){while(b.length)[a,b]=[b,re(a,b)];return a.length?a.map(x=>m(x*iv(a.at(-1)))):[];}
function rb(E){
 const {j,k,P,av,bv}=Bbad(E), J=Number(j),K=Number(k),a=Number(av),b=Number(bv),L=P.map(x=>m(Number(x%BigInt(p)))),D=P.length-1;
 if(!L.at(-1))throw Error("deg B falls");
 const evalB=(u)=>{
   const q0=m(b*u*K*K-a*J*J),q1=m(2*(b*u*K+a*J)),q2=m(b*u-a);
   const [c=0,d=0]=re(L,[q0,q1,q2]);
   return m(pw(q2,D)*m(c*c-iv(q2)*m(c*d*q1-d*d*q0)));
 };
 const us=[];
 for(let u=0;us.length<D+1;u++)if(m(b*u-a)!==0)us.push(u);
 let vals=us.map(evalB),out=[],h=[1];
 for(let j=0;j<us.length;j++){
  out=ad(out,h,vals[0]);
  h=mu(h,[m(-us[j]),1]);
  vals=vals.slice(1).map((x,i)=>m((x-vals[i])*iv(us[j+i+1]-us[i])));
 }
 if(out.length!==D+1)throw Error("resultant deg falls");
 return mu(out,[m(-a),m(b)]);
}
const E1=[12n,9n,10n,1n],E2=[16n,9n,15n,2n],P=rb(E1),Q=rb(E2);

const g=gcd(P,Q);if(P.length!==159||Q.length!==155||g.join(',')!=='1')throw Error("non-universal bad ratio certificate");
console.log(JSON.stringify({badDegrees:[P.length-1,Q.length-1],coprimeMod:p,gcd:g}));


}
{

const p=101,t=126%p,m=x=>((x%p)+p)%p;
function inv(x){x=m(x);if(!x)throw Error("zero");let a=1,k=p-2;for(;k;k>>=1){if(k&1)a=m(a*x);x=m(x*x);}return a;}
const add=(a,b)=>a.map((x,i)=>m(x+b[i])),sub=(a,b)=>a.map((x,i)=>m(x-b[i]));
const mul=(a,b)=>a.map((x,i)=>m(i===0?x*b[0]:x*b[0]+a[0]*b[i]));
const div=(a,b)=>{const r=inv(b[0]),rr=m(-r*r);return mul(a,b.map((x,i)=>i===0?r:m(rr*x)));};
const cube=x=>mul(x,mul(x,x));
const ct=Array(p).fill(0);for(let u=0;u<p;u++)ct[m(u**3)]=u;
const coord=(v,i)=>[v,...Array.from({length:6},(_,j)=>j===i?1:0)];
function make(a,b,c,offset){
 const d=ct[m(t-a**3+b**3+c**3)];if(!d||new Set([a,b,c,d]).size!==4)return null;
 let e=coord(d,-1),r=inv(d*d);
 [e[1+offset],e[2+offset],e[3+offset]]=[m(-r*a*a),m(r*b*b),m(r*c*c)];
 return [coord(a,offset),coord(b,offset+1),coord(c,offset+2),e];
}
const cuts=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];
function H([x,y,u,v],[a,b,c,d]){
 const j=sub(x,y),k=sub(u,v),g=sub(cube(x),cube(y));
 const r=sub(a,b),s=sub(c,d),G=sub(cube(a),cube(b));
 return div(mul(sub(g,G),sub(mul(j,k),mul(r,s))),mul(sub(j,r),sub(k,s)));
}
function ds(a,b,c){return m(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]));}
let seed=173;function R(){seed=(Math.imul(1664525,seed)+1013904223)|0;return (seed>>>0)%(p-1)+1;}
const I=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)I.push([i,j,k]);
function insert(A,a){
 for(let i=0;i<a.length;i++){
  if(!a[i])continue;
  if(!A[i]){const u=inv(a[i]);A[i]=a.map(x=>m(x*u));return;}
  for(let j=i+1;j<a.length;j++)a[j]=m(a[j]-a[i]*A[i][j]);
  a[i]=0;
 }
}


const H0=126,N=260,plusPairs=new Map(),arena=[];
for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++){
  const T=a**3+b**3;
  if(plusPairs.has(T))plusPairs.get(T).push([a,b]);else plusPairs.set(T,[[a,b]]);
}
for(const [s,pos] of plusPairs){
 const neg=plusPairs.get(s-H0);if(!neg)continue;
 for(const [a,d] of pos)for(const [b,c] of neg)if(new Set([a,b,c,d]).size===4)arena.push([a,b,c,d]);
}
const source=[1,3,4,6];if(source[0]**3-source[1]**3-source[2]**3+source[3]**3!==H0)throw Error('source');
const E=make(...source.slice(0,3),0),A=[],B=[];let n=0;
for(const F0 of arena){
 if(new Set(source.concat(F0)).size!==8)continue;
 if(F0[0]**3-F0[1]**3-F0[2]**3+F0[3]**3!==H0)throw Error('target');
 const F=make(...F0.slice(0,3).map(m),3);
 if(!F)continue;
 let Hs;try{Hs=cuts(E).slice(0,2).flatMap(e=>cuts(F).map(f=>H(e,f)));}catch{continue;}
 if(Hs.some(h=>!h[0]))continue;
 const Z=I.map(J=>ds(...J.map(i=>Hs[i].slice(1,4)))),Y=I.map(J=>ds(...J.map(i=>Hs[i].slice(4))));
 insert(A,Z);insert(B,Y);n++;
 if(A.filter(Boolean).length===56&&B.filter(Boolean).length===56)break;
}
if(n!==56||A.filter(Boolean).length!==56||B.filter(Boolean).length!==56)throw Error("3-linear wedge certificate");
console.log(JSON.stringify({exactLevel:H0,source,actualPairs:n,rankEach:56,mod:p}));

}

// Verify the two-key anti-reversal equivalence on real nonzero-level atoms.
{
 function check(p,kap){
 const f=x=>x*x*x+kap*x,m=x=>((x%p)+p)%p;
 const inv=x=>{let r=1;for(let i=1;i<p-1;i++)r=m(r*x);return r;};
 const qinv2=inv(2),groups=new Map();
 for(let a=2;a<=22;a++)for(let b=2;b<=22;b++)for(let c=b+1;c<=22;c++)for(let d=a+1;d<=22;d++){
   let t=f(a)-f(b)-f(c)+f(d);
   if(t===0||new Set([a,b,c,d]).size!==4)continue;
   let R=groups.get(t);if(!R)groups.set(t,R=[]);R.push([a,b,c,d]);
 }
 let hits=0,checks=0;
 out: for(const [t,rows] of groups)for(let a=0;a<rows.length;a++)for(let b=a+1;b<rows.length;b++){
   const [x,y,u,v]=rows[a], [a0,b0,c0,d0]=rows[b]; if(new Set([x,y,u,v,a0,b0,c0,d0]).size!==8)continue;
   const r=a0-b0,s=c0-d0,G=f(a0)-f(b0);
   const S=x+y+u+v,A1=x-y+u-v,A2=x+y-u-v,B=x-y-u+v,C=r+s,D=r-s;
   const de=3*S*S+A1*A1+A2*A2+3*B*B+16*kap;
   const te=A1*A2*(2*A1*A2+6*S*B);
   const cof=m((A1*A1-A2*A2)*de);if(!cof)continue;
   const hh=[x,y,u,v];
   const cuts=[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];
   let H=[];
   for(const [a1,b1,c1,d1] of cuts){
    const J=a1-b1,K=c1-d1,g=f(a1)-f(b1);
    const den=m((J-r)*(K-s)),num=m(m(g-G)*m(J*K-r*s));
    if(!den||!num)break;
    H.push(m(num*inv(den)));
   }
   if(H.length!==4||!m(r*s*G*(G-t)))continue;
   const value=!m(H[0]+H[2])&&!m(H[1]+H[3]);
   const target=!m(16*G-8*t-de*C) && (!m(C)||!m(m(de)*m((2*r-B)*(2*s+B))-m(te)));
   if(value!==target)throw Error('anti reversal equivalence');
   checks++;if(value)hits++;
   if(checks===7000)break out;
 }
 if(checks<1000||hits<1)throw Error('insufficient genuine anti tests');
 return {p,kap,checks,hits};
 }
 console.log(JSON.stringify([check(19,-3),check(23,0),check(31,7)]));
}

