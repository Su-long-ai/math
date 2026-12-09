'use strict';
const gcd=(x,y)=>y?gcd(y,x%y):x<0n?-x:x;
function rat(x,y){if(!y)throw Error('undefined');let g=gcd(x,y)*(y<0n?-1n:1n);return [x/g,y/g]}
function scalar(P,c){return P.map(a=>a*c)}
function add(P,Q){return Array.from({length:Math.max(P.length,Q.length)},(_,i)=>(P[i]||0n)+(Q[i]||0n))}
function mul(P,Q){let r=Array(P.length+Q.length-1).fill(0n);P.forEach((a,i)=>Q.forEach((b,j)=>r[i+j]+=a*b));return r}
function trim(P){while(P.length&&P[P.length-1]===0n)P.pop();return P}
const ev=(P,x)=>P.reduceRight((v,a)=>a+x*v,0n);
// Exact determinant of the univariate Sylvester matrix (fraction-free Bareiss).
function res(P,Q){let m=P.length-1,n=Q.length-1,N=m+n,T=Array.from({length:N},()=>Array(N).fill(0n));
 for(let i=0;i<n;i++)for(let j=0;j<=m;j++)T[i][i+j]=P[m-j];
 for(let i=0;i<m;i++)for(let j=0;j<=n;j++)T[n+i][i+j]=Q[n-j];
 let old=1n,s=1n;for(let k=0;k<N-1;k++){let l=k;while(l<N&&!T[l][k])l++;if(l===N)return 0n;
 if(l!==k){[T[k],T[l]]=[T[l],T[k]];s=-s}const p=T[k][k];
 for(let i=k+1;i<N;i++)for(let j=k+1;j<N;j++)T[i][j]=(T[i][j]*p-T[i][k]*T[k][j])/old;old=p}return s*T[N-1][N-1]}
function run(k0,upper,lower){let k=BigInt(k0),U=upper.map(BigInt),V=lower.map(BigInt),g=x=>x**3n+k*x,t0=u=>g(u[0])-g(u[1])-g(u[2])+g(u[3]),t=t0(U);
 if(t!==t0(V)||!t||new Set(U.concat(V)).size<8)throw Error('not a source');
 let [a,y,b,z]=U,[A,Y,B,Z]=V,alpha=g(a)-g(y),beta=g(A)-g(Y),j=a-y,h=b-z,r=A-Y,s=B-Z;
 const F=[0n,3n*A**2n+k,-3n*A,1n],c=rat((alpha-beta)*(j-r)*(h-s),(alpha+beta-t)*(j+s)*(h+r));
 const flip=q=>[q[3],q[2],q[1],q[0]],I=(q,v)=>{const j=q[0]-q[1],k=q[2]-q[3],r=v[0]-v[1],s=v[2]-v[3];return(g(q[0])-g(q[1])-g(v[0])+g(v[1]))*(j-r)*k*s*(k-s)*(j*k-r*s)};
 const K=rat(I(U,V)*I(flip(U),flip(V)),I(flip(U),V)*I(U,flip(V)));
 if(K[0]*c[1]**2n!==K[1]*c[0]**2n||j+h===0n||2n*alpha===t||ev(F,j)===t-alpha||ev(F,-h)===alpha)throw Error('gate');
 for(const w of [c,[-1n,1n]]){const M=scalar(mul(add([alpha],scalar(F,-1n)),[j,-1n]),w[1]),N=scalar(mul(add([alpha-t],F),[h,1n]),w[0]);
 const D=trim(add(M,N)),P=trim(add(scalar(M,h),scalar(N,-j))),R=res(D,P);
 if(!R||D.length!==(w[0]===-w[1]?4:5))throw Error('common root/degree');
 if(w===c&&(ev(P,r)!==s*ev(D,r)||R%ev(D,r)!==0n))throw Error('exact divisor');}
 return {k:k0,t:String(t),curl:K.map(String),signedRoot:c.map(String)};
}

const fixtures=[[0,[10,28,14,30],[1,2,4,15]],[0,[20,13,1,2],[8,28,25,35]],[-3,[2,3,19,25],[1,10,16,24]],[1,[2,4,8,12],[1,10,18,20]]];
for(const t of fixtures)console.log(JSON.stringify(run(...t)));
