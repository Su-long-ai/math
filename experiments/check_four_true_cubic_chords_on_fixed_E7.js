'use strict';
function run(){
 const mod=(a,p)=>(a%p+p)%p;const inv=(a,p)=>{for(let i=1;i<p;i++)if(mod(a*i,p)===1)return i;throw Error('nonunit')};
 function add(p,P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[z,w]=Q;if(x===z&&mod(w+y,p)===0)return null;
 let v=mod(x===z?3*x*x*inv(2*y,p):(w-y)*inv(z-x,p),p),r=mod(v*v-x-z,p);return [r,mod(v*(x-r)-y,p)];}
 function tab(p,T){let A=[null],R=T;while(R){A.push(R);R=add(p,R,T);if(A.length>2*p+20)throw Error('group');}return A;}
 const eq=(p,q)=>JSON.stringify(p)===JSON.stringify(q);
 let a=[2,53,45,54],c=[55,59,11,29],sg=[1,1,-1,-1],g=a.map((x,i)=>sg[i]*(x**3-c[i]**3));
 let all=[47,53,59,71,83,89,101,107,113,131,137,149,167,173,179,191,197,227,233,239,251,257,263,269,281,293];let out=[],N=0n,M=1n;
 for(let i=0;i<4;i++){
  let found=false;for(let p of all){if(out.some(x=>x.p===p)||!mod(g[i],p))continue;let z=1;while(z<p&&mod(7*z**3-g[i],p))z++;if(z===p)throw Error('inert');
   let q=a[i]*a[i]+a[i]*c[i]+c[i]*c[i],j=inv(z,p),R=[mod(12*q*mod(j*j,p),p),mod(36*(a[i]+c[i])*q*mod(j*j*j,p),p)],B=[mod(84,p),mod(756,p)];
   if(mod(R[1]**2-R[0]**3+432*49,p))throw Error('not E7');let r=tab(p,R),b=tab(p,B),bad=false;
   for(let h=-3;h<=3;h++)for(let k=-3;k<=3;k++)if((h||k)&&eq(r[mod(h,r.length)],b[mod(-k,b.length)]))bad=true;if(bad)continue;
   while(N%BigInt(p)!==BigInt(z))N+=M;M*=BigInt(p);out.push({p,z,R,B,order_R:r.length,order_B:b.length});found=true;break;
  }if(!found)throw Error('search exhausted');
 }
 N+=2n*M;let delta=.0;for(let i=0;i<4;i++){delta+=a[i]-c[i];let b=7n*N**3n;if((b-BigInt(g[i]))%BigInt(out[i].p))throw Error('common scale');}
 return {one_fixed_curve:'Y^2=X^3-21168',one_fixed_point:[84,756],g,ordinary:delta,one_integer_scale:N.toString(),bias:(7n*N**3n).toString(),box:3,out};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));
