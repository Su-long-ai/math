'use strict';
// Genuine p|t equality of two ordered four-root blocks. Arithmetic is exact at the tested primes.
const mod=(x,p)=>(x%p+p)%p;
function group(p,k,S,ell) {
  const M=x=>mod(x,p), C=x=>[M(x),0,0], zero=C(0), one=C(1), eq=(x,y)=>x.every((u,i)=>u===y[i]);
  const add=(x,y)=>x.map((u,i)=>M(u+y[i])), neg=x=>x.map(u=>M(-u)), sub=(x,y)=>add(x,neg(y));
  function mul(x,y) {
    const a=[0,0,0,0,0]; for(let i=0;i<3;i++)for(let j=0;j<3;j++)a[i+j]+=x[i]*y[j];
    for(let j=4;j>=3;j--){a[j-3]+=a[j]*S;a[j-2]-=a[j]*k}
    return a.slice(0,3).map(M);
  }
  const q=p**ell;
  function pow(x,e){let y=one;while(e){if(e%2)y=mul(y,x);x=mul(x,x);e=Math.floor(e/2)}return y}
  function div(x,y){if(eq(y,zero))throw Error('zero denominator');return mul(x,pow(y,q-2))}
  function rt(x){const y=pow(x,(q+1)/4);return eq(mul(y,y),x)?y:null}
  function sum(P,Q){if(!P)return Q;if(!Q)return P;const [x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(add(y,v),zero))return null;
    const a=eq(x,u)?div(mul(C(3),mul(x,x)),mul(C(2),y)):div(sub(v,y),sub(u,x));
    const w=sub(sub(mul(a,a),x),u);return [w,sub(mul(a,sub(x,w)),y)]}
  function desc(X){const F=sub(mul(X,mul(X,X)),C(432)),y=rt(F);if(y)return {P:[X,y],mode:'split'};
    if(eq(X,zero))return {P:null,mode:'twist'};const yg=rt(div(F,C(-3)));if(!yg)throw Error('twist nonsquare');
    const u=sub(X,div(mul(C(4),F),mul(C(3),mul(X,X))));
    return {P:[u,div(neg(mul(yg,add(X,mul(C(2),u)))),X)],mode:'twist'}}
  const sigma=P=>P&&P.map(x=>pow(x,p));
  function descended(lam){let {P,mode}=desc(mul(C(-12),lam));if(P&&!eq(mul(P[1],P[1]),sub(mul(P[0],mul(P[0],P[0])),C(432))))throw Error('E equation');
    let Q=null;for(let i=0;i<ell;i++){Q=sum(Q,P);P=sigma(P)}if(Q&&!Q.every(c=>eq(c,pow(c,p))))throw Error('Frobenius');
    let T=null;for(let j=1;j<=p+1;j++){T=sum(T,Q);if(!T)return {ell,mode,order:j}}throw Error('order')}
  return {C,div,sub,descended};
}
function evaluate(p,k,h,j){const f=x=>x**3+k*x,lag=v=>f(v[0])-f(v[1])-f(v[2])+f(v[3]), t=lag(h);
  if(!t||t!==lag(j)||t%p||new Set(h.concat(j)).size!==8||new Set(h.concat(j).map(x=>mod(f(x),p))).size!==8)return;
  const xs=[h[0],-h[1],-h[2],-j[0],j[1]],out=[];
  for(let a=0;a<3;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++){if(c<3)continue;
    const w=[xs[a],xs[b],xs[c]], S=mod(w.reduce((s,v)=>s+f(v),0),p);if(mod(-4*k**3-27*S*S,p)===0)return;
    const rs=Array.from({length:p},(_,r)=>r).filter(r=>mod(f(r)-S,p)===0),ell=rs.length?1:3, G=group(p,k,S,ell);
    const v=rs.length?G.C(rs[0]):[0,1,0];for(let i=0;i<3;i++) {const H=w[(i+1)%3]+w[(i+2)%3];if(!mod(H,p))return;
      out.push(G.descended(G.div(G.sub(G.C(w[i]),v),G.C(H))))}
  }
  const gcd=(a,b)=>b?gcd(b,a%b):a, gen=out.reduce((s,z)=>s*z.order/gcd(s,z.order),1);
  return {p,k,h,j,t,ports:out.length,split:out.filter(t=>t.mode==='split').length,twisted:out.filter(t=>t.mode==='twist').length,
    cubic_orbit:out.filter(t=>t.ell===3).length,group_order:gen};
}

const fixtures=[
 [59,0,[10,28,14,30],[1,2,4,15],[3304,19,8,0,60]],
 [83,0,[20,13,1,2],[8,25,28,35],[5810,13,14,0,84]],
 [59,-3,[2,3,19,25],[1,10,16,24],[8732,18,9,21,60]],
 [83,1,[2,4,8,12],[1,10,18,20],[1162,15,12,3,84]]
];
for(const [p,k,h,j,expect] of fixtures){const r=evaluate(p,k,h,j);if(!r||r.ports!==27||JSON.stringify([r.t,r.split,r.twisted,r.cubic_orbit,r.group_order])!==JSON.stringify(expect))throw Error('fixture '+p+','+k);console.log(JSON.stringify(r))}
