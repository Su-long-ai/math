import assert from 'node:assert/strict';
const mod=(a,p)=>((a%p)+p)%p;
function mpow(x,n,p){let a=1;while(n){if(n%2)a=mod(a*x,p);x=mod(x*x,p);n=Math.floor(n/2);}return a;}
const inv=(a,p)=>{assert(mod(a,p));return mpow(a,p-2,p);};
const trim=x=>{while(x.length>1&&x.at(-1)===0)x.pop();return x;};
function psub(a,b,p){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)-(b[i]||0),p)));}
function pmul(a,b,p){const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],p);return trim(c);}
function prem(a,b,p){
  a=a.slice();const ib=inv(b.at(-1),p);
  while(a.length>=b.length&&!(a.length===1&&a[0]===0)){
    const k=a.length-b.length,c=mod(a.at(-1)*ib,p);
    for(let j=0;j<b.length;j++)a[k+j]=mod(a[k+j]-c*b[j],p);
    trim(a);
  }
  return a;
}
function pgcd(a,b,p){while(!(b.length===1&&b[0]===0))[a,b]=[b,prem(a,b,p)];return a;}
function polyPower(a,n,F,p){let r=[1];while(n){if(n%2)r=prem(pmul(r,a,p),F,p);a=prem(pmul(a,a,p),F,p);n=Math.floor(n/2);}return r;}
function digits(a,p,k){const s=[];for(let i=0;i<k;i++){s.push(a%p);a=Math.floor(a/p);}return s;}
function irreducible(p,k){
  if(k===1)return [0,1];
  for(let i=1;i<p**k;i++){
    const F=[...digits(i,p,k),1];
    if(!F[0])continue;
    let ok=true;
    for(let j=1;j<=Math.floor(k/2);j++){
      const G=psub(polyPower([0,1],p**j,F,p),[0,1],p);
      if(pgcd(F,G,p).length>1){ok=false;break;}
    }
    const z=psub(polyPower([0,1],p**k,F,p),[0,1],p);
    if(ok&&z.length===1&&z[0]===0)return F;
  }
  throw Error('No irreducible found');
}
function finite(p,k,L,q3){
  const modpoly=irreducible(p,k),q=p**k, d=Array.from({length:q},(_,x)=>digits(x,p,k)), pw=Array.from({length:k},(_,i)=>p**i);
  const en=x=>x.reduce((acc,v,i)=>acc+pw[i]*v,0);
  const plus=(a,b)=>en(d[a].map((x,i)=>mod(x+d[b][i],p)));
  const mult=(a,b)=>{
    const w=Array(2*k-1).fill(0);
    for(let i=0;i<k;i++)for(let j=0;j<k;j++)w[i+j]=mod(w[i+j]+d[a][i]*d[b][j],p);
    for(let i=2*k-2;i>=k;i--)for(let j=0;j<k;j++)w[i-k+j]=mod(w[i-k+j]-w[i]*modpoly[j],p);
    return en(w.slice(0,k));
  };
  const power=(x,n)=>{let a=1;while(n){if(n%2)a=mult(a,x);x=mult(x,x);n=Math.floor(n/2);}return a;};
  let z=2;while(z===1||mpow(z,3,p)!==1)z++;
  const roots=[1,z,mod(z*z,p)], lv=[1,q3,mod(q3*q3,L)];
  const chi=d.map((_,v)=>{if(!v)return 0;const a=power(v,(q-1)/3),i=roots.indexOf(a);assert(i!==-1);return lv[i];});
  return {q,plus,mult,power,chi};
}
const elt=(p)=>[0,1,1]; // x=t²+t+1
const xpoly=[1,1,1],ypoly=[5,3,2],U=126;
const lambdaP=[];
const L=19,zell=7;
assert.equal(mpow(zell,3,L),1);
for(const p of [7,13,19,31]){
  if(p===L)continue;
  const h=pmul(pmul(xpoly,xpoly,p),xpoly,p),j=pmul(pmul(ypoly,ypoly,p),ypoly,p);
  const base=psub(h,j.map(x=>mod(-x,p)),p);base[0]=mod(base[0]-U,p);
  const deriv=base.slice(1).map((x,i)=>mod(x*(i+1),p));
  const good=Array.from({length:p},(_,u)=>u).filter(u=>{
    const z=[...base];z[0]=mod(z[0]+u,p);return pgcd(z,deriv,p).length===1;
  });
  const s=good.map(()=>[]);
  let lambda=0;
  for(let k=1;k<=4;k++){
    const f=finite(p,k,L,zell);
    if(k===1){
      let ss=0;
      for(let t=0;t<p;t++)ss+=f.chi[mod(1-t*t*t,p)];
      lambda=mod(-ss-1,L); // Fermat infinity is unramified, leading −1 a cube
    }
    const vals=Array(f.q).fill(0);
    for(let t=0;t<f.q;t++){
      const t2=f.mult(t,t),X=f.plus(f.plus(t2,t),1);
      const Y=f.plus(f.plus(f.mult(2,t2),f.mult(3,t)),5);
      vals[t]=f.plus(f.plus(f.power(X,3),f.power(Y,3)),mod(-U,p));
    }
    for(let i=0;i<good.length;i++){
      let cnt=0;
      for(const v of vals)cnt+=f.chi[f.plus(v,good[i])];
      s[i].push(mod(-cnt-f.chi[9%p],L)); // unramified infinity of degree-six cubic cover
    }
  }
  const allowed=[];
  for(let i=0;i<good.length;i++){
    const ee=[1];
    for(let k=1;k<=4;k++){
      let c=0;
      for(let j=1;j<=k;j++) c+=((j%2)?1:-1)*ee[k-j]*s[i][j-1];
      ee.push(mod(c*inv(k,L),L));
    }
    let ev=ee.reduce((a,b,i)=>mod(a*lambda+((i%2)?-1:1)*b,L),0);
    if(ev===0)allowed.push(good[i]);
  }
  const u=mod(U,p);
  if(good.includes(u))assert(allowed.includes(u));
  lambdaP.push({p,modell:L,nativeTrueLabel:U,lambda,allowed,goodNativeCount:good.length,
    trueReductionGood:good.includes(u)});
}
assert(lambdaP.some(x=>x.trueReductionGood));
console.log(JSON.stringify({lambdaP,note:'Exact finite-extension Kummer traces; no asymptotic estimate by this small calibration.'},null,2));
