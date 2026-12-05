"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("division by zero");if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]), div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1],str=x=>x[0]+"/"+x[1];
const ck=(b,s)=>{if(!b)throw Error(s)};
function sqrt(x){ck(x>=0n,"sqrt negative");let a=0n,b=x+1n;while(a+1n<b){const c=(a+b)/2n;if(c*c<=x)a=c;else b=c;}ck(a*a===x,"sqrt noninteger");return a;}
const mod=(x,p)=>(x%p+p)%p;
function inv(a,p){let r0=p,r1=mod(a,p),t0=0n,t1=1n;while(r1){const k=r0/r1;[r0,r1]=[r1,r0-k*r1];[t0,t1]=[t1,t0-k*t1];}ck(r0===1n,"inverse of nonunit");return mod(t0,p);}
function fixture(){
 const C=x=>x*x*x,rows=new Map();
 for(let a=1;a<=18;a++)for(let b=1;b<=18;b++)for(let c=1;c<=18;c++)for(let d=1;d<=18;d++){
  if(new Set([a,b,c,d]).size!==4)continue;
  const t=C(a)-C(b)-C(c)+C(d),j=a-b,k=c-d,g=C(a)-C(b);
  if(!t||j>=0||k>=0)continue;
  let l=rows.get(t);if(!l){l=[];rows.set(t,l);}
  const roots=[a,b,c,d],pair=l.find(x=>x.j!==j&&x.k!==k&&x.g!==g&&x.roots.every(y=>!roots.includes(y))&&j+c!==0);
  if(pair)return {t,Ed:[{j,k,g,roots},pair]};
  l.push({j,k,g,roots});
 }
 throw Error("no private same t fixture");
}
function solve(M){
 for(let i=0;i<M.length;i++){
  let p=i;while(p<M.length&&!M[p][i][0])p++;ck(p<M.length,"direction interpolation singular");
  [M[i],M[p]]=[M[p],M[i]];let q=M[i][i];M[i]=M[i].map(t=>div(t,q));
  for(let j=0;j<M.length;j++)if(i!==j){const t=M[j][i];M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}
 }return M.map(x=>x[M.length]);
}
function rt(x,R,A,B){
 let r0=R,r1=x,t0=0n,t1=1n;
 while(r1>A){const k=r0/r1;[r0,r1]=[r1,r0-k*r1];[t0,t1]=[t1,t0-k*t1];}
 ck(r1&&t1&&abs(t1)<=B&&gcd(r1,t1)===1n,"small rational not found");
 const y=f(r1,t1);ck(mod(y[0]-x*y[1],R)===0n,"rational reconstruction not conforming");return y;
}
function primes(Q){
 const P=[];for(let q=2;q<=Q;q++){let d=2;while(d*d<=q&&q%d)d++;if(d*d>q)P.push(BigInt(q));}return P;
}
function test(){
 const {t,Ed}=fixture(),D0=10n**32n,E0=10000n;
 const C=[];for(let c=1;c<=45&&C.length<8;c++)if(Ed.every(e=>e.j!==-c))C.push(BigInt(c));
 const es=Ed.map(e=>[BigInt(e.j),BigInt(e.k),BigInt(e.g)]), [e,v]=es;
 const dJ=e[0]-v[0],dK=e[1]-v[1],dG=e[2]-v[2],r=f(dK,dJ),sl=f(dG,dJ),a=sub(f(e[2]-BigInt(t)),mul(sl,f(e[0]))),b=sub(f(e[1]),mul(r,f(e[0])));
 const values=C.map(c=>{
  const diff=es.map(([J,K,G])=>[f(1n,J+c),f(K+D0*c**3n),f(G-BigInt(t)-E0*c*BigInt(t)*K,J+c)]),
   [J0,K0,G0]=diff[0],[J1,K1,G1]=diff[1],
   z=div(mul(sub(G0,G1),sub(mul(J0,K0),mul(J1,K1))),mul(sub(J0,J1),sub(K0,K1))),
   form=div(mul(add(sub(neg(f(E0*BigInt(t)*c*c)),div(a,r)),mul(div(add(sl,mul(f(E0*BigInt(t)),b)),r),f(c))),add(sub(b,mul(r,f(c))),f(D0*c**3n))),f((c+e[0])*(c+v[0])));
  ck(eq(z,form),"literal transformed H vs rational direction");
  return z;
 });
 const A=values.reduce((x,v)=>abs(v[0])>x?abs(v[0]):x,1n),B=values.reduce((x,v)=>v[1]>x?v[1]:x,1n);
 const pal=Array.from({length:67},(_,i)=>10n**100n+BigInt(i)), PP=primes(12000).filter(q=>q>67n&&mod(BigInt(t),q));
 const packets=values.map((v,i)=>{
  let R=1n,x=0n,N=0;const tags=[];
  for(const q of PP){if(v[1]%q===0n||es.some(e=>(e[0]+C[i])%q===0n||(e[1]+D0*C[i]**3n)%q===0n)||mod(dJ*dK,q)===0n)continue;
   const vq=mod(v[0]*inv(v[1],q),q), labels=pal.filter(h=>mod(h,q)===vq&&vq!==0n);ck(labels.length<=1,"multiple h at same c,q");
   if(!labels.length)continue;x+=R*mod((labels[0]-x)*inv(R,q),q);R*=q;N++;tags.push(String(labels[0]));if(R>2n*A*B)break;
  }
  ck(R>2n*A*B,"toy packet too small");const restored=rt(x,R,A,B);ck(eq(v,restored),"toy multitheta rational CPP");
  return {R,N,restored,tags};
 });
 const M=C.map((c,i)=>{const y=packets[i].restored;return [f(c**5n),f(c**4n),f(c**3n),f(c**2n),f(c),f(1),neg(mul(y,f(c))),neg(y),mul(y,f(c*c))];});
 const [p5,p4,p3,p2,p1,p0,d1,d0]=solve(M);ck(d1[1]===1n&&d0[1]===1n,"actual integer polynomial denominator");
 const disc=sqrt(d1[0]**2n-4n*d0[0]), J=[(d1[0]-disc)/2n,(d1[0]+disc)/2n];
 const t0=neg(div(p5,f(E0*D0))),u=div(p4,f(D0)),z=mul(f(E0),t0);ck(t0[1]===1n&&t0[0]===BigInt(t),"recovered previously unknown exact t");
 const alpha=div(z,f(D0)),beta=neg(div(u,z)),w0=neg(div(p3,f(D0))),B0=neg(div(p2,z));
 const coef=add(neg(mul(alpha,B0)),mul(u,mul(beta,beta)));
 const right=sub(add(p0,mul(beta,p1)),mul(B0,sub(mul(beta,u),w0)));
 const r0=div(right,coef),b0=add(mul(beta,r0),B0),w=add(mul(alpha,r0),w0),a0=mul(w,r0),v0=sub(mul(u,r0),mul(z,b0));
 ck(eq(neg(mul(w,b0)),p0)&&eq(add(mul(w,r0),mul(u,b0)),p1),"both remaining coefficients authenticate");
 const recovered=J.map(j=>{const K=add(mul(r0,f(j)),b0),G=add(add(mul(v0,f(j)),a0),t0);
  ck(K[1]===1n&&G[1]===1n,"genuine recovered coordinate integers");
  function chord(j,g){ck(g%j===0n,"score divisible by gap");const s=sqrt((4n*(g/j)-j*j)/3n);return [(s+j)/2n,(s-j)/2n];}
  return [...chord(j,G[0]),...chord(K[0],G[0]-t0[0])].map(Number).join(",");
 });
 ck(recovered.slice().sort().join("|")===Ed.map(e=>e.roots.join(",")).sort().join("|"),"all 8 distinct original integer roots reconstructed");
 return {t,original:Ed.map(e=>e.roots),directions:C.map(String),genuineMarks:packets.map(p=>p.N),products:packets.map(p=>String(p.R)),received:recovered};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
