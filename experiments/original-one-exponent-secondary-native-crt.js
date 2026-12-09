// node experiments/original-one-exponent-secondary-native-crt.js
'use strict';
const mod=(x,p)=>(x%p+p)%p;
function inv(x,p){for(let b=1;b<p;b++)if(mod(x*b,p)===1)return b;throw Error('inv');}
function pow(x,e,p){let y=1;for(x=mod(x,p);e>0;e=Math.floor(e/2)){if(e%2)y=y*x%p;x=x*x%p;}return y;}
const f=x=>x*x*x;
function read(x,Y,p){let [a,y,b,v]=x,[A,u,B,V]=Y,l=a-b,e=y-v,L=A-B,E=u-V,T=f(a)-f(b)-f(A)+f(B),den=mod((l-L)*(e-E),p),j=a-y,k=b-v,r=A-u,s=B-V,C=f(a)-f(y)-f(A)+f(u);
  let iv=[C,j-r,k,s,k-s,j*k-r*s].reduce((v,a)=>mod(v*a,p),1);
  if(!den||!iv)return null;let h=mod(mod(T,p)*mod(l*e-L*E,p)*inv(den,p),p);
  return h?[h,iv]:null;
}
const pp=[47,53,59,71,83],qq=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83],rows=new Map(),n=21;
for(let a=1;a<=n;a++)for(let y=1;y<=n;y++)for(let b=1;b<=n;b++)for(let v=1;v<=n;v++){if(new Set([a,y,b,v]).size!==4)continue;
 let t=f(a)-f(y)-f(b)+f(v);if(!t||!pp.some(p=>t%p===0)||!qq.some(q=>t%q===0&&pp.some(p=>p!==q&&t%p===0)))continue;
 if(!rows.has(t)) rows.set(t,[]);rows.get(t).push([a,y,b,v]);}
let fixtures=[],used=new Set();for(const p of pp){for(const [t,L] of rows){if(t%p)continue;let rec=null;
  for(const q of qq){if(q===p||t%q||pp.includes(q)||used.has(q))continue;
   for(const x of L){for(const Y of L){if(new Set([...x,...Y]).size!==8)continue;let v=read(x,Y,p),w=read(x,Y,q);
    if(v&&w){rec={p,q,t,x,Y,v,w};break;}}if(rec)break;}if(rec)break;}
  if(rec){fixtures.push(rec);used.add(rec.q);break;}}if(fixtures.length===3)break;}
function gcd(a,b){while(b!==0n)[a,b]=[b,a%b];return a;}
function lcm(a,b){return a/gcd(a,b)*b;}
function invb(a,m){let x=1n,y=0n,A=a,B=m;while(B){let q=A/B;[A,B]=[B,A%B];[x,y]=[y,x-q*y];}if(A!==1n)throw Error('not coprime');return (x%m+m)%m;}
if(fixtures.length<2)throw Error('not enough genuine charts');
let J=1n,R=1n;for(let {p,q} of fixtures){J=lcm(lcm(J,2n*BigInt(q)),BigInt(p-1));R*=BigInt(p);}
let K=J*invb(J%R,R);
for(let m=0;m<31;m++){let u=1n+K*BigInt(m);
 for(const {p,q,v,w} of fixtures){if(u%BigInt(p)!==BigInt((1+m)%p)||u%BigInt(p-1)!==1n||u%BigInt(2*q)!==1n)throw Error('CRT channels mixed');
 // Numerically read actual secondary additive exponent and Legendre factor, and full native unit power.
 if(Number(u%BigInt(q))*w[0]%q!==w[0]||pow(w[1],(q-1)/2,q)===0||pow(v[1],Number(u%BigInt(p-1)),p)!==v[1])throw Error('actual read mismatch');
 }}
console.log(JSON.stringify({fixtures,K:K.toString(),J:J.toString(),R:R.toString()}));
