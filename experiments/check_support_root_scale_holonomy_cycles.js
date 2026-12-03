// Genuine four-position exact-t A08 cycle: orientation, old weights and trace identity.
// Run: node experiments/check_support_root_scale_holonomy_cycles.js
function run(){
  const p=10007,pb=BigInt(p),m=x=>(x%p+p)%p,toR=x=>Number(x%pb),P=x=>m(x*x*x),Q=(x,y)=>m(x*x+x*y+y*y),
    pow=(x,n)=>{let v=1;for(;n;n>>=1,x=m(x*x))if(n&1)v=m(v*x);return v;},I=x=>pow(x,p-2);
  const B=[5661696n,10893168n,54336n,2808n],V=[289n,78n,2809n,2808n];
  const A=Array.from({length:8},(_,i)=>B.map((b,j)=>pb*b+BigInt(i+1)*V[j]));
  const all=A.flat(),sums=new Map(),t=([x,y,z,w])=>x**3n-y**3n-z**3n+w**3n;
  if(new Set(all.map(String)).size!==32||new Set(all.map(toR)).size!==32||A.some(s=>t(s)!==t(A[0]))||!t(A[0])||t(A[0])%pb)throw Error("exact fixture");
  for(const x of all)for(const y of all)if(x!==y){const g=m(P(toR(x))-P(toR(y)));sums.set(g,1+(sums.get(g)||0));}
  const R=A.map((s,i)=>({i,s:s.map(toR),w:1/sums.get(m(P(toR(s[0]))-P(toR(s[1]))))}));
  const S=Array.from({length:4},(_,i)=>R.slice(2*i,2*i+2));
  const log=[];for(let g=2;g<p;g++){let z=1,k=0,ls=[];do{ls[z]=k++;z=m(z*g);}while(z!==1);if(k===p-1){Object.assign(log,ls);break;}}
  const Z=()=>[0,0], plus=(a,b)=>[a[0]+b[0],a[1]+b[1]], times=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
  function F(x,y,a,b) {
    const j=m(x-y),r=m(a-b),g=m(P(x)-P(y)),d=m(P(a)-P(b)),h=m(j-r),
      B=m((a-x)*Q(b,y)-(b-y)*Q(a,x)),N=m(Q(a,b)-g*r*I(m(j*j))),A=m(P(a)-P(x));
    if(!j||!r||!h||!g||!d||g===d||!B||!N||!A)return null;
    return {g,d,q:m(m(m(j*I(g))*A)*m(N*I(B))),h1:m(r*(g-d)*I(h)),h2:m((a-x)*(g-d)*I(h))};
  }
  function edge(a,b){
    const [x,y]=a.s,[z,_,v]=b.s;
    const f=F(x,y,z,v), r=F(z,v,x,y);
    if(!f||!r)return null;
    if(f.h2!==m(-r.h2)||r.h1!==m(f.h1+f.g-f.d)||r.q!==m(-f.q*f.g*I(f.d)))throw Error("literal reversal");
    return f;
  }
  const E=S.map((A,i)=>A.map(a=>S[(i+1)%4].map(b=>edge(a,b))));
  let cases=0,words=0,swapped=0,err=0;
  for(const [xi,eta,chi] of [[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,2,1]]){
    const K=E.map((A,i)=>A.map((B,j)=>B.map((e,l)=>{
      if(!e)return Z();
      const t=2*Math.PI*((xi*e.h1+eta*e.h2)/p+chi*log[e.q]/(p-1)), wt=S[i][j].w*S[(i+1)%4][l].w;
      return [wt*Math.cos(t),wt*Math.sin(t)];
    })));
    const MM=(A,B)=>A.map(row=>B[0].map((_,i)=>row.reduce((v,a,j)=>plus(v,times(a,B[j][i])),Z())));
    const P0=K.slice(1).reduce(MM,K[0]), tr=plus(P0[0][0],P0[1][1]);
    let direct=Z(),num=0;
    for(let u=0;u<16;u++){
      const id=[0,1,2,3].map(i=>(u>>i)&1);let ok=true,H=0,Q0=1,W=1;
      for(let i=0;i<4;i++){
        const e=E[i][id[i]][id[(i+1)%4]];if(!e){ok=false;break;}
        H=m(H+xi*e.h1+eta*e.h2);Q0=m(Q0*e.q);W*=S[i][id[i]].w**2;
      }
      if(ok){const d=2*Math.PI*(H/p+chi*log[Q0]/(p-1));direct=plus(direct,[W*Math.cos(d),W*Math.sin(d)]);num++;}
    }
    if(!words)words=num;else if(num!==words)throw Error("frequency-dependent source");
    err=Math.max(err,Math.hypot(tr[0]-direct[0],tr[1]-direct[1]));cases++;
  }
  if(err>1e-12||!words)throw Error("actual native trace");
  return {roots:32,physicalCycles:words,frequencyTests:cases,maxError:err};
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
