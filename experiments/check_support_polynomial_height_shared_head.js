
'use strict';
function test(){
 const P=191,Q=107,R=P*Q,h=35, p0=[9,10,12],q0=[9,10,12],N=BigInt(R)**4n+1n;
 const A=(z,m)=>{if(!z)throw Error(m||'assert');},mod=(z,p)=>(z%p+p)%p;
 const pow=(a,e,p)=>{let r=1;for(;e;e>>=1,a=a*a%p)if(e&1)r=r*a%p;return r;};
 const ci=(a,b,p)=>mod(a*pow(b,p-2,p),p), sc=(x,o)=>x[0]+x[1]-x[2];
 const diff=(a,b)=>a.map((x,i)=>x-b[i]),eq=(a,b)=>a.every((x,i)=>x===b[i]);
 function tangent(A0,v,p){
  const [x,y,z]=A0,V=[mod(v[0],p),mod(v[1],p),ci(x*x*v[0]+y*y*v[1],mod(z*z,p),p)];
  const k=ci(3*sc(V.map((w,i)=>w*w*A0[i])),mod(sc(V.map(w=>w*w*w)),p),p);
  return A0.map((x,j)=>mod(x-k*V[j],p));
 }
 function secant(A0,B0,p){const L=diff(B0,A0);
  const k=ci(3*sc(L.map((v,i)=>v*A0[i]**2)),mod(sc(L.map(v=>v**3)),p),p);
  return A0.map((z,i)=>mod(z+k*L[i],p));
 }
 function tree(F,p){
  const r0=ci(11,7,p),O=[r0,1,r0],d0=diff(O,p0).slice(0,2);
  A(eq(tangent(p0,d0,p),O));
  let opt=[];for(let r=1;r<p;r++)if(r!==r0&&r!==mod(-r0,p)&&!mod(r*r*(F[0]-F[2])+F[1]-1,p))opt.push(r);
  if(!opt.length)return null;
  for(const r of opt){
    const R0=[r,1,r];
    for(let t=0;t<p;t++){
      let a,b;try{a=tangent(O,[1,t],p);if(a[1]===1)continue;b=secant(a,R0,p);if(b[1]===1||eq(a,b))continue;}
      catch{continue;}
      if(eq(secant(a,b,p),R0)&&eq(tangent(R0,diff(F,R0),p),F))return [d0,diff(a,O).slice(0,2),diff(b,O).slice(0,2),diff(F,R0).slice(0,2)];
    }
  }
  return null;
 }
 const tQ=tree(q0,Q);A(tQ,'old q anchor replant');
 const mat=(a,b,c)=>{const x=mod(h*h+h*a+a*a,P),y=mod(b*b+b*c+c*c,P);return [1,x,y,mod(x*x,P),mod(x*y,P),mod(y*y,P)];};
 function rank(S){const A=S.map(x=>x.slice());let d=0;
   for(let j=0;j<6&&d<A.length;j++){
     let i=d;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;
     [A[d],A[i]]=[A[i],A[d]];
     for(let r=d+1;r<A.length;r++){const c=ci(A[r][j],A[d][j],P);for(let l=j;l<6;l++)A[r][l]=mod(A[r][l]-c*A[d][l],P);}
     d++;
   }return d;
 }
 const cubeInv=Array(P);for(let x=0;x<P;x++)cubeInv[mod(x*x*x,P)]=x;
 const choices=[];for(let round=0;round<12;round++){
   const A0=choices.slice(round-round%6).map(({F})=>mat(...F));let ans;
   for(let a=2;a<P&&!ans;a++)if(!choices.some(x=>x.F[0]===a))
    for(let b=1;b<P&&!ans;b++){
     const c=cubeInv[mod(a*a*a+b*b*b-1,P)];
     if(!c||new Set([h,a,b,c].map(z=>Math.min(z,P-z))).size!==4)continue;
     const F=[a,b,c],T=tree(F,P);
     if(T&&rank(A0.concat([mat(...F)]))===A0.length+1)ans={F,T};
    }
   A(ans,'native cofactor rank');choices.push(ans);
 }
 const crt=(x,y)=>{for(let z=mod(x,P);z<R;z+=P)if(z%Q===mod(y,Q))return z;throw Error('crt');};
 const rt=(p)=>Array.from({length:p},(_,s)=>s).find(s=>!mod(8991-16200*s+7280*s*s,p));
 const eta=(16200-Math.sqrt(622080))/14560+1e-8;
 function num(r,re){const d=BigInt(Math.round(re*Number(N)));return d+BigInt(mod(r*Number(N%BigInt(R))-Number(d%BigInt(R)),R));}
 const en=num(crt(rt(P),rt(Q)),eta);
 const gcd=(a,b)=>{while(b){const c=a%b;a=b;b=c;}return a<0n?-a:a;};
 const primitive=E=>{let g=E.reduce(gcd);if(E[E.length-1]<0n)g=-g;return E.map(x=>x/g);};
 const fm=(a,b)=>a[0]*b[0]+a[1]*b[1]-a[2]*b[2]-(a.length===4?a[3]*b[3]:0n);
 function tanI(E,u,v){
  const [a,b,c,d]=E,T=primitive([u*c*c,v*c*c,a*a*u+b*b*v]);
  const f=fm(T.map(x=>x*x),T);
  const s=3n*fm([a,b,c],T.map(x=>x*x));
  A(f!==0n,'hom tangent not contained');
  return primitive([a*f-s*T[0],b*f-s*T[1],c*f-s*T[2],d*f]);
 }
 function secI(E,F){
  const k=fm(E.map(z=>z*z),F),l=fm(E,F.map(z=>z*z));
  const U=l===0n&&k===0n;A(!U,'hom secant not contained');
  return primitive(E.map((z,i)=>l*z-k*F[i]));
 }
 const base=[9n,10n,12n,1n],other=tanI(base,N,en);
 function reduce(E,p){const z=Number(E[3]%BigInt(p));A(z!==0);return E.slice(0,3).map(x=>ci(Number(x%BigInt(p)),mod(z,p),p));}
 A(eq(reduce(other,P),p0)&&eq(reduce(other,Q),q0),'mod p,q flex');
 const focus=[choices[0],choices[5],choices[11]],all=[];
 for(const {F,T} of focus){
   const param=k=>[num(crt(T[k][0],tQ[k][0]),1),num(crt(T[k][1],tQ[k][1]),eta)];
   const m0=tanI(base,...param(0)),m1=tanI(other,...param(0));
   const n0=tanI(m0,...param(1)),n1=tanI(m1,...param(2)),r=secI(n0,n1),V=tanI(r,...param(3));
   A([other,m0,m1,n0,n1,r,V].flat().every(x=>x>0n),'exact positive homogeneous nodes');
   A(fm(V,V.map(x=>x*x))===0n,'exact fixed-head cubic');
   A(eq(reduce(V,P),F)&&eq(reduce(V,Q),q0),'literal simultaneous lift');
   all.push({F,heightDigits:String(V[3]).length});
 }
 return {P,Q,h,twelveNative:choices.map(x=>x.F),ranks:[rank(choices.slice(0,6).map(x=>mat(...x.F))),rank(choices.slice(6).map(x=>mat(...x.F)))],threeExactLifts:all};
}
console.log(JSON.stringify(test(),null,2));
