{

const M=(x,p)=>((x%p)+p)%p,I=(x,p)=>{for(let y=1;y<p;y++)if(M(x*y,p)===1)return y;throw Error("unit");};
const clean=a=>{a=a.slice();while(a.length&&a.at(-1)===0)a.pop();return a;};
const add=(a,b,p)=>clean(Array.from({length:Math.max(a.length,b.length)},(_,i)=>M((a[i]||0)+(b[i]||0),p)));
const sc=(a,x,p)=>clean(a.map(c=>M(c*x,p)));
const mul=(a,b,p)=>{const o=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)o[i+j]=M(o[i+j]+a[i]*b[j],p);return clean(o);};
const cb=(a,p)=>mul(mul(a,a,p),a,p);
function gcd(a,b,p){a=clean(a);b=clean(b);while(b.length){let z=a;while(z.length>=b.length)z=add(z,Array(z.length-b.length).fill(0).concat(sc(b,-z.at(-1)*I(b.at(-1),p),p)),p);a=b;b=z;}return a.length?sc(a,I(a.at(-1),p),p):a;}

function normC(K,F,p){
 const K3=M(K*K*K,p),K6=M(K3*K3,p),E=M(F-K3,p);
 return [M(-216*K3*E*E,p),0,0,M(108*K6+216*K3*F,p),0,0,M(-18*K3,p),0,0,1];
}
const seed=[];
for(const p of [101,107,113,131,137,149,173,179,191,197,227,233,239,251,263,269]){
 const r=I(4,p),r3=M(r*r*r,p),den=M(2-r3,p);
 if(!den)continue;
 const k1=M(2*(r3+1)*I(den,p),p),a1=M(-r*(r3+4)*I(den,p),p);
 const a13=M(a1*a1*a1,p),k13=M(k1*k1*k1,p),d1=M(2*k13-a13,p);
 if(!d1)continue;
 const k2=M(2*k1*(a13+k13)*I(d1,p),p),a2=M(-a1*(a13+4*k13)*I(d1,p),p);
 const F=[M(7*k1*I(4,p),p),M(k1*I(4,p),p),M(3*k1*I(2,p),p),M(-a1,p),r,a2];
 const top=M(F[0]**3+F[1]**3,p);
 const G=[];
 for(const [K,A] of [[1,r],[k2,a2]]){
  const R=M(top-A**3,p);
  G.push([M(-R,p),0,0,1]);
  G.push([M((2*K)**3-R,p),M(12*K*K,p),M(6*K,p),1]);
  G.push(normC(K,R,p));
 }
 const bad=[];
 for(let i=0;i<2;i++){const aa=F[4+i],x=F[0],y=F[2+i];
  const R=(a,b)=>M(a*a+a*b+b*b,p),ee=M(x-y,p),c=M((x**3-y**3)*I(M(ee*ee,p),p),p),G0=M(x**3-y**3,p);
  const pol=[[M(aa*aa-c*aa,p),M(aa+c,p),1], [M((aa-x)*y*y+y*R(aa,x),p),M((aa-x)*y-R(aa,x),p),M(aa-x,p)], [M(aa-ee,p),p-1], [M(aa**3-G0,p),0,0,p-1]];
  for(let k=0;k<pol.length;k++)if(gcd(G[3*i+1],pol[k],p).length!==1)bad.push(['port',i,k]);
 }

 for(let i=0;i<G.length;i++){
  if(!G[i][0])bad.push(["zero",i]);
  for(const a of F)for(const b of [-1,1]){
   let val=0;for(let k=G[i].length-1;k>=0;k--)val=M(val*b*a+G[i][k],p);
   if(!val)bad.push(["fixed",i,a,b]);
  }
  for(let j=i+1;j<G.length;j++)for(const b of [-1,1]){
   const H=G[j].map((v,k)=>M(v*(k%2?b:1),p));
   if(gcd(G[i],H,p).length!==1)bad.push(["move",i,j,b]);
  }
 }
 const sg=x=>Math.min(x,p-x);if(new Set(F.map(sg)).size!==F.length||F.includes(0))bad.push(["fixedconst"]);
 seed.push([p,bad]);
}
if(seed[0][0]!==101||seed[0][1].length)throw Error('nonvanishing specialization');
console.log(JSON.stringify({auxiliaryPrime:101,collisionAndPortGCDs: 'all coprime'}));

}
"use strict";
const ck=(x,s)=>{if(!x)throw Error(s);}, cb=x=>x*x*x;
const mod=(a,p)=>((a%p)+p)%p, sg=(a,p)=>{const b=mod(a,p);return b>p-b?p-b:b;};
const pw=(a,e,p)=>{let y=1n;a=mod(a,p);while(e){if(e&1n)y=mod(y*a,p);a=mod(a*a,p);e>>=1n;}return y;};
const iv=(a,p)=>pw(a,p-2n,p),crt=(r,q,s,p)=>r+q*mod((s-r)*iv(q,p),p);
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const tup=(K,T)=>[K*(1n+6n*cb(T)),K*(6n*cb(T)-1n),6n*K*T*T];
const sq=x=>x*x, R=(X,Y)=>X*X+X*Y+Y*Y;
const phase=(x,y,a,b,p)=>{
 const j=x-y,r=a-b,G=cb(x)-cb(y),D=cb(a)-cb(b);
 const C=(a-x)*R(b,y)-(b-y)*R(a,x);
 const N=j*j*R(a,b)-G*r;
 return [j,r,G,D,j-r,C,N,G-D,cb(a)-cb(x)].every(v=>mod(v,p)!==0n);
};
const clean=(R,p)=>{const V=R.map(x=>sg(x,p));return !V.includes(0n)&&new Set(V).size===V.length;};
const out=[];
for(const q0 of [401,1019,2003]){
 const q=BigInt(q0);ck(prime(q0)&&q%3n===2n,"inert q");
 const eta=pw(-2n,(2n*q-1n)/3n,q),K=5n*q+1n,A=q+eta;
 const P=2n*cb(K)-cb(A),a1=-A*(cb(A)+4n*cb(K)),k1=2n*K*(cb(A)+cb(K));
 const P1=2n*cb(k1)-cb(a1),a2=-a1*(cb(a1)+4n*cb(k1)),k2=2n*k1*(cb(a1)+cb(k1));
 const L=4n*P*P1,t=cb(L)*(cb(A)+2n*cb(K));
 const top=[7n*k1*P1,k1*P1],neg=[6n*k1*P1,-4n*a1*P1],base=top.concat(neg);
 const As=[L*A,4n*a2],Ks=[L*K,4n*k2],F=base.concat(As);
 ck(As.every(a=>a>0n)&&Ks.every(k=>k>0n)&&base.every(v=>v>0n),"positive towers");
 ck(clean(F,q)&&mod(L,q)!==0n&&mod(t,q)===0n,"native fixed six signs");
 ck(cb(top[0])+cb(top[1])-cb(neg[0])-cb(neg[1])===t&&As.every((a,i)=>cb(a)+2n*cb(Ks[i])===t),"shared exact t");
 const N=Math.floor(q0/55), usedQ=new Set(F.map(x=>sg(x,q))),want=[[],[]],usedCols=new Set([mod(cb(top[0])+cb(top[1]),q)]);
 for(let j=0;j<2;j++)for(let T=1n;T<q&&want[j].length<N;T++){
   const zz=tup(Ks[j],T),signs=zz.map(x=>sg(x,q)),column=mod(cb(As[j])+cb(zz[0]),q);
   if(usedCols.has(column)||!clean(zz,q)||signs.some(v=>usedQ.has(v))||!phase(top[0],neg[j],As[j],zz[1],q))continue;
   signs.forEach(v=>usedQ.add(v));usedCols.add(column);want[j].push(T);
 }
 ck(want.every(W=>W.length===N),"q signed choices and live port");
 const data=[];
 for(let P0=q0*q0+1;P0<2*q0*q0&&data.length<N;P0++)if(P0%3===2&&prime(P0)){
  const p=BigInt(P0),r3=(2n*p-1n)/3n;
  if(mod(L*Ks[0]*Ks[1]*t,p)===0n)continue;
  const ups=cb(top[0])+cb(top[1]);
  const res=As.map((a,j)=>pw((pw((ups-cb(a))*iv(cb(Ks[j]),p),r3,p)-1n)*iv(6n,p),r3,p));
  const triples=res.map((v,j)=>tup(Ks[j],v)),raw=triples.flat();
  if(!clean(F.concat(raw),p)||triples.some((a,j)=>!phase(top[0],neg[j],As[j],a[1],p)))continue;
  ck(triples.every((z,j)=>mod(cb(As[j])+cb(z[0])-ups,p)===0n),"literal p attached marks");
  data.push({p,res,reserved:triples.map(t=>t.map(x=>sg(x,p))),seen:new Set(F.map(x=>sg(x,p)))});
 }
 ck(data.length===N,"find enough independent p signatures");
 let max=0n,triesMax=0,atoms=0;
 for(let i=0;i<N;i++){
   const rows=[];
   for(let j=0;j<2;j++){
    const {p,res}=data[i],baseT=crt(want[j][i],q,res[j],p);
    const start=BigInt(j===0?2:400)*q*q,span=2n*q*q;
    let ok=null,tries=0;
    for(let K=start;K<start+span;K++){
     const T=baseT+q*p*K,Z=tup(Ks[j],T);
     tries++;
     let cleanAll=true;
     for(let k=0;k<N;k++){
      const cur=data[k],s=Z.map(x=>sg(x,cur.p));
      if(!clean(Z,cur.p)||s.some(x=>cur.seen.has(x))||s.some(x=>cur.reserved.flatMap((v,l)=>i===k&&l===j?[]:v).includes(x))){cleanAll=false;break;}
     }
     if(cleanAll){ok=Z;break;}
    }
    ck(ok&&ok.every(x=>x>0n),"low-height simultaneous clean choices");
    triesMax=Math.max(tries,triesMax);for(const x of ok)if(x>max)max=x;
    for(const cur of data)ok.forEach(x=>cur.seen.add(sg(x,cur.p)));
    const [d,b,c]=ok,a=As[j],up=cb(a)+cb(d),delta=up-cb(top[0])-cb(top[1]);
    ck(up-cb(b)-cb(c)===t&&delta!==0n&&mod(delta,p)===0n&&phase(top[0],neg[j],a,b,p)&&phase(top[0],neg[j],a,b,q),"actual two signatures and live oriented port");
    rows.push([a,d,b,c]);atoms++;
   }
   const sigma=R=>R.reduce((z,x)=>z+x,0n);
   const Kcode=R=>{const h=R[0]+R[1]-R[2]-R[3];return h**4n-4n*t*h;};
   ck(sigma(rows[0])<sigma(rows[1])&&Kcode(rows[0])!==Kcode(base)&&Kcode(rows[1])!==Kcode(base),"actual difference crossing codes");
 }
 ck(data.every(d=>d.seen.size===6+6*N),"whole dictionary signed-injective all p");
 out.push({q:q0,pairedLeaves:N,atoms,n:6+6*N,pFirst:String(data[0].p),pLast:String(data.at(-1).p),triesMax,height:String(max),signedEveryPrime:true,distinctQColumns:usedCols.size});
}
console.log(JSON.stringify(out));
