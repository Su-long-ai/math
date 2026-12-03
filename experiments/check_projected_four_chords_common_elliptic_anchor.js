'use strict';
function go(){
 const mod=(a,p)=>(a%p+p)%p, inv=(a,p)=>{for(let v=1;v<p;v++)if(mod(a*v,p)===1)return v;throw Error('nonunit '+a);};
 function add(P,Q,k,p){if(!P)return Q;if(!Q)return P;let [x,y]=P,[v,w]=Q;if(x===v&&mod(y+w,p)===0)return null;let l=x===v?mod((3*x*x-24*k*x)*inv(2*y,p),p):mod((w-y)*inv(v-x,p),p);let z=mod(l*l+12*k-x-v,p);return [z,mod(l*(x-z)-y,p)];}
 const pt=(x,y,k,p)=>{let a=mod(x*x+x*y+y*y+k,p);return [mod(12*a,p),mod(36*mod(x+y,p)*a,p)];};
 const id=P=>P?P.join(','):'O';
 function ord(T,k,p){let S=null;for(let i=1;i<2*p+15;i++){S=add(S,T,k,p);if(!S)return i;}throw Error('ord');}
 function short(T,S,k,p,h){let vals=new Set(['O']);let P=T;for(let i=1;i<=h;i++){vals.add(id(P));vals.add(id([P[0],mod(-P[1],p)]));P=add(P,T,k,p);if(!P && i<h)return true;}P=S;for(let i=1;i<=h;i++){if(vals.has(id(P)))return true;P=add(P,S,k,p);}return false;}
 function crt(k,p,off){let x=0n,m=1n;for(let i=0;i<p.length;i++){let l=BigInt(p[i]),r=BigInt(k[i]);while(x%l!==r)x+=m;m*=l;}return x+BigInt(off)*m;}
 function example(a,c,k,pr){let f=x=>x*x*x+k*x,F=x=>x*x*x+BigInt(k)*x,sg=[1,1,-1,-1],old=[],us=[],vs=[],out=[];if(a.reduce((x,y)=>x+f(y),0)!==c.reduce((x,y)=>x+f(y),0))throw Error('not a collision');
 for(let i=0;i<4;i++){let p=pr[i],z=sg[i]*(f(a[i])-f(c[i])),b=mod(z,p),T=pt(a[i],c[i],k,p);if(!b||!mod(16*k**3+27*b*b,p))throw Error('singular');if(ord(T,k,p)<=4)throw Error('small T');
 let matches=0,first=null;for(let u=0;u<p;u++)for(let v=0;v<p;v++){if(mod(f(u)-f(v)-b,p))continue;matches++;let S=pt(u,v,k,p);if(mod(S[1]**2-S[0]**3+12*k*S[0]**2+432*b*b,p)!==0)throw Error('point');if(!first&&!short(T,S,k,p,3)&&ord(S,k,p)>6)first={u,v,S};}
 if(!first)throw Error('no anchor '+p);old.push(z);us.push(first.u);vs.push(first.v);out.push({p,old_score:z,native_point:T,native_order:ord(T,k,p),anchor_point:first.S,anchor_order:ord(first.S,k,p),affine_fibre:matches});}
 let U=crt(us,pr,2),V=crt(vs,pr,5),B=F(U)-F(V);for(let i=0;i<4;i++)if((B-BigInt(old[i]))%BigInt(pr[i])!==0n)throw Error('CRT');
 return {k,a,c,pr,ordinary:a.reduce((x,y)=>x+y,0)-c.reduce((x,y)=>x+y,0),U:U.toString(),V:V.toString(),B:B.toString(),box:3,out};}
 return [example([2,53,45,54],[55,59,11,29],0,[61,67,73,79]),example([2,11,18,30].map(x=>6*x+1),[7,32,5,10].map(x=>6*x+1),-57,[47,59,61,67])];
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(go()));
