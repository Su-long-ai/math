#!/usr/bin/env node
const assert = require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
const field=p=>{
  const rr=Array.from({length:p},(_,i)=>i), inv=Array(p), chi=Array(p).fill(-1);
  chi[0]=0;
  for(let i=1;i<p;i++){chi[mod(i*i,p)]=1;inv[i]=rr.find(j=>mod(i*j,p)===1);}
  return {rr,inv,chi};
};
const key = xs => xs.join(':');
const cube=xs=>xs[0]**3-xs[1]**3-xs[2]**3+xs[3]**3;
let transforms=0, gates=0, oldAxes=0, weighted=0, bankTangent=0;
for(const p of [5,7,11]){
  const {rr,inv,chi}=field(p);
  const states=rr.flatMap(a=>rr.flatMap(b=>rr.map(c=>[a,b,c])));
  function check(a,b,k,ww){
    const t0=mod(-b*inv[a],p), kernels=states.map(([s,r,t])=>(r*t?mod(k*s*s*(a*inv[r]+b*inv[t]),p):-1));
    const direct=ff=>{
      const counts=Array(p).fill(0);
      states.forEach(([s,r,t],i)=>{
        if(kernels[i]!==-1) counts[mod(kernels[i]-ff[0]*s-ff[1]*r-ff[2]*t,p)]++;
      });
      assert.ok(counts.slice(1).every(c=>c===counts[1]));
      return counts[0]-counts[1];
    };
    const spectra=[];
    for(const [nu,l1,l2] of states){
      let formula=nu===0?p*((mod(a*l1-b*l2,p)===0?p:0)-1):0;
      for(let t=1;t<p;t++)if(t!==t0) formula+=p*chi[mod(k*(a+b*inv[t])*(l1+t*l2)+nu*nu*inv[4%p],p)];
      assert.equal(direct([nu,l1,l2]),formula);
      if(!l1&&!l2)assert.equal(formula,nu===0?p*(p-1):p*(p-2));
      if(!nu&&l1&&mod(a*l1-b*l2,p)===0)assert.equal(formula,p*(p-1)-p*chi[mod(-k*b*l2,p)]);
      spectra.push(formula); transforms++;
    }
    if(ww){
      const entries=[...ww].map(([str,w])=>[str.split(':').map(Number),w]), mass=entries.reduce((n,[x,w])=>n+w,0);
      let real=0,imag=0,ss=0,tt=0,square=0, spectral=0,residual=0;
      for(const [x,w] of entries){square+=w*w;
        for(const [y,v] of entries){
          const [s,r,t]=x.map((z,i)=>mod(z-y[i],p));
          if(!s)ss+=w*v;
          if(!mod(r*inv[a]+t*inv[b],p))tt+=w*v;
          if(r&&t){ const z=2*Math.PI*mod(k*s*s*(a*inv[r]+b*inv[t]),p)/p;
            real+=w*v*Math.cos(z);imag+=w*v*Math.sin(z);
          }
        }
      }
      states.forEach(([nu,l1,l2],i)=>{
        let re=0,im=0;
        for(const [[s,r,t],w] of entries){
          const z=2*Math.PI*mod(nu*s+l1*r+l2*t,p)/p;
          re+=w*Math.cos(z);im+=w*Math.sin(z);
        }
        const actual=spectra[i], pred=p*p*((!l1&&!l2?1:0)+(!nu&&!mod(a*l1-b*l2,p)?1:0)-(!nu&&!l1&&!l2?1:0));
        spectral+=actual*(re*re+im*im)/p**3;
        residual+=(actual-pred)*(re*re+im*im)/p**3;
      });
      assert.ok(Math.abs(real-spectral)<1e-7*mass*mass);
      assert.ok(Math.abs(real-(ss+tt-mass*mass/p)-residual)<1e-7*mass*mass);
      assert.ok(Math.abs(imag)<1e-7*mass*mass);
      assert.ok(Math.abs(residual)<=4*p**1.5*square+1e-7*mass*mass);
      weighted++;
    }
  }
  check(1,p-1,1);
  check(2,3,p-1);
  const limit=170, score=new Map();
  for(let x=1;x<=limit;x++)for(let y=1;y<=limit;y++)if(x!==y){
    let g=x**3-y**3; if(!score.has(g))score.set(g,[]);
    score.get(g).push([x,y]);
  }
  for(const C of [7,26,56,126,1729,1960,1008,2730,4096]){
    const groups=new Map();
    for(const [g,r] of score) for(const x of r) for(const y of (score.get(g-C)||[])){
      const E=[...x,...y]; if(new Set(E).size!==4)continue;
      const k=key(E.map(z=>mod(z,p)));
      if(!groups.has(k))groups.set(k,[]);
      groups.get(k).push(E);
    }
    for(const G of groups.values())if(G.length>=2){
      const start=G[0], [A,B,C0,D]=start.map(x=>mod(3*x*x,p));
      const alpha=inv[mod(A-C0,p)], beta=inv[mod(B-D,p)];
      if(!alpha||!beta)continue;
      const gamma=mod(1+C0*alpha+D*beta,p), omega=new Map();
      for(const E of G){
        const [l,m,n,o]=E.map((x,j)=>(x-start[j])/p);
        const S=mod(A*l-C0*n,p), R=mod(l-n,p), T=mod(m-o,p);
        assert.equal(S,mod(B*m-D*o,p));
        const k=key([S,R,T]);
        omega.set(k,(omega.get(k)||0)+1+mod(E[0]+E[3],7));
        bankTangent++;
      }
      if(p===11 && A*B*C0*D){
        const v=[mod(A*alpha-B*beta,p),mod(-A*C0*alpha,p),mod(B*D*beta,p)];
        assert.ok(v[1] && v[2] && mod(alpha*v[1]-beta*v[2],p)); oldAxes++;
      }
      let localGates=0;
      for(const E of G)for(const F of G){
        if(new Set([...E,...F]).size!==8)continue;
        assert.equal(cube(E),cube(F));
        const [x,y,X,Y]=E,[u,v,U,V]=F;
        const old=x**3-y**3-u**3+v**3;
        if(!old)continue;
        const zz=E.map((x,i)=>(x-F[i])/p), [l,m,n,o]=zz;
        const a=mod(l-n,p), b=mod(m-o,p);
        if(!a||!b)continue;
        const scoreAlt=((x**3-X**3)-(u**3-U**3))/p;
        assert.ok(Number.isInteger(scoreAlt)); assert.equal(mod(scoreAlt,p),mod(A*l-C0*n,p));
        const s=mod(scoreAlt,p), oldDigit=mod(old/p,p);
        assert.equal(oldDigit,mod((A*alpha-B*beta)*s-A*C0*alpha*a+B*D*beta*b,p));
        const direct=mod(s*(l*inv[a]+m*inv[b]-1),p);
        assert.equal(direct,mod(s*s*(alpha*inv[a]+beta*inv[b])-gamma*s,p));
        gates++; localGates++;
      }
      if(localGates&&weighted<9)check(alpha,beta,2,omega);
    }
  }
}
assert.ok(gates>100 && weighted>2 && oldAxes>3 && transforms>4000);
console.log(JSON.stringify({transforms,gates,oldAxes,weighted,bankTangent}));
