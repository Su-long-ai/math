function assert(v,s){if(!v)throw Error(s||"assertion");}
let probes=0,nonconstant=0,starPairs=0,retained=0,primes=[];
for(let p of [59,71,83,97,107,109,113,127]){
 const m=x=>((x%p)+p)%p,inv=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(m(a*b)===1){inv[a]=b;break;}
 let here=0;
 for(let kappa of [-3,1,7]){
  const f=x=>m(x*x*x+kappa*x),Q=(x,y)=>m(x*x+x*y+y*y+kappa),neg=a=>a&&[a[0],m(-a[1])],t2=m(-12*kappa);
  function add(a,b){
   if(!a)return b;if(!b)return a;if(a[0]===b[0]&&m(a[1]+b[1])===0)return null;
   const l=a[0]===b[0]?m((3*a[0]*a[0]+2*t2*a[0])*inv[m(2*a[1])]):m((b[1]-a[1])*inv[m(b[0]-a[0])]);
   const x=m(l*l-t2-a[0]-b[0]);return[x,m(l*(a[0]-x)-a[1])];
  }
  function mul(k,a){if(k<0)return mul(-k,neg(a));let b=null;for(;k;a=add(a,a),k>>=1)if(k&1)b=add(b,a);return b;}
  function sec(x,c,k,sgn){
   const D=m(sgn*(f(x)-f(c)));if(!D||!m(16*kappa**3+27*D*D))return null;
   const a=sgn===1?x:c,b=sgn===1?c:x,R=m(a-b),S=m(a+b);
   const P=[m(12*D*inv[R]),m(36*m(D*S)*inv[R])];
   assert(m(P[1]**2-(P[0]**3+t2*P[0]**2-432*D**2))===0,"literal Weierstrass chart");
   const W=mul(k,P);if(!W||!W[0])return null;
   const rr=m(12*D*inv[W[0]]),ss=m(W[1]*inv[m(3*W[0])]),
      U=m(m(ss+rr)*inv[2]),V=m(m(ss-rr)*inv[2]);
   assert(m(f(U)-f(V))===D,"literal nonpure section score");
   probes++;here++;return[U,V];
  }
  const phi=([x,y],[z,w])=>m(m((x-y)*Q(z,w)-(z-w)*Q(x,y))*m(f(z)-f(x))*
                             inv[m((z-x)*Q(w,y)-(w-y)*Q(z,x))]);
  for(let c of [2,3,7,11])for(let j of [1,2,3,4,5,-2,-3]){
   const vals=[...Array(p).keys()].map(x=>sec(x,c,j,1)).filter(Boolean);
   if(new Set(vals.map(p=>p[0])).size>1&&new Set(vals.map(p=>p[1])).size>1)nonconstant++;
  }
  const r=3,s=11,rows=[];
  if(f(r)===f(s))continue;
  const signed=v=>Math.min(v,p-v),usedRaw=new Set([signed(r),signed(s)]),
       usedScore=new Set([signed(f(r)),signed(f(s))]);
  for(let x=0;x<p;x++){
   const u=sec(x,r,3,-1),v=sec(x,s,4,-1);if(!u||!v)continue;
   const raw=[x,...u,...v].map(signed),scores=[x,...u,...v].map(z=>signed(f(z)));
   if(new Set(raw).size!==5||new Set(scores).size!==5||raw.some(z=>usedRaw.has(z))||scores.some(z=>usedScore.has(z)))continue;
   raw.forEach(z=>usedRaw.add(z));scores.forEach(z=>usedScore.add(z));rows.push([x,u,v]);retained++;
  }
  for(let [x,u,v] of rows)for(let [y,a,b] of rows)if(x!==y&&[phi([x,s],[y,r]),phi([x,r],[y,s]),phi(v,a),phi(u,b)].every(Boolean))starPairs++;
 }
 primes.push([p,here]);
}
console.log(JSON.stringify({probes,nonconstant,starPairs,retained,primes}));
