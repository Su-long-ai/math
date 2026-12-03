'use strict';
function run(){
 const p=16901,d=130,m=d*d,r=19,q=23,R=r*q,k=-1,f=x=>x**3n-x;
 const mod=(x,p)=>(x%p+p)%p,red=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
 const sy=(x,p)=>Math.min(x,(p-x)%p);
 function tab(p){let t=Array(p).fill(-1);t[0]=0;for(let i=1;i<p;i++)t[i*i%p]=1;return t;}
 const leg=Object.fromEntries([p,q,r].map(l=>[l,tab(l)]));const chi=(x,s)=>leg[s][mod(x,s)];
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const tables=new Map,used=new Set,sc=new Set,carry=2n*BigInt(m)*(BigInt(m)**2n-1n);
 assert(carry%BigInt(p)===0n,'old first prime');
 for(let s=1;s<p;s++){
  const root=[s+m,d*s-1,d*s+1,s-m],z=root.map(BigInt),raw=root.map(x=>sy(mod(x,p),p)),value=z.map(f).map(x=>sy(red(x,p),p));
  const J=f(z[0])+f(z[1]);assert(J-f(z[2])-f(z[3])===carry,'exact carry');
  if(J===0n||J===carry||new Set(raw).size<4||new Set(value).size<4||raw.some(x=>!x||used.has(x))||value.some(x=>!x||sc.has(x)))continue;
  const S=mod(root[0]+root[1],r),T=mod(root[2]+root[3],q),C=red(J,R);
  if(!red(J,r)||!red(J-carry,q)||!S||!T||!mod(root[0]-root[1],r)||!mod(root[2]-root[3],q))continue;
  raw.forEach(x=>used.add(x));value.forEach(x=>sc.add(x));if(!tables.has(C))tables.set(C,[]);
  tables.get(C).push({z,J,S,T,w:1+s%5});
 }
 const pairs=[0,0],nonzeros=[0,0], patterns=[new Set,new Set], fourier=[Array(16).fill(0),Array(16).fill(0)],count=[Array(16).fill(0),Array(16).fill(0)];let cells=0,types=0,N=tables.size;
 const small=(z,w,h,a,l)=>{let [x,u]=z.slice(a,a+2),[y,v]=w.slice(a,a+2);return leg[l][red(-3n*(x-y)*(x-v)*(u-y)*(u-v),l)]};
 const prod=(a,b,p)=>mod(a*b,p),b4=mod(-3,p),b2=12%p;
 for(const [C,ls] of tables){let seen=new Map,uniq=new Set(ls.map(i=>i.S+','+i.T));types+=uniq.size;assert(uniq.size<=R,'local alphabet cap');cells+=ls.length;
 for(const i of ls)for(const j of ls){let h=i.J-j.J;if(!red(h,p)||!h)continue;assert(h%BigInt(R)===0n,'unshifted h has both primes');let a=small(i.z,j.z,h,0,r),b=small(i.z,j.z,h,2,q);
  let type=[i.S,i.T,j.S,j.T].join(',');if(seen.has(type))assert(seen.get(type)===a+','+b,'local type equality');seen.set(type,a+','+b);
  for(let shore=0;shore<2;shore++){pairs[shore]++;let ix=2*shore,[x,u]=i.z.slice(ix,ix+2),[v,w]=j.z.slice(ix,ix+2),L=x+u-v-w,U=x*x+u*u-v*v-w*w;
   const K=(x-v)*(x-w)*(u-v)*(u-w),Lmb=(L*L-2n)**2n+3n*U*U;assert(Lmb===12n*K+4n*h*L+4n,'corrected profile');
   let c=red(Lmb,p);if(!a||!b||!c||c===4||mod(3*c-16,p)===0)continue;
   const b0=red(36n*K+12n*h*L,p),I=mod(12*b4*b0+b2*b2,p),J=mod(72*b4*b2*b0-2*b2**3,p);
   let dd=mod(4*prod(prod(I,I,p),I,p)-prod(J,J,p),p),jd=chi(prod(mod(1728*4,p),prod(prod(I,I,p),prod(I,dd,p),p),p),p);
   let A=mod(-27*I,p),B=mod(-27*J,p),disc=chi(-16*mod(4*prod(prod(A,A,p),A,p)+27*prod(B,B,p),p),p);
   const inv3=mod(p,3)===1?(2*p+1)/3:(p+1)/3;
   assert(jd===chi(3,p)*chi(c-4,p)*chi(c-mod(16*inv3,p),p)&&disc===chi(-1,p)*chi(c-4,p),'independent actual invariants');
   let ss=[jd,disc,a,b];let code=ss.reduce((t,v,i)=>t+((v===1)?1<<i:0),0);patterns[shore].add(code);count[shore][code]+=i.w*j.w;nonzeros[shore]++;
   for(let v=0;v<16;v++){let e=1;for(let t=0;t<4;t++)if(v>>t&1)e*=ss[t];fourier[shore][v]+=e*i.w*j.w;}
  }
 }}
 for(let shore=0;shore<2;shore++)for(let c=0;c<16;c++){let t=0;for(let v=0;v<16;v++){let s=1;for(let j=0;j<4;j++)if(v>>j&1)s*=(c>>j&1)?1:-1;t+=s*fourier[shore][v];}assert(t===16*count[shore][c],'weighted inverse sign transform');}
 assert(patterns.every(a=>a.size===16),'observed every sign combination');return {p,r,q,carry:String(carry),rawRows:cells,scoreBins:N,types,testedPairs:pairs,live:nonzeros,patterns:patterns.map(x=>x.size),weights:count};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));