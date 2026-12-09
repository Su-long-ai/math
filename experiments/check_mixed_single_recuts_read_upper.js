'use strict';
// Run: node experiments/check_mixed_single_recuts_read_upper.js
(function(out){
 const ck=(p,m)=>{if(!p)throw Error(m);};
 // Actual original eight-root mark, non-split field (prime-ideal obstruction 13).
 const [a,y,A,Y]=[46,8,48,24], [b,v,U,V]=[150,128,131,99];
 const f=x=>x*x*x,G=f(a)-f(y),L=f(A)-f(Y),j=a-y,r=A-Y,t=G-f(b)+f(v);
 ck(G-L===56&&G-L===f(b)-f(v)-f(U)+f(V)&&t%17===0&&t%167===0,'actual old/fresh stock');
 ck((j*(b-v)-r*(U-V))%17===0&&t!==0,'actual mixed marked');
 let result;
 for(let p=5;p<=251;++p){
   if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(s=>p%s===0))continue;
   if(r%p===0||j%p===0||G%p===0)continue;
   const md=x=>((x%p)+p)%p,k=[0,1,0],z=[0,0,0],cc=x=>[md(x),0,0];
   if(Array.from({length:p},(_,x)=>md(x*x*x-3*b*x*x+3*b*b*x-G)).includes(0))continue;
   const plus=(u,v)=>u.map((x,i)=>md(x+v[i])), neg=u=>u.map(x=>md(-x)),minus=(u,v)=>plus(u,neg(v));
   const mp=(u,v)=>{const w=[0,0,0,0,0];for(let i=0;i<3;++i)for(let j=0;j<3;++j)w[i+j]=md(w[i+j]+u[i]*v[j]);
     for(let i=4;i>=3;--i){let t=w[i];w[i-1]=md(w[i-1]+3*b*t);w[i-2]=md(w[i-2]-3*b*b*t);w[i-3]=md(w[i-3]+G*t);}
     return w.slice(0,3);};
   const eq=(u,v)=>u.every((x,i)=>x===v[i]);
   const pw=(u,m)=>{let v=cc(1);while(m){if(m&1n)v=mp(v,u);u=mp(u,u);m>>=1n;}return v;};
   const P=BigInt(p), inv=u=>pw(u,P**3n-2n), s=mp(k,cc(md(j*pw(cc(r),P-2n)[0])));
   const d=mp(minus(cc(4*L),pw(s,3n)),inv(mp(cc(3),s)));
   if(!eq(pw(d,(P**3n-1n)/2n),cc(-1)))continue;
   const emb=u=>[u,z], co=u=>emb(cc(u));
   const add=(x,y)=>[plus(x[0],y[0]),plus(x[1],y[1])], sub=(x,y)=>[minus(x[0],y[0]),minus(x[1],y[1])];
   const mu=(x,y)=>[plus(mp(x[0],y[0]),mp(d,mp(x[1],y[1]))),plus(mp(x[0],y[1]),mp(x[1],y[0]))];
   const equal=(x,y)=>eq(x[0],y[0])&&eq(x[1],y[1]);
   const power=(x,m)=>{let y=co(1);while(m){if(m&1n)y=mu(y,x);x=mu(x,x);m>>=1n;}return y;};
   const hi=co(pw(cc(2),P-2n)[0]), c3=x=>power(x,3n), vv=sub(co(b),emb(k));
   const Z=mu(hi,add([z,cc(1)],emb(s))), VV=mu(hi,sub([z,cc(1)],emb(s)));
   const prod=(...v)=>v.reduce((a,b)=>mu(a,b),co(1));
   const I=(C,J,K,R,S)=>prod(C,sub(J,R),K,S,sub(K,S),sub(mu(J,K),mu(R,S)));
   const I01=I(add(co(G-f(A)),c3(Z)),co(j),emb(k),sub(co(A),Z),sub(co(Y),VV));
   const I10=I(co(f(a)-f(b)-L),co(a-b),sub(co(y),vv),co(r),emb(s));
   const orbit=x=>{let y=power(x,P),d=1;while(!equal(x,y)&&d<7){y=power(y,P);++d;}return d;};
   if(orbit(I01)!==6||orbit(I10)!==3)continue;
   result={p,I01,I10,orbit01:orbit(I01),orbit10:orbit(I10)};break;
 }
 ck(!!result,'actual marked specialization has degrees 6 and 3 for its two singly transposed words');
 out(JSON.stringify({result:'PASS',actual:{old:167,fresh:17,t,...result}}));
})(typeof text==="function"?text:console.log);
