// Genuine common exact-t records and global, center-independent port/chord coloring.
// Run: node experiments/check_support_global_exact_code_port_recut.js
function run(){
  const P=10007, pb=BigInt(P), mod=(v)=>((v%P)+P)%P, toR=x=>Number(x%pb),
    f=x=>x*x*x, fr=x=>mod(x*x*x), q=(x,y)=>mod(x*x+x*y+y*y);
  const B=[5661696n,10893168n,54336n,2808n], V=[289n,78n,2809n,2808n];
  const Rs=Array.from({length:8},(_,i)=>{
    const X=B.map((b,j)=>pb*b+BigInt(i+1)*V[j]), [x,y,z,w]=X;
    const t=f(x)-f(y)-f(z)+f(w), h=x-y-z+w, S=x+y+z+w, U=X.reduce((v,x)=>v+x*x,0n);
    return {i,X,t,g:mod(fr(toR(x))-fr(toR(y))),C:[h**4n-4n*t*h,S,U].join(),
      arms:[[x,y],[x,z]],chords:[[x,y],[x,z],[w,y],[w,z]]};
  });
  const A=Rs.flatMap(r=>r.X);
  if(new Set(A.map(String)).size!==A.length||new Set(A.map(toR)).size!==A.length)throw Error("raw root privacy");
  if(Rs.some(r=>r.t!==Rs[0].t)||!Rs[0].t||Rs[0].t%pb)throw Error("exact native carry");
  const Ng=new Map();for(const x of A)for(const y of A)if(x!==y){
    const g=mod(fr(toR(x))-fr(toR(y)));Ng.set(g,1+(Ng.get(g)||0));
  }
  const live=([X,Y],[A,B])=>{
    const [x,y,a,b]=[X,Y,A,B].map(toR), j=mod(x-y),r=mod(a-b),
      G=mod(fr(x)-fr(y)),D=mod(fr(a)-fr(b)),
      den=mod((a-x)*q(b,y)-(b-y)*q(a,x)),
      num=mod(j*j*q(a,b)-G*r);
    return !!(j&&r&&mod(j-r)&&G&&D&&mod(G-D)&&den&&num&&mod(fr(a)-fr(x))&&
      mod(fr(b)-fr(y))&&mod(a-x)&&mod(b-y)&&X-Y!==A-B&&f(X)-f(Y)!==f(A)-f(B));
  };
  const terms=[],vars=new Map(), exacts=new Set();
  function add(req,key,n,allowed){vars.set(key,n);if(req.has(key))req.set(key,req.get(key).filter(x=>allowed.includes(x)));else req.set(key,allowed);}
  function wt(r,s,u){return 1/(Ng.get(r.g)**2*Ng.get(s.g)*Ng.get(u.g));}
  for(const r of Rs)for(const s of Rs)for(const u of Rs)if(r!==s&&r!==u&&s!==u&&r.g!==s.g&&r.g!==u.g&&s.C!==u.C){
    const chords1=[0,1,2,3].filter(i=>live(r.arms[0],s.chords[i])), chords2=[0,1,2,3].filter(i=>live(r.arms[1],u.chords[i]));
    if(!chords1.length||!chords2.length)continue;
    exacts.add([r.i,s.i,u.i].join());
    const req=new Map();
    for(const a of r.X)add(req,"r"+a,2,[0]);
    for(const a of [...s.X,...u.X])add(req,"r"+a,2,[1]);
    add(req,"g"+r.g,2,[0]);add(req,"g"+s.g,2,[1]);add(req,"g"+u.g,2,[1]);
    add(req,"p"+s.C,2,[0]);add(req,"p"+u.C,2,[1]);
    add(req,"c"+s.i,4,chords1);add(req,"c"+u.i,4,chords2);
    terms.push({r,s,u,req,w:wt(r,s,u)});
  }
  const ass=new Map();
  function evalMass(){
    let W=0;for(const t of terms){let prob=1;
      for(const [k,allowed] of t.req){if(ass.has(k)){if(!allowed.includes(ass.get(k))){prob=0;break;}}
        else prob*=allowed.length/vars.get(k);}
      W+=t.w*prob;
    }return W;
  }
  const old=terms.reduce((s,t)=>s+t.w,0), initial=evalMass(), floor=old/2**21;
  if(initial<floor||!old)throw Error("global expectation bound");
  for(const [k,m] of vars){let max=-1,best=0;for(let i=0;i<m;i++){ass.set(k,i);const z=evalMass();if(z>max){max=z;best=i;}}ass.set(k,best);}
  const attained=evalMass();
  if(attained+1e-13<initial||!attained)throw Error("conditional-expectation selector");
  let walkCount=0, W=0, diagonal=0, bd=new Map();
  const centers=Rs.filter(r=>ass.get("g"+r.g)===0&&r.X.every(x=>ass.get("r"+x)===0));
  const leaf=(index)=>Rs.filter(r=>ass.get("g"+r.g)===1&&ass.get("p"+r.C)===index&&r.X.every(x=>ass.get("r"+x)===1));
  for(const r of centers)for(const s of leaf(0))for(const u of leaf(1)){
    const a=s.chords[ass.get("c"+s.i)], b=u.chords[ass.get("c"+u.i)];
    if(!live(r.arms[0],a)||!live(r.arms[1],b))continue;
    if(!exacts.has([r.i,s.i,u.i].join())||s.C===u.C)throw Error("introduced an invalid code-wedge");
    const w=wt(r,s,u), bdkey=[a[0],b[0]].join();
    walkCount++;W+=w;diagonal+=w*w;bd.set(bdkey,(bd.get(bdkey)||0)+w);
  }
  if(Math.abs(W-attained)>1e-12)throw Error("non-Cartesian reconstruction");
  const hs=[...bd.values()].reduce((s,x)=>s+x*x,0), off=hs-diagonal;
  if(off < W*W/(A.length**2)-W-1e-12||off<-1e-14)throw Error("boundary diagonal ledger");
  return {prime:P,records:Rs.length,roots:A.length,liveOrderedWedges:terms.length,old,initial,attained,walkCount,boundaries:bd.size,hs,off};
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
