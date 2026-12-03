
const M=(x,p)=>((x%p)+p)%p,I=(x,p)=>{for(let y=1;y<p;y++)if(M(x*y,p)===1)return y;throw Error("unit");};
const add=(a,b,p)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>M((a[i]||0)+(b[i]||0),p));
const sc=(a,x,p)=>a.map(c=>M(c*x,p));const mul=(a,b,p)=>{const s=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)s[i+j]=M(s[i+j]+a[i]*b[j],p);return s;};
const cb=(a,p)=>mul(mul(a,a,p),a,p);
let places=0,voltOnly=0,both=0,alternate=0,byP=[];
for(const p of [11,17,23,29,41])for(const [x,y,k] of [[2,3,0],[2,3,1],[2,3,2],[3,5,1]]){
 const f=x=>M(x*x*x+k*x,p),R=(a,b)=>M(a*a+a*b+b*b+k,p);
 const G=M(f(x)-f(y),p),j=M(x-y,p),css=M(G*I(M(j*j,p),p),p);
 if(!G||!j)continue;
 let vols=0,native=0,altCount=0;const vals=[];
 for(let lam=1;lam<p;lam++)for(let be=0;be<p;be++)if(lam!==1||be){
  const A=M((lam*lam+lam+1)*I(j,p),p);
  if(!A)continue;
  const v=[0,1],vp=[be,lam],rr=add(add(mul(v,v,p),mul(v,vp,p),p),add(mul(vp,vp,p),[k],p),p);
  function J(B,C){const a=[C,B,A],r=add(a,sc(v,-1,p),p),rp=add(a,sc(vp,-1,p),p);
   const DG=add(add(cb(a,p),sc(cb(v,p),-1,p),p),add(sc(r,k,p),[-G],p),p);
   return add(sc(mul(mul(rr,rp,p),add(r,[-j],p),p),-1,p),sc(DG,j,p),p);
  }
  const s=J(0,0)[5],d=M(J(1,0)[5]-s,p);
  if(!d)continue;
  const B=M(-s*I(d,p),p);
  const Cs=[];
  if(lam===1){for(let C=0;C<p;C++)Cs.push(C);}
  else {const t=J(B,0)[4],dr=M(J(B,1)[4]-t,p);if(dr)Cs.push(M(-t*I(dr,p),p));}
  for(const C of Cs){
   places++;
   let zv=null,ok=true,theta=true,other=true,ct=0;
   for(let v=0;v<p;v++){
    const vp=M(lam*v+be,p),a=M(A*v*v+B*v+C,p);
    const r=M(a-v,p),rp=M(a-vp,p),D=M(f(a)-f(v),p),Dp=M(f(a)-f(vp),p);
    const B0=M((a-x)*R(v,y)-(v-y)*R(a,x),p),B1=M((a-x)*R(vp,y)-(vp-y)*R(a,x),p),N0=M(R(a,v)-css*r,p),N1=M(R(a,vp)-css*rp,p);
    const den=M((r-j)*(rp-j),p),deltaz=M(rp*(Dp-G)*(r-j)-r*(D-G)*(rp-j),p);
    if(den&&zv===null)zv=M(deltaz*I(den,p),p);
    if(zv!==null&&M(deltaz-zv*den,p)!==0){ok=false;break;}
    if(M(lam*N1*B0-N0*B1,p)!==0)theta=false;
    if(M((f(vp)-f(y))*N1*B0-lam*lam*(f(v)-f(y))*N0*B1,p)!==0)other=false;
    if(den&&B0&&B1&&N0&&N1&&M(f(a)-f(x),p))ct++;
   }
   if(ok){vols++;voltOnly++; if(theta&&ct){native++;both++;vals.push([lam,be,A,B,C,ct]);} if(other&&ct&&p>=17){altCount++;alternate++;}}
  }
 }
 byP.push({p,x,y,k,vols,native,altCount,vals:vals.slice(0,15)});
}
console.log(JSON.stringify({places,voltOnly,both,alternate,byP}));
