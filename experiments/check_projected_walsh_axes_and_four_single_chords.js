'use strict';
function go(){
 const P=x=>2*x**3+x*x-3*x,x=[2,11,7,32],y=[5,10,18,30];
 // Positive corner 1 and 4; negative corner 2 and 3 of the original physical rectangle.
 const a=[x[0],x[1],y[2],y[3]],c=[x[2],x[3],y[0],y[1]],rows=[a,c];
 const mod=(x,p)=>(x%p+p)%p, total=z=>z.reduce((i,j)=>i+j,0), eq=(x,y)=>{if(JSON.stringify(x)!==JSON.stringify(y))throw Error(JSON.stringify([x,y]));};
 let axes=[],parts=[],mats=[];
 for(let m of [2,1,3]){let bit=i=> ((i&1)&&(m&1)?1:0)^((i&2)&&(m&2)?1:0);
 let g=[0,1].map(w=>[0,1].map(k=>total(rows[w].filter((_,i)=>bit(i)===k).map(P))));
 let v=[g[0][0],g[1][0],g[1][1],g[0][1]],t=v[0]-v[1],h=v[0]-v[2];eq(t,v[2]-v[3]);eq(h,v[1]-v[3]);axes.push([t,h]);mats.push(v);
 for(let rival of [0,1])parts.push(Array.from({length:8},(_,k)=>bit(k%4)^(rival*Math.floor(k/4))));
 }
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let b=[0,0,0,0];for(let k=0;k<8;k++)b[2*parts[i][k]+parts[j][k]]++;eq(b,[2,2,2,2]);}
 let [Rr,Cr]=axes;for(let w=0;w<2;w++){let rr=w?Rr[1]-Rr[0]:Rr[1]+Rr[0],cc=w?Cr[1]-Cr[0]:Cr[1]+Cr[0];
 eq([(rr+cc)/2,(rr-cc)/2],[P(rows[w][0])-P(rows[w][3]),P(rows[w][1])-P(rows[w][2])]);}
 const crt=(mods,rs)=>{let b=0,step=1;for(let i=0;i<mods.length;i++){while(mod(b,mods[i])!==mod(rs[i],mods[i]))b+=step;step*=mods[i];}return b||step;};
 let pr=[47,53],b=crt(pr,[axes[0][0],-axes[0][1]]);let col=new Set([a[0],c[0],c[1],a[2]]),F=z=>P(z)+(col.has(z)?b:0);
 let V=[F(a[0])+F(a[1]),F(c[0])+F(c[1]),F(c[2])+F(c[3]),F(a[2])+F(a[3])];eq(V,mats[0].map((x,i)=>x+[1,2,0,1][i]*b));eq(V[0]+V[3],V[1]+V[2]);eq(mod(V[0]-V[1],pr[0]),0);eq(mod(V[0]-V[2],pr[1]),0);
 let gam=a.map((z,i)=>P(z)-P(c[i])),sg=[1,1,-1,-1],pr4=[47,53,59,71],bias=crt(pr4,gam.map((x,i)=>sg[i]*x)),colors=new Set([c[0],c[1],a[2],a[3]]),G=z=>P(z)+(colors.has(z)?bias:0);
 for(let i=0;i<4;i++)eq(mod(G(a[i])-G(c[i]),pr4[i]),0);eq(total(a.map(G)),total(c.map(G)));eq(total(a)-total(c),7);
 return {physicalPositive:a,physicalNegative:c,nativeFrames:axes,independentPartitionPairs:15,binaryOneColorGauge:{pr,b,V},individualFourPrimeGauge:{pr4,bias,gam,tilted:a.map((z,i)=>G(z)-G(c[i]))},ordinaryDefect:7};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(go()));
