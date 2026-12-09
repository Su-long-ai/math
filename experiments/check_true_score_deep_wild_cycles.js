// Node >=16, exact BigInt, no dependencies.
// Physical C,p,g charts and deep/wild cycle guards; includes a deliberately incompatible low-digit example.
'use strict';
const md=(x,m)=>(x%m+m)%m;
function power(x,e,m){let y=1n;for(x=md(x,m);e;e/=2n){if(e%2n)y=y*x%m;x=x*x%m;}return y;}
function inv(x,m){let a=md(x,m),b=m,s=1n,t=0n;while(b){let k=a/b;[a,b]=[b,a-k*b];[s,t]=[t,s-k*t];}if(a!==1n)throw Error('nonunit');return md(s,m);}
function test(p,d,n,c){const P=BigInt(p),pd=P**BigInt(d),f=x=>x*x*x+c*x,raw=[],seen=new Set(),mod=x=>(x%p+p)%p;for(let x=1;x<p&&raw.length<n;x++){let v=mod(f(x));if(v&&!seen.has(v)&&!seen.has(p-v)){seen.add(v);raw.push(x);}}
 const bins=new Map();for(let a of raw)for(let y of raw)for(let A of raw)for(let Y of raw){if(new Set([a,y,A,Y]).size<4)continue;let G=f(a)-f(y),C=G-f(A)+f(Y),j=a-y,r=A-Y;if(!mod(C)||!mod(j*r*(j-r))||!mod(G)||!mod(G-C))continue;let key=C+':'+mod(G);if(!bins.has(key))bins.set(key,[]);bins.get(key).push({G,C,j:BigInt(j),r:BigInt(r),roots:[a,y,A,Y]});}
 const tw=x=>power(x,P**BigInt(d-1),pd),wild=x=>md(x*inv(tw(x),pd),pd);let cycles=0,directional=0,wildCompared=0,edges=0,earlyOnly=0;
 for(let es of bins.values()){const N=es.length;if(N<2)continue;let tab=es.map(e=>es.map(z=>{if(e.G===z.G||new Set([...e.roots,...z.roots]).size<8)return null;let a=BigInt(e.C)*(e.j-e.r)*z.j*z.r*(z.j-z.r)*(e.j*z.j-e.r*z.r);if(a%P===0n)return null;edges++;return a;}));
  for(let i=0;i<N;i++)for(let j=0;j<i;j++)for(let a=0;a<N;a++)for(let b=0;b<a;b++){let l=tab[i][a],r=tab[i][b],L=tab[j][a],R=tab[j][b];if([l,r,L,R].includes(null))continue;cycles++;
   let source=es[i].j*es[j].r-es[j].j*es[i].r,target=es[a].r*es[b].j-es[b].r*es[a].j,det=l*R-r*L;
   if((det===0n)!==(source*target===0n))throw Error('exact four-cycle factor');
   if(det%pd===0n&&source*target!==0n)throw Error('deep four-cycle');if(det===0n)directional++;
   if(det%P===0n&&det!==0n)earlyOnly++;
   if(cycles<=100){let wRatio=wild(md(l*R*inv(r*L,pd),pd)),wTest=md(wild(l)*wild(R)*inv(wild(r)*wild(L),pd),pd);if(wTest!==wRatio||power(tw(l),P-1n,pd)!==1n||wild(l)%P!==1n||md(tw(l)*wild(l)-l,pd)!==0n)throw Error('principal-unit quotient');wildCompared++;}
  }
 }
 return {p,d,n:raw.length,cycles,directional,edges,earlyOnly,wildCompared};
}
const result=[[47,12,22,0],[53,12,24,0],[59,12,28,0],[43,12,20,2]].map(x=>test(...x));if(!result.some(x=>x.cycles-x.directional>0))throw Error('no genuinely nonzero true determinant tested');
const p=7n,d=7,pd=p**BigInt(d),omega=x=>power(x,p**BigInt(d-1),pd),w=x=>md(x*inv(omega(x),pd),pd);
if(omega(2n)===2n||w(2n)===1n||omega(2n)%p!==2n||omega(2n)===1n||w(2n)%p!==1n)throw Error('digit countercheck');
if(typeof console!=='undefined')console.log(JSON.stringify(result));result;
