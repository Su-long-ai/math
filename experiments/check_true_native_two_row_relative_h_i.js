// Two actually distinct old quartets and two unnormalized readings on the same native lag.
// The finite fields illustrate the geometry, not the O(n) integer or uniform Bezout bound.
function check(p,c){
 const mod=x=>(x%p+p)%p,inv=Array.from({length:p},(_,x)=>{if(!x)return 0;let v=1;while(x*v%p!==1)v++;return v}),f=x=>mod(x**3+c*x);
 let raw=[];for(let a=0;a<p;a++)for(let y=0;y<p;y++)for(let b=0;b<p;b++)for(let v=0;v<p;v++)if(!mod(f(a)-f(y)-f(b)+f(v))&&new Set([a,y,b,v]).size===4){let B=mod(b-a),u=mod(v-y),j=mod(a-y),k=mod(b-v),g=mod(f(b)-f(a)),G=mod(f(a)-f(y));
 if(!B||!u||!j||!k||!G||!g)continue;raw.push({a,b,y,v,B,u,j,k,g,G});}
 function word(X,Y){
 let A=Y.a,D=Y.B,w=Y.u,J=mod(-Y.j),K=mod(-Y.k),T=mod(f(Y.b)-f(A)-X.g),d=mod((D-X.B)*(w-X.u));
 if(!d||!T)return null;
 let h=mod(T*mod(X.B*X.u-D*w)*inv[d]),i=mod(mod(mod(X.k*K)*mod(f(Y.y)-f(A)+X.G))*mod((J+X.j)*(K+X.k))*mod(J*K-X.j*X.k));
 return i?[h,i]:null;}
 let count=0,points=0,max=0;
 const rng=(i,n)=>(i*137+73)%n;let last=0;
 for(let u=0;u<raw.length*4&&count<48;u++){let x=raw[rng(u,raw.length)],z=raw[rng(7*u+3,raw.length)];if(x.B===z.B||x.u===z.u||x.j===z.j||!mod(x.B**3-x.u**3)||!mod(x.B**3-z.u**3))continue;count++;
 let tab=new Map();for(const y of raw){let a=word(x,y),b=word(z,y);if(!a||!b)continue;let h=mod(a[0]-b[0]),t=mod(a[1]*inv[b[1]]),key=h+','+t;tab.set(key,(tab.get(key)||0)+1);points++;}for(const m of tab.values())max=Math.max(max,m);}
 for(let j=1;j<p;j++)for(let k=1;k<p;k++)for(let g=1;g<p;g++){
  const mul=(a,b)=>{let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let h=0;h<b.length;h++)z[i+h]=mod(z[i+h]+a[i]*b[h]);return z;};
  let v=mul(mul([j,1],[mod(k+g),1]),[mod(-j*k),g,1]);if(v[3]!==mod(j+k+2*g)||v[2]!==mod(g*(2*j+k+g)))throw Error('quartic coefficient');}
 if(!count||!points)throw Error('empty real experiment');
 return {p,c,rows:raw.length,count,points,max};}
const res=[];for(const p of [11,13,17])for(const c of [0,1,-1])res.push(check(p,c));
if(typeof console!=='undefined')console.log(JSON.stringify(res));res;