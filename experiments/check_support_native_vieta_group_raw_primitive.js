function check(ok,msg){if(!ok)throw Error(msg);}
function m(x,p){return (x%p+p)%p;}
function inv(x,p){check(m(x,p)!==0,"nonzero inverse");let e=p-2,r=1;for(x=m(x,p);e;x=m(x*x,p),e>>=1)if(e&1)r=m(r*x,p);return r;}
function add(A,B,p,k){
  if(!A)return B;if(!B)return A;
  const [x,y]=A,[z,w]=B;
  if(x===z&&m(y+w,p)===0)return null;
  const d=x===z?m((3*x*x-24*k*x)*inv(2*y,p),p):m((w-y)*inv(z-x,p),p);
  const u=m(d*d+12*k-x-z,p);return [u,m(d*(x-u)-y,p)];
}
function neg(A,p){return A?[A[0],m(-A[1],p)]:null;}
function shape(x,y,s,p){const d=inv(x+y,p);return [m(12*s*d,p),m(36*s*(x-y)*d,p)];}
function raw(A,s,p){const l=m(12*s*inv(A[0],p),p),h=m(A[1]*l*inv(36*s,p),p);return [m((l+h)*inv(2,p),p),m((l-h)*inv(2,p),p)];}
function ord(A,s,p){const xy=raw(A,s,p);return m(xy[0]+xy[1],p);}
function gc(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a;}
function lval(P,Q){
 const [u,v]=[P[0]-Q[0],P[1]-Q[1]],g=gc(u,v),a=u/g,b=v/g,h=a+b,d=a-b;
 const L=P[0]+P[1]+Q[0]+Q[1],C=P[0]-P[1]+Q[0]-Q[1];
 const A=-h*(h*L+3*d*C),E=4*(a*a-a*b+b*b),c=gc(A,E);
 return [A/c,E/c];
}
function fixture(){
 const p=23,s=1,c=2,R=[[15,37],[9,48],[10,18],[5,40]];
 const a=R.map(([x,y])=>x**3+y**3);
 check(a.join(",")==="54028,111321,6832,64125"&&a.every(v=>m(v,p)===s),"exact scores");
 check(a[0]-a[1]===-57293&&a[2]-a[3]===-57293,"exact nonzero lag");
 check(new Set(R.flat().map(x=>m(x,p))).size===8,"actual distinct native roots");
 const w=R.map(([x,y])=>shape(x,y,s,p));
 const T=add(w[0],w[1],p,0),T2=add(w[2],w[3],p,0);
 check(T.join(",")==="11,5"&&T.join(",")===T2.join(","),"native group co-bin");
 const ell=lval(R[0],R[1]),ell2=lval(R[2],R[3]);
 check(ell.join(",")==="-4570,223"&&ell2.join(",")==="-20077,619","actual different Vieta labels");
 check(ell.concat(ell2).length===4&&[ell,ell2].every(([a,b])=>m(a*inv(b,p),p)===ord(T,s,p))&&ord(T,s,p)===22,"Vieta reductions");
 const b=R.map(([x,y])=>x+c*y);
 check(b[0]-b[1]-b[2]+b[3]===23,"real nonzero raw defect with native alias");
}
function images(){
 let tests=0,def=1;
 for(const p of [23,47,59,71])for(const k of [0,7])for(const s of [1,2,4]){
  if(!m(27*s*s+16*k**3,p))continue;
  const E=[];
  for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(m(x**3+y**3+k*(x+y),p)===s){
    const A=shape(x,y,s,p);check(raw(A,s,p).join(",")===[x,y].join(","),"inverse native chart");E.push(A);
  }
  for(const T of E){
   const H=new Map(),Z=new Map(),A=new Map(),rawSeen=new Set();
   for(const P of E){
     const Q=add(T,neg(P,p),p,k);if(!Q)continue;
     const [x,y]=raw(P,s,p),[z,w]=raw(Q,s,p);
     const h=m(x-z+2*(y-w),p),a=m((x-z)*(y-w),p);
     if(m(x-z,p)||m(y-w,p)){const gap=m(x-z,p)+','+m(y-w,p);check(!rawSeen.has(gap),'native group label plus oriented raw gaps injective');rawSeen.add(gap);}
     if(!a)continue;
     const key=h+","+a,wt=1+(x+3*y)%5;
     H.set(key,(H.get(key)||0)+wt);Z.set(h,(Z.get(h)||0)+wt);A.set(a,(A.get(a)||0)+wt);
   }
   const en=C=>[...C.values()].reduce((s,x)=>s+x*x,0);
   const mass=[...H.values()].reduce((s,x)=>s+x,0);
   const centered=en(H)-en(A)/p-en(Z)/(p-1)+mass*mass/(p*(p-1));
   check(H.size<=E.length&&2*A.size<=E.length+4,"true joint support and symmetric orbits");
   check(centered+1e-8>=(1-Z.size/p)*(1-A.size/(p-1))*en(H),"additive-Mellin joint compression");
   for(const c of [0,2,3,p-1]){
    const C=new Array(p).fill(0);
    for(const P of E){
      const Q=add(T,neg(P,p),p,k);if(!Q)continue;
      const [x,y]=raw(P,s,p),[z,w]=raw(Q,s,p);
      C[m(x-z+c*(y-w),p)]+=1+(x+3*y)%5;
    }
    const supp=C.filter(x=>x).length;check(supp<p,"proper image");
    def=Math.min(def,1-supp/p);
    const e=C.reduce((s,w)=>s+w*w,0), b=C.reduce((s,w)=>s+w,0);
    let sum=0;
    for(let a=1;a<p;a++){
      let rr=0,ii=0;
      for(let z=0;z<p;z++)if(C[z]){const t=2*Math.PI*m(a*z,p)/p;rr+=C[z]*Math.cos(t);ii+=C[z]*Math.sin(t);}
      sum+=rr*rr+ii*ii;
    }
    check(Math.abs(sum-(p*e-b*b))<1e-6 && sum+1e-6>=(p-supp)*e,"primitive projector");
    tests++;
   }
  }
 }
 return [tests,def];
}
fixture();const [tests,def]=images();
console.log("PASS, exact eight-root fixture; "+tests+" native fixed-sum images and projector tests; smallest observed missed proportion "+def);

function prescribedPairPhase(){
 const p=23,s=1,k=0,E=[];
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(m(x**3+y**3,p)===s)E.push(shape(x,y,s,p));
 const bins=[[11,5],E.find(A=>A.join(",")!=="11,5")].map(T=>{
  const out=[];
  for(const P of E){const Q=add(T,neg(P,p),p,k);if(!Q)continue;
   const [x,y]=raw(P,s,p),[u,v]=raw(Q,s,p);
   if(x===u&&y===v)continue;
   out.push([m(x-u,p),m(y-v,p)]);
  }
  return out;
 });
 const data=[];
 for(const [x,y] of bins[0])for(const [z,w] of bins[1])
   data.push({co:[x,y,z,w],wt:(1+(x+y+z+w)%4)*(m(x*z+y*w+3*x,p)%3===0?-1:1)});
 let total=0,norm=data.reduce((s,r)=>s+r.wt*r.wt,0);
 const marg=Array.from({length:4},(_,i)=>new Set(data.map(r=>r.co[i])).size);
 for(let mask=0;mask<16;mask++){
  const H=new Map();let n=0;for(let j=0;j<4;j++)if(mask&(1<<j))n++;
  for(const r of data){const k=r.co.filter((_,j)=>!(mask&(1<<j))).join(",");H.set(k,(H.get(k)||0)+r.wt);}
  total+=(-1)**n*[...H.values()].reduce((s,x)=>s+x*x,0)/p**n;
 }
 check(total+1e-9>=norm*marg.reduce((s,k)=>s*(1-k/p),1),"prescribed nonseparable phase, four primitive projectors");
}
prescribedPairPhase();
console.log("PASS native two-gap injectivity and prescribed nonseparable phase, four primitive projectors");
