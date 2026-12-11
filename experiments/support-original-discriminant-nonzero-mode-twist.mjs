import assert from 'node:assert/strict';

function finite(p,j,k=0){
 const field=Array.from({length:p},(_,i)=>i), m=x=>((x%p)+p)%p;
 const inv=field.map(x=>field.find(y=>m(x*y)===1)), q=(a,b)=>m(a*inv[m(b)]);
 const sq=new Set(field.slice(1).map(x=>m(x*x)));
 const ch=x=>!m(x)?0:sq.has(m(x))?1:-1;
 const dual=(u,v,r)=>{
   if(!j)return r?ch(4*u*r-3*v*v):0;
   const W=m(j*v-r*r);
   return W?ch(m(j*u-3*r*v+q(2*r*r*r,j))**2+q(4*W*W*W,j*j)):
     m(u)===q(r*r*r,j*j)?0:1;
 };
 function hist(a,s,b,t){
   const H=field.map(()=>0),A=m(a-b);
   if(A){const r=q(s-t,A),v=m(s-r*a),g=q(-r*A*(a*a+a*b+b*b+k),3);
       for(const u of field)H[m(A*u+g)]+=dual(u,v,r);}
   else if(s===t) for(const r of field)for(const u of field)H[0]+=dual(u,m(s-r*a),r);
   return H;
 }
 const points=field.flatMap(a=>field.map(s=>[a,s]));
 return {field,m,q,ch,dual,hist,points};
}
for(const p of [5,7,11])for(const j of [0,1,2]) {
 const k=2,{m,q,field,hist,points}=finite(p,j,k);let verified=0;
 const T=(a,s,h)=>[m(a-2*h),m(s+j*h*a-j*h*h)];
 const G=(a,s,h)=>m(h*(2*a*s-q(j*a*a*a,3))+h*h*(-s+2*j*a*a)-3*j*h*h*h*a);
 for(const [a,s] of points)for(const [b,t] of points){
    const U=hist(a,s,b,t);
    for(const h of field){
       const t1=T(a,s,h),t2=T(b,t,h);
       const V=hist(...t1,...t2), d=m(h*(a*t-b*s)+G(a,s,h)-G(b,t,h));
       for(const z of field) assert.equal(U[m(z-d)],V[z]);
       verified++;
    }
 }
 if(j){
    let n2=0,n3=0;
    for(const r of field)for(const v of field){
      const F=field.map(u=>finite(p,j,k).dual(u,v,r)), c=F.reduce((a,b)=>a+b,0);
      for(const z of F){n2+=(p*z-c)**2;n3+=(p*z-c)**3;}
    }
    assert.equal(n2,p**3*(p-1)**2); assert.equal(n3,2*p**3*(p-1)*(p-2));
    console.log({p,j,verified,offTrace2:n2,offTrace3:n3});
 }else console.log({p,j,verified});
}

// Exploratory power estimates only: one seeded starting vector and a fixed
// number of matrix multiplies gives lower estimates, never certified upper bounds.
function normProbe(p,j){
 const {m,q,ch,field,dual,points}=finite(p,j);
 const rr=field.map(x=>Math.cos(2*Math.PI*x/p)), ii=field.map(x=>Math.sin(2*Math.PI*x/p));
 const trans=field.map(W=>field.map(A=>{
   let r=0,g=0;
   for(const u of field){const val=dual(u,q(W,j),0), e=m(A*u);r+=val*rr[e];g+=val*ii[e];}
   return [r,g];
 }));
 const count=p*p, R=new Float32Array(count*count), I=new Float32Array(count*count);
 for(let i=0;i<count;i++) for(let h=0;h<count;h++){
   const [a,s]=points[i],[b,t]=points[h],A=m(a-b), off=i*count+h;
   if(A){
      const r=q(s-t,A),v=m(s-r*a),W=m(j*v-r*r),U=q(3*r*v-q(2*r*r*r,j),j);
      const E=m(A*U-q(r*A*(a*a+a*b+b*b),3));
      const [x,y]=trans[W][A]; R[off]=x*rr[E]-y*ii[E];I[off]=x*ii[E]+y*rr[E];
   }else if(s===t) R[off]=p*(ch(j*j*a*a+4*j*s));
 }
 let seed=1395236;
 const rand=()=> {seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32-.5;};
 let x=Float64Array.from({length:count},rand), y=Float64Array.from({length:count},rand);
 let norm=Math.sqrt(x.reduce((a,b,i)=>a+b*b+y[i]*y[i],0));
 for(let z=0;z<count;z++){x[z]/=norm;y[z]/=norm;}
 for(let pass=0;pass<23;pass++){
    const u=new Float64Array(count),v=new Float64Array(count);
    for(let i=0;i<count;i++){
       const O=i*count;let g=0,h=0;
       for(let k=0;k<count;k++){const a=R[O+k],b=I[O+k];g+=a*x[k]-b*y[k];h+=a*y[k]+b*x[k];}
       u[i]=g;v[i]=h;
    }
    norm=Math.sqrt(u.reduce((a,b,i)=>a+b*b+v[i]*v[i],0));
    for(let z=0;z<count;z++){u[z]/=norm;v[z]/=norm;}x=u;y=v;
 }
 console.log({p,j,iterationEstimate:norm,normOverRootScale:norm/p**1.5,normOverAmbient:norm/p**2});
}
for (const p of [19,31,61]) for (const j of [1,2]) normProbe(p,j);
