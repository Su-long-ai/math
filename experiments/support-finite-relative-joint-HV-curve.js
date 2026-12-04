'use strict';
const assert=(b,m)=>{if(!b)throw Error(m);}, mod=(x,p)=>(x%p+p)%p;
const inv=(x,p)=>{let e=p-2,a=mod(x,p),r=1;assert(a!==0,'unit');while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;};
const f=(x,k)=>x*x*x+k*x,df=(x,k)=>3*x*x+k,Q=(x,y,k)=>x*x+x*y+y*y+k;
const bits=([x,y],[a,b],k)=>[f(a,k)-f(x,k),(x-y)*Q(a,b,k)-(a-b)*Q(x,y,k),(a-x)*Q(b,y,k)-(b-y)*Q(a,x,k)];
const feat=([x,y,u,v],p,K)=>[mod(x-y,p),mod(u-v,p),mod(f(x,K)-f(y,K),p)];
const score=(E,p,K)=>mod(f(E[0],K)-f(E[1],K)-f(E[2],K)+f(E[3],K),p);
const face=(A,B,p,K)=>{const [u,n,d]=bits(A,B,K).map(x=>mod(x,p));if(!u||!n||!d)return null;return mod(u*n*inv(d,p),p);};
const vunit=(E,p,K)=>{const [x,y,u,v]=E,j=x-y,k=u-v,J=x-u,L=y-v;
 return [j,k,J,L,j-k,j+k,J-L,J+L,x+y,u+v,...E.map(x=>df(x,K))].every(r=>mod(r,p)!==0)&&
 face(E.slice(0,2),E.slice(2),p,K)!==null;};
const HV=(E,F,p,K)=>{const [j,k,G]=feat(E,p,K),[r,s,Gp]=feat(F,p,K);
 if(j===r||k===s)return null;
 const H=mod((G-Gp)*(j*k-r*s)*inv((j-r)*(k-s),p),p);if(!H)return null;
 const A=face(E.slice(0,2),F.slice(0,2),p,K),B=face(E.slice(2),F.slice(2),p,K);
 const T=face(E.slice(0,2),E.slice(2),p,K),S=face(F.slice(0,2),F.slice(2),p,K);
 if([A,B,T,S].some(w=>w===null))return null;
 return [H,mod(A*B*inv(T*S,p),p)];
};
const fail=(A,B,p,K)=>{const [u,n]=bits(A,B,K);return !mod(u,p)||!mod(n,p);};
const bad=(E0,E1,p,K)=>{
 const [j0,k0,G0]=feat(E0,p,K),[j1,k1,G1]=feat(E1,p,K);
 const a=fail(E0.slice(0,2),E1.slice(0,2),p,K),b=fail(E0.slice(2),E1.slice(2),p,K);
 if((j0===j1&&k0===k1)||(a&&b)||(j0===j1&&(G0===G1||b))||(k0===k1&&(G0===G1||a)))return true;
 if(G0!==G1)return false;
 if(j1===k0||k1===j0||mod(j1*k1-j0*k0,p)===0)return true;
 return [j1**3+j0**3+4*G0,k1**3+k0**3+4*G0,j1*j1+j1*k0+k0*k0+4*K,k1*k1+k1*j0+j0*j0+4*K,
     j1*j1+j1*k1+k1*k1+4*K].some(z=>mod(z,p)===0);
};
let refs=0,fibres=0,zeroEqual=0,largest=0;
for(const p of [13,17,19])for(const K of [0,-3,1]){
 const rows=[];for(let x=1;x<p;x++)for(let y=1;y<p;y++)for(let u=1;u<p;u++)for(let v=1;v<p;v++){
  const E=[x,y,u,v];if(!score(E,p,K)&&vunit(E,p,K))rows.push(E);
 }
 const targets=rows.slice(0,500);
 for(const E0 of rows.slice(0,7)){
  const select=rows.filter(E=>feat(E,p,K)[2]===feat(E0,p,K)[2]).slice(0,15).concat(rows.slice(0,14));
  for(const E1 of select){
   if(bad(E0,E1,p,K))continue;refs++;let hist=new Map();
   for(const F of targets){const A=HV(E0,F,p,K),B=HV(E1,F,p,K);if(!A||!B)continue;
    const h=mod(B[0]-A[0],p),v=B[1]*inv(A[1],p)%p,key=[h,v].join(',');
    if(!h&&feat(E0,p,K)[2]===feat(E1,p,K)[2])zeroEqual++;
    hist.set(key,1+(hist.get(key)||0));
   }
   for(const [key,c] of hist){assert(c<=120*p,'relative raw curve finite bound check');largest=Math.max(largest,c);fibres++;}
  }
 }
}
const real=[[4,7,43,45],[6,61,112,118],[9,15,28,33],[12,24,37,42]],p=29,K=0,t=11339;
assert(real.every(([x,y,u,v])=>f(x,K)-f(y,K)-f(u,K)+f(v,K)===t)&&t%p===0,'true exact rows');
const [F0,F1,E0,E1]=real, values=[F0,F1].map(F=>{const a=HV(E0,F,p,K),b=HV(E1,F,p,K);assert(a&&b,'all four original mixed words live');return [mod(b[0]-a[0],p),b[1]*inv(a[1],p)%p];});
assert(values[0].toString()!==values[1].toString(),'literal true relative labels differ');
assert(zeroEqual>0,'test includes native equal-reference scores, zero relative H, both H nonzero');
console.log(JSON.stringify({refs,fibres,zeroEqual,largest,realLevel:t,prime:p,values}));