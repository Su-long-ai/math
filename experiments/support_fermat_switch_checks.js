'use strict';
const M=(x,p)=>(x%p+p)%p, inv=(a,p)=>{for(let v=1;v<p;v++)if(M(a*v,p)===1)return v;throw Error('no unit')};
let iter=0,lifts=0,homogeneous=0;const primes=[7,13,19,31,37,43];
for(const p of primes){let h=x=>M(x,p),theta=Array.from({length:p},(_,i)=>i).find(i=>h(3*i*i+1)===0),half=inv(2,p);
 for(const K of [0,1,2,3,5]){
  let f=u=>h(u**3+K*u);
  const turn=(z,w,th)=>{let H=h(z-w),Z=h(z+w),den=h(2*(H+3*th*Z));
    if(!den||!H||f(z)===f(w))return null;
    let hn=h(-(H*H+3*Z*Z+4*K)*inv(den,p));if(!hn)return null;
    let zn=h(-Z+th*H-th*hn);return [h((zn+hn)*half),h((zn-hn)*half)]};
  for(let z=0;z<p;z++)for(let w=0;w<p;w++){let a=turn(z,w,theta);if(!a)continue;let [x,y]=a,c=turn(x,y,h(-theta));if(!c)continue;
   if(c[0]!==z||c[1]!==w||h(f(x)-f(y))!==h(f(z)-f(w)))throw Error('translation/inverse');iter++;
   let vals=[x,y,z,w].map(u=>f(u));let pairs=vals.some((u,i)=>vals.slice(i+1).some(v=>h(u-v)===0||h(u+v)===0));
   let T=(x**3+K*x)-(y**3+K*y)-(z**3+K*z)+(w**3+K*w);
   if(!pairs&&new Set([x,y,z,w]).size===4&&T!==0){if(T%p)throw Error('lift');lifts++}
  }
 }
 for(let z=1;z<p;z++)for(let w=1;w<p;w++){let h1=h((1+theta)*half*z*z*inv(w,p)-theta*w*w*inv(z,p)),h2=h((theta-1)*half*z*z*inv(w,p)-theta*w*w*inv(z,p));
 if(h(h1**3-h2**3-z**3+w**3))throw Error('homogeneous');homogeneous++}
}
if(!lifts)throw Error('empty');console.log({iter,lifts,homogeneous});
