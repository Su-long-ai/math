// Unrestricted real C grouping, NOT a native p test. Checks the crossed odd-class projection and real obstruction.
'use strict';
const md=(x,p)=>(x%p+p)%p;
function test(p){const chi=Array(p).fill(-1),inv=Array(p).fill(0);chi[0]=0;for(let j=1;j<p;j++){chi[j*j%p]=1;for(let k=1;k<p;k++)if(j*k%p===1){inv[j]=k;break;}}
 const leg=x=>chi[md(x,p)],N=p-1;
 let same=0,safe=0,mixGram=0;for(let x=1;x<p;x++)for(let y=1;y<p;y++){
   const m=leg((x-y)*(inv[x]-inv[y])),sq=leg((x-y)*(x*x-y*y));
   if(x===y){if(m||sq)throw Error('diagonal');continue;}
   if(m!==leg(-1)*leg(x)*leg(y)||sq!==leg(x+y))throw Error('curve distinction');same++;safe++;
  }
 for(let i=1;i<p;i++){let row=0;for(let j=1;j<p;j++){let a=0;for(let y=1;y<p;y++)a+=leg((i-y)*(i-inv[y]))*leg((j-y)*(j-inv[y]));row+=Math.abs(a);}
   mixGram=Math.max(mixGram,row);}
 const f=x=>x*x*x+2*x,n=25,by=new Map();for(let a=1;a<=n;a++)for(let y=1;y<=n;y++)for(let r=1;r<=n;r++)for(let s=1;s<=n;s++){
    if(new Set([a,y,r,s]).size<4)continue;let h=f(a)-f(y),C=h-f(r)+f(s);if(!C)continue;if(!by.has(C))by.set(C,[]);
    by.get(C).push({a,y,r,s,g:[a-y,r-s],z:[a-r,y-s,f(a)-f(r)]});}
 const cells=[...by].filter(x=>x[0]>0).sort((x,y)=>y[1].length-x[1].length).slice(0,5);let checked=[0,0,0],sq=[0,0,0];
 for(let [C,A] of cells)for(let E of A)for(let F of A){
   if(new Set([E.a,E.y,E.r,E.s,F.a,F.y,F.r,F.s]).size!==8)continue;
   const [j,r]=E.g,[k,s]=F.g,D=j*k-r*s;if(!D||!md(r*k,p))continue;
   const u=md(j*inv[md(r,p)],p),v=md(s*inv[md(k,p)],p),ds=[(E.a-F.a)-(E.r-F.r),(E.y-F.y)-(E.s-F.s),(f(E.a)-f(F.a))-(f(E.r)-f(F.r))];
   for(let i=0;i<3;i++){const dt=E.z[i]-F.z[i];if(dt!==ds[i]||leg(D*dt)!==leg(r*k)*leg(u-v)*leg(dt))throw Error('physical odd pair');if(!dt)continue;checked[i]++;let vv=D*dt;if(vv>0&&Math.floor(Math.sqrt(vv))**2===vv)sq[i]++;}
 }
 return {p,same,safe,mixGram,largestC:cells[0][0],largestRoster:cells[0][1].length,checked,sq};}
const r=[31,43,53].map(test);if(!r.every(x=>x.checked.every(a=>a>0)))throw Error('no physical tests');if(typeof console!=='undefined')console.log(JSON.stringify(r));r;
