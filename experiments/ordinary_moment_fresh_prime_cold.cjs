#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const mod=(x,p)=>((x%p)+p)%p, abs=Math.abs;
const inv=(x,p)=>{for(let j=1;j<p;j++)if(mod(x*j,p)===1)return j;throw Error("inverse");};
const exp=(x,p)=>{const a=2*Math.PI*mod(x,p)/p;return [Math.cos(a),Math.sin(a)];};
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], hypot=Math.hypot;
function close(x,y,tol=1e-6){assert.ok(abs(x-y)<=tol,x+" != "+y);}
const add=(x,y,z=1)=>{x[0]+=z*y[0];x[1]+=z*y[1];};
let nDFT=0,nMean=0,nInt=0,nOld=0;
for(const p of [11,23,47,59]){
  const chi=Array(p).fill(-1);chi[0]=0;
  for(let j=1;j<p;j++)chi[mod(j*j,p)]=1;
  const K=(H,G,c)=>chi[mod(H**4+3*c*c*G*G,p)];
  const eigen=([s,r],c)=>{
    const out=[0,0];
    for(let h=0;h<p;h++)for(let g=0;g<p;g++)add(out,exp(s*h+r*g,p),K(h,g,c));
    return out;
  };
  const gauss=[0,0];for(let h=0;h<p;h++)add(gauss,exp(h*h,p));
  close(hypot(...gauss),Math.sqrt(p));
  const freq=[[0,0],[0,1],[1,0],[2,3],[3,1],[4,1],[1,7],[2,p-1]];
  for(const sf of freq)for(const c of [1,2,p-1]){
    const [s,r0]=sf,r=mod(r0*inv(c,p),p), out=eigen(sf,c); let rhs;
    if(s===0&&r===0)rhs=[0,0];
    else if(s===0||r===0)rhs=[p,0];
    else{
      const z=[0,0];for(let u=1;u<p;u++)add(z,exp(-s*s*inv(4*r*u,p),p),chi[mod(u*(1+3*u*u),p)]);
      rhs=mul(gauss,z).map(x=>x*chi[r]);
    }
    close(out[0],rhs[0]);close(out[1],rhs[1]);assert.ok(hypot(...out)<=5*p+1e-6);
    nDFT++;
  }
  for(let h=0;h<p;h++)for(let g=0;g<p;g++){
    let s=0;for(let c=1;c<p;c++)s+=K(h,g,c);
    assert.equal(s,!h&&!g?0:!h||!g?p-1:-2);nMean++;
  }
  let spikeSum=0;
  for(let h=0;h<p;h++)for(let g=0;g<p;g++)spikeSum+=K(h,g,2);
  assert.equal(spikeSum,0);assert.equal(K(0,0,2),0);
}
const p=11,qOld=5,A=Array.from({length:18},(_,i)=>i+1);
const groups=new Map, cohort=new Map;
for(const [a,b,c] of [[1,0,0],[2,-3,4],[1,2,-1]]){
  const f=x=>a*x*x*x+b*x*x+c*x;
  for(const x of A)for(const y of A)for(const u of A)for(const v of A){
    if(new Set([x,y,u,v]).size!==4)continue;
    const t=f(x)-f(y)-f(u)+f(v);if(!t)continue;
    const h=x-y-u+v,g=x*x-y*y-u*u+v*v,S=x+v;
    const B=g+h*h-2*x*h,K=(x-y)*(x-u)*(v-y)*(v-u);
    assert.ok(B&&K);
    assert.equal(ah(h,a)+3*a*g*g+4*b*h*g+4*c*h*h-4*t*h,12*a*K);
    assert.equal((2*K)%B,0);
    const H=a*h*h*h+3*a*h*g-6*a*h*x*x+2*(t-b*g-c*h);
    assert.equal(H,3*a*B*S);
    if(h){assert.equal((g+h*h-B)/(2*h),x);assert.equal(H/(3*a*B)-x,v);}
    else{assert.equal((x-v)**2-(y-u)**2,2*g);assert.equal(H/(3*a*g),S);}
    const key=[a,b,c,t,h,g].join(","), val=groups.get(key)||[];
    val.push([x,y,u,v]);groups.set(key,val);nInt++;
    if(t%qOld===0&&mod(x-u,qOld)===0&&mod(y-v,qOld)===0){
      const k=[a,b,c,t].join(","), bag=cohort.get(k)||[];
      bag.push([mod(h,p),mod(g,p),1+(x+y+u+v)%7]);cohort.set(k,bag);nOld++;
    }
  }
}
function ah(h,a){return a*h**4;}
const chi=Array(p).fill(-1);chi[0]=0;
for(let j=1;j<p;j++)chi[mod(j*j,p)]=1;
for(const rows of cohort.values()){
  const byH=Array(p).fill(0),byG=Array(p).fill(0),joint=Array(p*p).fill(0);let W=0,sum=0;
  for(const [h,g,w] of rows){W+=w;byH[h]+=w;byG[g]+=w;joint[h*p+g]+=w;}
  for(const [h,g,w] of rows)for(const [hh,gg,ww] of rows)for(let c=1;c<p;c++)
    sum+=w*ww*chi[mod((h-hh)**4+3*c*c*(g-gg)**2,p)];
  const sq=a=>a.reduce((s,v)=>s+v*v,0);
  const vh=sq(byH)-W*W/p, vg=sq(byG)-W*W/p, vj=sq(joint)-W*W/(p*p);
  close(sum/(p-1),(p+1)/(p-1)*(vh+vg)-2*p/(p-1)*vj);
}
assert.ok(nOld>0&&nInt>0&&groups.size>0);
console.log("PASS",nDFT,"Fourier modes;",nMean,"kernel average cells;",nInt,"integer fibres;",nOld,"genuine old-lag weighted atoms in",cohort.size,"levels");

let jointFinite=0,privateLevels=0,nodeA1=0,nodeA2=0;
for(const q of [7,11,13,23,29,47])for(const kappa of [0,1,2,-3]){
  const powers=Array.from({length:q},(_,x)=>mod(x**3+kappa*x,q));
  const squares=Array.from({length:q},(_,x)=>mod(x*x,q));
  const leg=Array(q).fill(-1);leg[0]=0;for(const yy of squares)if(yy)leg[yy]=1;
  const reciprocals=Array(q).fill(0);for(let j=1;j<q;j++)reciprocals[j]=inv(j,q);
  const a=new Int32Array(q**3), b=new Int32Array(q**3);
  const idx=(t,h,g)=>(t*q+h)*q+g;
  for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let u=0;u<q;u++)for(let v=0;v<q;v++){
    const i=idx(mod(powers[x]+powers[v]-powers[y]-powers[u],q),mod(x+v-y-u,q),mod(squares[x]+squares[v]-squares[y]-squares[u],q));
    a[i]++;
    if(x!==v&&x!==y&&x!==u&&v!==y&&v!==u&&y!==u)b[i]++;
  }
  for(let t=0;t<q;t++){
    const T1=Array(q).fill(0),T2=Array(q).fill(0),B1=Array(q).fill(0),B2=Array(q).fill(0);
    let n=0,V=0;
    for(let h=0;h<q;h++)for(let g=0;g<q;g++){
      const i=idx(t,h,g);T1[h]+=a[i];T2[g]+=a[i];B1[h]+=b[i];B2[g]+=b[i];n+=b[i];V+=(b[i]-q)**2;
      if(h===0){
        assert.equal(a[i],g?q-1:t?0:2*q*q-q);
        if(!g)assert.equal(b[i],0);
      }else{
        const hInv=reciprocals[h],D=mod((4*(t-kappa*h)-h**3)*reciprocals[mod(3*h,q)],q),C=mod(D-g*g*hInv*hInv,q);
        let count=0;
        for(let S=0;S<q;S++)count+=(1+leg[mod(S*S+C,q)])*(1+leg[mod((S-h)**2+C,q)]);
        assert.equal(count,a[i]);
        if(C===0)assert.equal(b[i],0);
        else assert.ok(a[i]-b[i]<=8);
      }
      jointFinite++;
    }
    for(let h=0;h<q;h++){
      const D=h?mod((4*(t-kappa*h)-h**3)*reciprocals[mod(3*h,q)],q):0;
      assert.equal(T1[h],h?q*q+1+q*leg[D]*(3+leg[mod(h*h+4*D,q)]):t?(q-1)**2:3*q*q-3*q+1);
      assert.ok(abs(B1[h]-q*q)<=15*q);
      if(h||t)assert.ok(abs(B2[h]-q*q)<=80*q);
      else assert.ok(abs(B2[h]-q*q)<=12*q**1.5);
    }
    assert.ok(abs(n-q**3)<=15*q*q);
    assert.ok(V<=40*q**3);
    const Vr=B1.reduce((z,x)=>z+(x-n/q)**2,0),Vs=B2.reduce((z,x)=>z+(x-n/q)**2,0);
    assert.ok(Vr<=225*q**3&&Vs<=7000*q**3);
    privateLevels++;
  }
  for(let r=0;r<q;r++)for(let s=0;s<q;s++){
    if(r===s||mod(3*r*s-kappa,q))continue;
    // Two + slots equal r, two - slots equal s.  k=2, so this
    // stresses both generic Hessians and the exceptional rank-2/A2 jet.
    const k=2,m=mod(r+s,q),d=mod(r-s,q),g=mod(k*d*m,q);
    const tau=mod(k*d*(m*m+2*kappa*inv(3,q)),q);if(!g&&!tau)continue;
    if(mod(r*r+s*s,q)!==0)nodeA1++;
    else{
      const cubic=mod(-3*d*g*inv(2,q)+k*(r**3+s**3),q);
      assert.equal(cubic,mod(2*k*m*r*s,q));
      assert.ok(cubic!==0);
      nodeA2++;
    }
  }
}
assert.ok(nodeA1>0&&nodeA2>0);
console.log("PASS",jointFinite,"complete conditional cells;",privateLevels,"private marginals;",nodeA1,nodeA2,"A1/A2 finite jets");

let flatTests=0;
for(const p of [7,11,23]){
  const chi=Array(p).fill(-1);chi[0]=0;
  for(let j=1;j<p;j++)chi[mod(j*j,p)]=1;
  const nonsquare=chi.indexOf(-1);
  const mu=(h,g)=>1+chi[mod(h*h-nonsquare*g*g,p)];
  let V=0,W=0;
  for(let h=0;h<p;h++)for(let g=0;g<p;g++){V+=(mu(h,g)-1)**2;W+=mu(h,g);}
  assert.equal(V,p*p-1);assert.equal(W,p*p);
  for(let H=0;H<p;H++)for(let G=0;G<p;G++){
    let C=0;for(let h=0;h<p;h++)for(let g=0;g<p;g++)C+=mu(h,g)*mu(h-H,g-G);
    assert.equal(C,H||G?p*p-1:2*p*p-1);flatTests++;
  }
}
console.log("PASS",flatTests,"dense flat-spectrum Kummer autocorrelations");
