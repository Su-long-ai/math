#!/usr/bin/env node
function run(log) {
 function insist(x,s){if(!x)throw Error(s);}
 function fieldGraph(q,k){
  const m=x=>(x%q+q)%q, Q=(x,y)=>m(x*x+x*y+y*y+k), Fp=x=>m(3*x*x+k);
  const inv=Array(q).fill(0);for(let i=1;i<q;i++)for(let j=1;j<q;j++)if(i*j%q===1){inv[i]=j;break;}
  const c=(x,y)=>m(Q(x,y)*inv[m(y-x)]);
  const disc=(x,h)=>m(h*h-6*x*h-3*x*x-4*k);
  function common(x,y){
    if(x===y)return true;
    // Delta_x-Delta_y=(y-x)(6h+3(x+y)), so a common root is h=-(x+y)/2.
    const h=m(-(x+y)*inv[2]);
    return disc(x,h)===0&&disc(y,h)===0;
  }
  const pair=[], idx=Array.from({length:q},()=>Array(q).fill(-1));
  for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(x!==y&&Fp(x)&&Fp(y)&&!common(x,y)){
    idx[x][y]=pair.length;pair.push([x,y]);
  }
  const edges=pair.map(()=>[]);
  for(let i=0;i<pair.length;i++){
    const [x,y]=pair[i];
    for(let X=0;X<q;X++)if(X!==x){
      const h=c(x,X);
      if(!disc(x,h)||!disc(X,-h)||!disc(y,h))continue;
      for(let U=0;U<q;U++)if(U!==y&&idx[X][U]>=0&&disc(U,-h)&&c(y,U)===h){
        insist(m((X-x)*Q(y,U)-(U-y)*Q(x,X))===0,"literal D edge");
        edges[i].push(idx[X][U]);
      }
    }
  }
  for(let i=0;i<edges.length;i++)for(const j of edges[i])insist(edges[j].includes(i),"symmetric branch edge masks");
  insist(edges.every(l=>l.length<=2*q),"monic quadratic neighbor cap");
  if(q<=31){
    let hs=0,worst=0;
    for(let i=0;i<edges.length;i++){
      const counts=new Int32Array(pair.length);
      for(const j of edges[i])for(const k of edges[j])for(const l of edges[k])counts[l]++;
      for(const count of counts){hs+=(count-q)**2;worst=Math.max(worst,count);}
    }
    insist(worst<=25*q&&hs<=50*q**5,"finite all-entry/HS diagnostic");
    log("q="+q+", κ="+k+", vertices="+pair.length+", max A³/q="+(worst/q).toFixed(3)+", HS²/q⁵="+(hs/q**5).toFixed(3));
  }
  return {m,Q,Fp,disc,common};
 }
 for(const q of [11,17,23,29,31]) for(const k of [0,1,-3,2]) fieldGraph(q,k);
 const E=[57n,415n,519n,186n],F=[379n,162n,634n,2n],f=x=>x**3n,t=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
 insist(t(E)===t(F)&&new Set([...E,...F]).size===8,"actual eight private roots");
 const [x,y,X,U]=[E[2],E[3],F[2],F[0]],a=X-x,b=U-y,Q=(x,y)=>x*x+x*y+y*y,A=Q(x,X),B=Q(y,U),j=x-y;
 const D=a*B-b*A,N=j*Q(X,U)-(X-U)*Q(x,y);
 const res=3n*a*(X-y)**2n*(X+y)*j*(j*X*X-y*(2n*x+y)*X+x*(2n*x*x+y*y));
 const cert=a*A*(3n*y*y)*res*(3n*y*y*A*A);
 insist(a%23n===0n&&b%23n!==0n&&D%23n!==0n,"same actual old pole p=23");
 for(const q of [83n,4289n]){
   insist(D%q===0n&&cert%q!==0n&&N%q!==0n&&B%q!==0n,"both actual complementary pole divisors");
   const k=0,m=x=>Number((x%q+q)%q), fp=x=>m(3n*x*x), Dlt=(x,z)=>m(z*z-6n*x*z-3n*x*x);
   function common(r,s){const h=m(-(r+s)*((q+1n)/2n));return !Dlt(r,BigInt(h))&&!Dlt(s,BigInt(h));}
   insist(m(x-y)&&m(X-U)&&fp(x)&&fp(y)&&fp(X)&&fp(U)&&!common(x,y)&&!common(X,U),"valid good vertex coordinates at both new primes");
 }
 log("PASS actual shared true eight-root cross-face D="+D+" has distinct q=83,4289 complementary poles and original p=23");
}
run(console.log);
