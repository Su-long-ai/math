'use strict';
function run(){
 const mod=(a,p)=>(a%p+p)%p;let prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
 const inv=(a,p)=>{for(let k=1;k<p;k++)if(mod(a*k,p)===1)return k;throw Error('nonunit')};
 function add(p,P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[z,w]=Q;if(x===z&&mod(w+y,p)===0)return null;let l=mod(x===z?3*x*x*inv(2*y,p):(w-y)*inv(z-x,p),p),r=mod(l*l-x-z,p);return [r,mod(l*(x-r)-y,p)];}
 function ord(p,T){let A=null;for(let i=1;i<=2*p+10;i++){A=add(p,T,A);if(!A)return i;}throw Error('bad ord');}
 let L=[];for(let m=2;L.length<81;m++){let D=3*m*m-3*m+1;if(!prime(D))continue;let Y=36*(2*m-1)*D,B=[12*D,Y];for(let t=13;t<100;t++){if(!prime(t)||D%t===0)continue;let r=ord(t,B.map(x=>mod(x,t)));if(r>12){let n=L.length;L.push({e:[n%3,Math.floor(n/3)%3,Math.floor(n/9)%3,Math.floor(n/27)%3],m,D,test_prime:t,reduced_order:r});break;}}}
 if(new Set(L.map(z=>z.D)).size!==81)throw Error('not independent');
 return L;}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));
