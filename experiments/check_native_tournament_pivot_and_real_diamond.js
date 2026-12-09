// Exact combinatorial inverse identities plus a diamond on four real mutually live pQ-matched quartets.
'use strict';
const check=(v,t)=>{if(!v)throw Error(t);};
function tri(S,inds=S.map((_,i)=>i)){let z=0;for(let i=0;i<inds.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){let [a,b,c]=[inds[i],inds[j],inds[k]];if(S[a][b]===S[b][c]&&S[b][c]===S[c][a])z++;}return z;}
const curl=(S,a,b,c,d)=>S[a][b]*S[b][c]*S[c][d]*S[d][a];
function audit(S){const n=S.length,dd=S.map(r=>r.filter(x=>x===1).length),rr=dd.map((_,i)=>i).sort((a,b)=>dd[a]-dd[b]||a-b),T=tri(S);
 const d=rr.map(i=>dd[i]);let de=0,span=0,sq=0,back=0;for(let j=0;j<n;j++){de+=j*j-d[j]*d[j];sq+=(j-d[j])**2;for(let i=0;i<j;i++)if(S[rr[i]][rr[j]]===1){span+=j-i;back++;}}
 check(de===2*T&&sq<=2*T&&span===d.reduce((a,v,i)=>a+i*(i-v),0)&&2*span===de+sq&&span<=2*T,'sorted span');let dia=0,ct=0,ne=0;for(let a=0;a<n;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++)for(let d=0;d<c;d++){let u=[curl(S,a,b,c,d),curl(S,a,b,d,c),curl(S,a,c,b,d)];check(u.reduce((v,x)=>v*x,1)===-1,'three curls');let v=u.filter(x=>x<0).length;ne+=v;ct++;dia+=+(v===3);}
 let piv=0;for(let v=0;v<n;v++){let ids=d.map((_,j)=>j).filter(j=>j!==v),St=S.map((r,i)=>r.map((x,j)=>x*(i===v?1:S[v][i])*(j===v?1:S[v][j])));piv+=tri(St,ids);}check(piv===4*dia&&ne===ct+2*dia,'pivot relation');return {tri:T,back,span,dia};}
let tested=0;for(let n=3;n<=6;n++){let e=n*(n-1)/2;for(let bits=0;bits<2**e;bits++){let S=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=0;j<i;j++){S[i][j]=(bits>>k++&1)?1:-1;S[j][i]=-S[i][j];}audit(S);tested++;}}
const m=(x,p)=>(x%p+p)%p,leg=(x,p)=>{x=m(x,p);if(!x)return 0;for(let i=1;i<p;i++)if(i*i%p===x)return 1;return -1;};
const E=[[5,194,48,195],[160,124,130,22],[141,295,263,345],[596,185,590,17]],p=83,q=5,f=x=>x**3,gs=e=>f(e[0])-f(e[1]),cs=e=>gs(e)-f(e[2])+f(e[3]),C=3024;
check(E.every(e=>cs(e)===C&&m(gs(e),p*q)===m(gs(E[0]),p*q)),'exact native bins');check(new Set(E.flat()).size===16,'raw roots repeat');let scores=E.flat().map(x=>m(f(x),p)).map(y=>Math.min(y,p-y));check(!scores.includes(0)&&new Set(scores).size===16,'signed palette alias');
function signs(e,F,pr){let [a,y,A,Z]=e,[b,v,B,V]=F,d1=a-b-A+B,d2=y-v-Z+V,X=f(a)-f(A)-f(b)+f(B),N=(a-b)*(y-v)-(A-B)*(Z-V),j=a-y,r=A-Z,k=b-v,s=B-V;
 const H=[X,N,d1,d2].reduce((t,x)=>t*leg(x,pr),1),I=[C,j-r,k,s,k-s,j*k-r*s].reduce((t,x)=>t*leg(x,pr),1);return [H,I,leg(j*r,pr)];}
let S=E.map((e,i)=>E.map((z,j)=>{if(i===j)return 0;check(gs(e)!==gs(z),'zero lag');let p0=signs(e,z,p),q0=signs(e,z,q);check(!p0.includes(0)&&!q0.includes(0),'not live');return p0.reduce((a,b)=>a*b,1);}));for(let i=0;i<4;i++)for(let j=0;j<4;j++)check(S[i][j]===-S[j][i],'not skew');check(audit(S).dia===1,'not genuine diamond');const result={tested,p,q,C,exactHeads:E.map(gs),S,threeCurls:[curl(S,0,1,2,3),curl(S,0,1,3,2),curl(S,0,2,1,3)]};if(typeof console!=='undefined')console.log(JSON.stringify(result));result;