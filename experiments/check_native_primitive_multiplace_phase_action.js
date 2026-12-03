'use strict';
function run(){
  const A=(z,m)=>{if(!z)throw Error(m);};
  const m=(a,p)=>(a%p+p)%p, f=(x,k=0)=>x**3+k*x, R=(a,b,k=0)=>a*a+a*b+b*b+k;
  const inv=p=>{const v=Array(p).fill(0);v[1]=1;for(let i=2;i<p;i++)v[i]=m(-Math.floor(p/i)*v[p%i],p);return v;};
  function port([x,y],[a,v],p,I,k=0) {
    const j=x-y,q=a-v,h=j-q,rr=a-x,s=v-y,g=m(f(x,k)-f(y,k),p),d=m(f(a,k)-f(v,k),p),t=m(g-d,p);
    if(![j,q,h,rr,s,g,d,t].every(x=>m(x,p)))return null;
    const N=m(m(f(a,k)-f(x,k),p)*m(j*j*R(a,v,k)-g*q,p),p);
    const D=m(m(j*g,p)*m(rr*R(v,y,k)-s*R(a,x,k),p),p);
    if(!N||!D)return null;
    return {H:m(m(rr*t,p)*I[m(h,p)],p),R:m(m(q*t,p)*I[m(h,p)],p),Q:m(N*I[D],p),t};
  }
  const clean=(S,p)=>new Set(S.map(x=>m(x*x,p))).size===S.length;
  function safe([x,y,u,v],p) {
    return clean([x,y,u,v],p) &&
      [x-y-u+v,x-y+u-v,x+y-u,x+y-v,u+v-x,u+v-y,x+y+u+v].every(t=>m(t,p));
  }
  function record([x,y,u,v],[a,b,w,z],p,I,k=0) {
    const X=port([x,y],[a,b],p,I,k),Y=port([z,w],[v,u],p,I,k),Z=port([u,v],[w,z],p,I,k);
    if(!X||!Y||!Z)return null;
    const H=m(X.H+Y.H,p),Q=m(X.Q*Y.Q,p),G=m(f(x,k)-f(y,k),p),D=m(f(a,k)-f(b,k),p);
    const j=x-y,q=a-b,l=u-v,s=w-z,aa=a-x,bb=b-y,cc=w-u,dd=z-v;
    const v1=m(f(v,k)-f(z,k),p),v2=m(f(u,k)-f(w,k),p);
    const G2=m(f(u,k)-f(v,k),p),D2=m(f(w,k)-f(z,k),p);
    const L=port([x,a],[y,b],p,I,k),K=port([z,v],[w,u],p,I,k);
    A(v1&&v2&&G&&D,"gauge units");
    A(Y.t===m(-X.t,p) && Z.t===Y.t,"native oppositely oriented active levels");
    A(H===m(m(X.t*(bb*dd-aa*cc),p)*I[m((j-q)*(l-s),p)],p),"literal cleared graph voltage");
    A(Q===m(m(m(X.Q*Z.Q,p)*m(G2*I[D2],p),p)*m(v1*I[v2],p),p),"true phase with the original row gauge");
    if(!L||!K)return null;
    A(m(Q*L.Q*K.Q,p)===1&&m(H+L.R+K.R,p)===0,"transverse actual recut label is rational conjugate");
    return [H,Q,m(m(G*D2,p)*m(I[D]*I[G2],p),p)];
  }

  const primes=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
  const invs=Object.fromEntries(primes.map(p=>[p,inv(p)]));
  let found,seen=new Map(),tested=0;
  const priv=(v,r)=>new Set(v.map(x=>m(x,r))).size===v.length;
  outer:for(let j=2;j<=60;j++)for(let i=1;i<j;i++)for(let l=2;l<=60;l++)for(let k=1;k<l;k++){
    let x=[i,j,k,l];if(new Set(x).size!==4)continue;
    let S=i**3+j**3,t=S-k**3-l**3,L=i+j-k-l,U=i*i+j*j-k*k-l*l;if(!t||!L)continue;
    let pp=primes.filter(p=>p>=23&&t%p===0);if(!pp.length)continue;
    let key=t+';'+L,K=(i-k)*(i-l)*(j-k)*(j-l);
    for(let [y,S0,U0,K0] of seen.get(key)||[]){
      let d=U-U0,H=S-S0;if(!d||!H||K===K0||!priv([...x,...y],10**7))continue;
      let p=pp.find(p=>H%p!==0&&priv([...x,...y],p)),q=primes.find(q=>q>=19&&H%q===0&&t%q!==0&&priv([...x,...y],q));if(!p||!q)continue;
      let rs=primes.filter(r=>r!==p&&r!==q&&d%r===0&&t%r!==0&&L%r!==0&&K%r!==0&&m(16*K-L**4,r)!==0);
      if(rs.length<2)continue;tested++;
      let xx=[x[0],x[2],x[1],x[3]],yy=[y[0],y[2],y[1],y[3]];
      let ord=(a,o)=>[a[o&1?2:0],a[o&2?3:1],a[o&1?0:2],a[o&2?1:3]];
      for(let a=0;a<4;a++)for(let b=0;b<4;b++){let X=ord(xx,a),Y=ord(yy,b), marks=[];
        for(let r of rs){let v=record(X,Y,r,invs[r]);if(v)marks.push([r,...v.slice(0,2)]);}
        if(marks.length>=2){found={x,y,p,q,t,H,L,U:[U,U0],K:[K,K0],common_orientation:[a,b],r_H_Q:marks};break outer}
      }
    }
    if(!seen.has(key))seen.set(key,[]);seen.get(key).push([x,S,U,K]);
  }
  if(!found)throw Error('no mixed two-prime collision');
  // Signed, non-product weights on genuine LOCAL voltage/quotient supports.
  // Cross-place combinations below test the CRT linear algebra, not global lifts of every combination.
  const A0=[2,55,53,59],rs=[11,13],sg=[1,-1,1,-1];
  function localLabels(p){
    const tags=A0.map(z=>m(z,p)), mom=(z,k)=>m(z.reduce((a,v,i)=>a+sg[i]*v**k,0),p);
    const list=[],used=new Set();
    for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
      let v=[a,b,c,d];if(![1,2,3].every(k=>mom(v,k)===mom(tags,k)))continue;
      let z=record(tags,v,p,invs[p]);if(!z||used.has(z.slice(0,2).join(',')))continue;
      used.add(z.slice(0,2).join(','));list.push(z.slice(0,2));
    }return list;
  }
  const supports=rs.map(localLabels);if(supports.some(z=>z.length<2))throw Error('too few physical local labels');
  const Hsup=supports.map(z=>z.slice(0,Math.min(z.length,4)));
  const rows=Hsup[0].flatMap((a,i)=>Hsup[1].map((b,j)=>({local:[a,b],w:(i+2)*(j+1)+(i===j?-7:0)})));
  // Exact numerator for norm-square after applying the tensor of the two independent
  // nonprincipal H,Q projectors: each local Gram entry is ((p*[a=b])-1)*((p-1)*[s=t]-1)/(p(p-1)).
  let den=rs.reduce((a,r)=>a*r*(r-1),1),num=0,W2=0;
  for(const a of rows){W2+=a.w*a.w;for(const b of rows){
    let k=1;for(let i=0;i<2;i++){let r=rs[i],u=a.local[i],v=b.local[i];k*=(r*(u[0]===v[0])-1)*((r-1)*(u[1]===v[1])-1);}num+=a.w*b.w*k;
  }}
  let factors=Hsup.map((T,i)=>{let r=rs[i],cs={},hs=new Set();for(let [h,q] of T){hs.add(h);cs[h]=(cs[h]||0)+1;}return 1-hs.size/r-Math.max(...Object.values(cs))/(r-1);});
  if(factors.some(a=>a<=0)||num/den+1e-9<W2*factors[0]*factors[1])throw Error('CRT projection not bounded below');
  return {found,tested,local_label_counts:supports.map(x=>x.length),nonproduct_weight_L2_squared:W2,exact_projected_L2_squared:[num,den],local_gram_lower:factors};

}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));