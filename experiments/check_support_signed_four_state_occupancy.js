/* Standalone node test; no dependencies. Exact genuine roots and projected integer numerators. */
function ok(b, m) { if (!b) throw new Error(m); }
function mod(x,p) { return ((x%p)+p)%p; }
function prime(p) { for (let d=2;d*d<=p;d++) if (p%d===0) return false; return p>1; }
function pow(a,b,p) { let x=BigInt(a), y=BigInt(b), z=BigInt(p), r=1n; while(y){ if(y&1n)r=r*x%z; x=x*x%z; y>>=1n; } return Number(r); }
function bump(count,k) { count.set(k,(count.get(k)||0)+1); }
function cube(x) { return BigInt(x)**3n; }
function actual(m,J) {
  const W=2*m*m, B=Array.from({length:m},(_,i)=>2*m*i+(i*i)%m);
  const a=[5*W,10*J*W], S=[];
  for (const A of a) for (const s of [-1,1]) for(const b of B) S.push(A+s*(W+b));
  for(let j=0;j<J-4;j++)for (const b of B) S.push((20+3*j)*W+b);
  let p=100*J*m*m; while(p%3!==2 || !prime(p))p++;
  ok(p<=400*J*m*m,'prime range'); ok(new Set(S).size===J*m,'distinct strips');
  const exp=(2*p-1)/3, root=(x)=>pow(x,exp,p);
  for(const score of S){const x=root(score);ok(x>0 && cube(x)%BigInt(p)===BigInt(score),'actual root');}
  const Ng=new Map(), dC=new Map();
  for(const s of S)for(const t of S){bump(Ng,mod(s-t,p));bump(dC,mod(s+t,p));}
  const E=[];
  for(const A of a){
    ok(dC.get(2*A)===2*m,'exact alternate population');
    const rows=[];
    for (const bj of B) for (const bk of B) {
      if (bj===bk) continue;
      const [x,y,z,w]=[A+W+bj,A+W+bk,A-W-bk,A-W-bj].map(root);
      ok(Ng.get(mod(bj-bk,p))===J,'exact original population');
      ok(new Set([x,y,z,w]).size===4,'four distinct true roots');
      const t=cube(x)+cube(w)-cube(y)-cube(z);
      ok(t%BigInt(p)===0n,'first-prime mark');
      const C=2*A, aPot=mod(3*(x*x+w*w),p), bPot=mod(3*(y*y+z*z),p);
      if(!t || !mod(x+w-y-z,p)|| aPot===bPot || !mod(z+w-x-y,p))continue;
      rows.push({x,y,z,w,C,a:aPot,b:bPot});
    }
    ok(rows.length>m*m/3 && rows.length<p,'large nondegenerate sections');
    E.push(rows);
  }
  let B0=0,U=0,V=0,dots=new Map();
  for(const x of E[1])for(const y of E[0]){
    ok(new Set([x.x,x.y,x.z,x.w,y.x,y.y,y.z,y.w]).size===8,'distinct true eight roots');
    const u=mod(x.a-y.a,p), v=mod(x.b-y.b,p);
    B0++; if(u!==0)U++; if(v!==0)V++; if(u!==0&&v!==0)bump(dots,(u*v)%p);
  }
  ok(dots.size>0,'nonzero product');
  for(const c of [1,2,...dots.keys()]){
    const num=BigInt(p*p)*BigInt(dots.get(c)||0)-BigInt(p)*BigInt(U+V)+BigInt(p-1)*BigInt(B0);
    ok(num%BigInt(p)===-BigInt(B0)%BigInt(p) || (num+BigInt(B0))%BigInt(p)===0n,'axis Fourier projection');
    ok(num!==0n,'genuine projected row nonzero');
  }
  return {p,n:S.length,J,actual:[E[0].length,E[1].length],cross:B0,ratio:[2*m,J],productResidues:dots.size};
}
function gram(p){
  const e=k=>[Math.cos(2*Math.PI*mod(k,p)/p),Math.sin(2*Math.PI*mod(k,p)/p)];
  const H=new Map();
  for(let r=1;r<p;r++)for(let s=1;s<p;s++){
    const xs=[];
    for(let c=1;c<p;c++){
      let a=0,b=0;
      for(let u=1;u<p;u++){const x=e(-r*u-s*c*pow(u,p-2,p));a+=x[0];b+=x[1];}
      xs.push([a,b]);
    }
    H.set(r*p+s,xs);
  }
  let cases=0;
  for(const [i,us] of H)for(const [j,vs] of H){
    let a=0,b=0; for(let k=0;k<us.length;k++){a+=us[k][0]*vs[k][0]+us[k][1]*vs[k][1];b+=us[k][1]*vs[k][0]-us[k][0]*vs[k][1];}
    const t=((Math.floor(i/p)*(i%p)-Math.floor(j/p)*(j%p))%p===0?p*p:0)-(p+1);
    ok(Math.abs(a-t)<1e-7 && Math.abs(b)<1e-7,'literal Kloosterman Gram');
    cases++;
  }
  return cases;
}
const result={families:[[7,4],[11,6],[17,8]].map(([m,J])=>actual(m,J)),gram:gram(11)};

function signedProjector(p){
  const S=[1,2,3,4,7,9,10].filter(x=>x<p), n=S.length, root=(z)=>pow(z,(2*p-1)/3,p);
  ok(p%3===2,'inert small prime');
  const occ=new Map(), rows=new Map(), mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], bar=([a,b])=>[a,-b];
  const cis=k=>[Math.cos(2*Math.PI*mod(k,p)/p),Math.sin(2*Math.PI*mod(k,p)/p)];
  const ph=[[1,0],[0,1],[-1,0],[0,-1]];
  for(const x of S)for(const y of S){const g=mod(x-y,p);bump(occ,g);if(!rows.has(g))rows.set(g,[]);rows.get(g).push([x,y]);}
  const add=(map,k,[a,b])=>{const [c,d]=map.get(k)||[0,0];map.set(k,[a+c,b+d]);};
  const key=(t,u,v)=>p*p*t+p*u+v;
  const unpack=k=>[Math.floor(k/(p*p)),Math.floor(k/p)%p,k%p];
  const F=new Map();
  for(const [g,R] of rows)for(const [x,y] of R)for(const [z,w] of R){
    const C=mod(x+w,p), u=mod(3*(root(x)**2+root(w)**2),p), v=mod(3*(root(y)**2+root(z)**2),p);
    const [a,b]=ph[(x+2*y+3*z+w)%4], f=1/(n*n*occ.get(g));
    add(F,key(C,u,v),[a*f,b*f]);
  }
  const B=new Map();
  for(const [i,wi] of F)for(const [j,wj] of F){
    const x=unpack(i), y=unpack(j), z=x.map((v,k)=>mod(v-y[k],p));
    add(B,key(...z),mul(wi,bar(wj)));
  }
  const hats=new Map();
  for(let g=0;g<p;g++)for(let r=1;r<p;r++)for(let s=1;s<p;s++) {
    let a=0,b=0;
    for(const [k,v] of F){const [x,y,z]=unpack(k); const [c,d]=mul(v,cis(-g*x-r*y-s*z)); a+=c;b+=d;}
    hats.set(key(g,r,s),a*a+b*b);
  }
  let physical=0, spectral=0, output=0;
  const KK=new Map();
  for(let c=1;c<p;c++)for(let r=1;r<p;r++)for(let s=1;s<p;s++){
    let a=0,b=0;for(let u=1;u<p;u++){const [x,y]=cis(r*u+s*c*pow(u,p-2,p));a+=x;b+=y;}
    KK.set(key(c,r,s),[a,b]);
  }
  for(let g=0;g<p;g++){
    const mass=new Map();
    for(let r=1;r<p;r++)for(let s=1;s<p;s++){
      const k=(r*s)%p;mass.set(k,(mass.get(k)||0)+hats.get(key(g,r,s)));
    }
    spectral+=[...mass.values()].reduce((a,b)=>a+b*b,0)/p**3-(p+1)*[...mass.values()].reduce((a,b)=>a+b,0)**2/p**5;
  }
  for(let t=0;t<p;t++)for(let c=1;c<p;c++){
    const v=[0,0];
    for(let u=0;u<p;u++)for(let w=0;w<p;w++){
      const f=(((u*w)%p===c)?1:0)-((u!==0?1:0)+(w!==0?1:0))/p+(p-1)/(p*p);
      const [a,b]=B.get(key(t,u,w))||[0,0];v[0]+=a*f;v[1]+=b*f;
    }
    const w=[0,0];
    for(let g=0;g<p;g++)for(let r=1;r<p;r++)for(let s=1;s<p;s++){
      const [a,b]=mul(cis(g*t),KK.get(key(c,r,s))), d=hats.get(key(g,r,s))/p**3;w[0]+=a*d;w[1]+=b*d;
    }
    ok(Math.abs(v[0]-w[0])+Math.abs(v[1]-w[1])<1e-10,'signed four-state projector');
    physical+=v[0]**2+v[1]**2;
    output++;
  }
  ok(Math.abs(physical-spectral)<1e-10,'signed physical norm equals eq.18');
  return output;
}
result.signedOutputs=signedProjector(11);
console.log(JSON.stringify(result));
