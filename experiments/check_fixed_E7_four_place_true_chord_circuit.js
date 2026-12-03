'use strict';
function run(){
 const mod=(a,p)=>(a%p+p)%p,inv=(a,p)=>{for(let i=1;i<p;i++)if(mod(a*i,p)===1)return i;throw Error('nonunit');},same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function plus(P,Q,p){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&mod(y+v,p)===0)return null;let l=mod(x===u?3*x*x*inv(2*y,p):(v-y)*inv(u-x,p),p),t=mod(l*l-x-u,p);return [t,mod(l*(x-t)-y,p)];}
 const neg=(P,p)=>P?[P[0],mod(-P[1],p)]:null,point=(x,y,p,z=1)=>{let q=mod(x*x+x*y+y*y,p),w=inv(z,p);return [mod(12*q*mod(w*w,p),p),mod(36*(x+y)*q*mod(w*w*w,p),p)];};
 function one(p){let L=[];for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(mod(x**3-y**3-7,p)===0)L.push({x,y,P:point(x,y,p)});
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let k=j+1;k<L.length;k++){let U=plus(plus(L[i].P,L[j].P,p),neg(L[k].P,p),p);let l=L.findIndex(z=>same(z.P,U));if(l<0||[i,j,k].includes(l))continue;let A=[i,j,k,l].map(z=>L[z]);if(new Set(A.flatMap(z=>[z.x,z.y])).size!==8)continue;return A;}throw Error('no private packet '+p);}
 let pr=[17,23,29,41],L=pr.map(one);
 function crt(res){let x=0n,m=1n;for(let i=0;i<pr.length;i++){let p=BigInt(pr[i]);while(x%p!==BigInt(res[i]))x+=m;m*=p;}return [x,m];}
 let a=[],c=[],g=[];for(let j=0;j<4;j++){let [x,m]=crt(L.map(z=>z[j].x)),[y]=crt(L.map(z=>z[j].y));x+=m*BigInt(2+j);y+=m;a.push(x);c.push(y);g.push(x**3n-y**3n);}
 const gcd=(x,y)=>y===0n?x:gcd(y,x%y);function cube(x){if(x<0n)x=-x;let lo=0n,hi=1n;while(hi**3n<x)hi*=2n;while(hi-lo>1n){let mid=(hi+lo)/2n;if(mid**3n>=x)hi=mid;else lo=mid;}return hi**3n===x||lo**3n===x;}
 function sameclass(x,y){let h=gcd(x,y);return cube(x/h)&&cube(y/h);}
 for(let i=0;i<4;i++){if(sameclass(g[i],7n))throw Error('old class');for(let j=0;j<i;j++)if(sameclass(g[i],g[j]))throw Error('class alias');}
 function recheck(p){let V=[];for(let i=0;i<4;i++){let t=Number(g[i]%BigInt(p));if(!t)return 'bad';let z=1;while(z<p&&mod(7*z**3-t,p))z++;if(z===p)throw Error('bad cube');V.push(point(Number(a[i]%BigInt(p)),Number(c[i]%BigInt(p)),p,z));}
 let left=plus(V[0],V[1],p),right=plus(V[2],V[3],p);return {left,right,relation:same(left,right)};}
 let local=pr.map(p=>[p,recheck(p)]);if(local.some(z=>!z[1].relation))throw Error('not closed');let control=[47,53,59,71,83,89,101].map(p=>[p,recheck(p)]).find(z=>z[1]!=='bad'&&!z[1].relation);if(!control)throw Error('no control');
 return {scope:'one circuit column, not a full projected weighted octuple ensemble',fixed_curve:'Y^2=X^3-21168',a:a.map(String),c:c.map(String),g:g.map(String),four_distinct_cubic_classes:true,local,control};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));
