'use strict';
function run(){const gcd=(a,b)=>b?gcd(b,a%b):a;const bump=(a,x,n=1)=>a.set(x,(a.get(x)||0)+n);
 const check=(b,m)=>{if(!b)throw Error(m)};function arcs(Q,T,h,shift){let re=0,im=0,rz=0;for(let q=1;q<=Q;q++){let c=0;for(let a=0;a<q;a++)if(gcd(a,q)===1){let ph=2*Math.PI*h*(a/q+shift),co=h?Math.sin(2*Math.PI*h/(q*T))/(Math.PI*h):2/(q*T);re+=co*Math.cos(ph);im+=co*Math.sin(ph);c+=Math.cos(2*Math.PI*h*a/q);}
 let r=Math.round(c);check(Math.abs(c-r)<1e-8&&Math.abs(r)<=gcd(q,Math.abs(h)),'actual Ramanujan bound');rz+=r*(h?Math.sin(2*Math.PI*h/(q*T))/(Math.PI*h):2/(q*T));}let ph=2*Math.PI*h*shift;check(Math.hypot(re-rz*Math.cos(ph),im-rz*Math.sin(ph))<1e-8,'shifted arc identity');}
 for(let h=-220;h<=220;h++)for(let t of [0,.123])arcs(21,137,h,t);
 let out=[];for(let k of [-2,0,1]){const A=k===0?[[-1624,6707],[1120,3963],[-4956,1807],[-910,784],[-4172,1611],[140,4355],[-1428,6511],[-910,1960]].map(([a,b])=>7644*9+3*a+b):[25,26,27,29,30,32,34,35,36,38,39,41,43,46],f=x=>x*x*x+k*x,J=k===0?1176:5;
 let triples=new Map;for(let x of A)for(let y of A)for(let z of A){let s=x+y+z;if(!triples.has(s))triples.set(s,new Map);bump(triples.get(s),f(x)+f(y)+f(z));}
 let g=new Map;for(let A of triples.values())for(let [x,v] of A)for(let [y,w] of A)bump(g,x-y,v*w);
 const edge=[];for(let x of A)for(let y of A)if(0<y-x&&y-x<=J)edge.push([x,y]);const m=new Map;for(let [x,y] of edge)bump(m,f(y)-f(x));
 let N=0,l2=0,T=0;for(let [D,c] of m){N+=c*(g.get(D)||0);l2+=c*c;}
 for(let [x,y] of edge)for(let ftr of triples.values())for(let [z,v] of ftr)T+=(ftr.get(z+f(y)-f(x))||0)*v;
 check(N===T&&(k!==0||N>0),'original projected lane');const alpha=1/1024,cis=(a)=>[Math.cos(2*Math.PI*(a%1)),Math.sin(2*Math.PI*(a%1))];let G=0,direct=0;for(let [D,n] of g)G+=n*cis(alpha*D)[0];for(let t of triples.values()){let u=0,v=0;for(let [j,n] of t){let [c,s]=cis(alpha*j);u+=n*c;v+=n*s;}direct+=u*u+v*v;}check(Math.abs(G-direct)<1e-5&&G>=0,'positive true six-spectrum');
 out.push({k,vertices:A.length,shortChords:edge.length,tripleZero:g.get(0),weightedRaw:N,shortL2:l2});
 }return {fareyTests:882,results:out};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));