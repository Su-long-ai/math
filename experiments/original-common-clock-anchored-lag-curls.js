// node experiments/original-common-clock-anchored-lag-curls.js
'use strict';
const mod=(a,p)=>(a%p+p)%p;
function inv(a,p){for(let j=1;j<p;j++) if(mod(a*j,p)===1)return j;throw Error('inv');}
function ck(x,m){if(!x)throw Error(m);}
function make(p,n){
 const A=Array.from({length:n},(_,i)=>i+1),f=x=>x*x*x,D=new Map();
 ck(new Set(A.flatMap(x=>[mod(f(x),p),mod(-f(x),p)])).size===2*n,'signed score fail');
 for(const a of A)for(const b of A)for(const y of A)for(const v of A){
  let t=f(a)-f(b)-f(y)+f(v);if(!t||t%p||new Set([a,b,y,v]).size<4)continue;
  if(!D.has(t))D.set(t,[]);D.get(t).push([a,y,b,v]);
 }
 let log=[];for(let g=2;g<p;g++){log=[];let x=1;while(log[x]===undefined){log[x]=log.filter(y=>y!==undefined).length;x=x*g%p;}if(log.filter(y=>y!==undefined).length===p-1)break;}
 let best=null;for(let [t,all] of D){
  // Keep <=16 actual four-slot rows by a fixed true-root order, chosen before any character.
  const rows=all.slice(0,16),N=rows.length;
  const H=rows.map((x,i)=>rows.map((Y,j)=>{
    if(new Set([...x,...Y]).size!==8)return null;let [a,y,b,v]=x,[u,z,B,V]=Y,ell=a-b,e=y-v,L=u-B,E=z-V,T=f(a)-f(b)-f(u)+f(B),den=mod((ell-L)*(e-E),p);
    let j0=a-y,k=b-v,r=u-z,s=B-V,C=f(a)-f(y)-f(u)+f(z);
    if(!den)return null;let h=mod(mod(T,p)*mod(ell*e-L*E,p)*inv(den,p),p),iv=[C,j0-r,k,s,k-s,j0*k-r*s].reduce((u,x)=>mod(u*x,p),1);
    return h&&iv?[h,log[iv]]:null;
  }));let live=H.flat().filter(x=>x).length;
  if(N>=6 && (!best||live>best.live))best={H,N,t,live};
 }
 ck(best&&best.live>12,'empty physical bank');let {H,N,t,live}=best;
 let balanced=0,joint=0,shifted=0,mx=0,shift=3;
 const SS=[];for(let a=0;a<N;a++)for(let b=0;b<N;b++){let anchor=H[a][b];if(!anchor)continue;let ca=0;
 for(let x=0;x<N;x++)for(let y=0;y<N;y++){
   const u=H[x][y],v=H[x][b],w=H[a][y];if(!u||!v||!w)continue;
   const c=mod(u[1]+anchor[1]-v[1]-w[1],p-1),h=mod(u[0]+anchor[0]-v[0]-w[0],p);
   if(!c){balanced++;if(!h)joint++;}if(c===shift){ca++;shifted++;}
   const k=mod(h*(p-1)+c*p,p*(p-1));SS[k]=(SS[k]||0)+1;
 }
 mx=Math.max(mx,ca);}
 ck(shifted<=N*N*mx,'true lifted anchor gauge');let period=p*(p-1),av=0;
 for(let k=0;k<period;k++){let tr=0;SS.forEach((v,a)=>{tr+=v*Math.cos(2*Math.PI*mod(k*a,period)/period);});ck(tr>=-1e-6,'fourth trace must be nonnegative');av+=tr/period;}
 ck(Math.abs(av-joint)<1e-6 && joint<=balanced,'original ungauged joint clock');
 return {p,t,N,live,balanced,joint,maxShiftedAnchor:mx};
}
console.log(JSON.stringify([make(47,17),make(53,19),make(59,19)]));
