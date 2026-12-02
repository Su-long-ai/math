(() => {
"use strict";
/* Exact delayed branch transport and pure rational-lift controls. */
const md=(x,p)=>((x%p)+p)%p;
const pow=(a,b,p)=>{let r=1; for(;b;b=Math.floor(b/2),a=md(a*a,p))if(b%2)r=md(r*a,p);return r};
const inv=(a,p)=>pow(md(a,p),p-2,p);
function add(a,b,p){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>md((a[i]||0)+(b[i]||0),p));}
function mul(a,b,p){let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++) for(let j=0;j<b.length;j++) z[i+j]=md(z[i+j]+a[i]*b[j],p); return z;}
const sc=(a,c,p)=>a.map(r=>md(r*c,p));
function tr(a){while(a.length&&a.at(-1)===0)a.pop();return a;}
function rem(a,b,p){a=a.slice();let d=inv(b.at(-1),p);while(a.length>=b.length){let c=md(a.at(-1)*d,p),pos=a.length-b.length; for(let j=0;j<b.length;j++)a[pos+j]=md(a[pos+j]-c*b[j],p);tr(a);}return a;}
function gcd(a,b,p){a=tr(a.slice());b=tr(b.slice());while(b.length){[a,b]=[b,rem(a,b,p)];}return a.length?sc(a,inv(a.at(-1),p),p):[];}
const der=(a,p)=>a.slice(1).map((v,i)=>md(v*(i+1),p));
const ev=(a,x,p)=>a.reduceRight((acc,v)=>md(acc*x+v,p),0);
function curve(e,k,t,q){
  const [W,Y,A,B]=e, s=inv(Y-W,q), a=md((A-B)*s,q),L=md((B-W)*s,q),d=a-1;
  const c=md((2*a*L+a*a-1)*inv(d*d,q),q),D=md((3*a*L*L+3*a*a*L+a*a*a-1)*inv(d*d*d,q),q);
  if(md(a*d*D,q)===0||md(3*c*c-4*D,q)===0||md(D*d*d-3*c*d+3,q)===0) return null;
  const u=[0,md(3*c,q)],v=[md(k,q),0,3],tt=md(t,q), uu=mul(u,u,q),vv=mul(v,v,q);
  let dis=add(mul(uu,vv,q),sc(mul(vv,v,q),-4*D,q),q);
  dis=add(dis,sc(mul(uu,u,q),4*tt,q),q);
  dis=add(dis,[md(-27*D*D*tt*tt,q)],q);
  dis=add(dis,sc(mul(u,v,q),-18*D*tt,q),q);tr(dis);
  if(dis.length!==7||gcd(dis,der(dis,q),q).length!==1||!dis[0])return null;
  if(e.some(x=>ev(dis,x,q)===0))return null;
  const kcrit=[md(k,q),0,3];
  if(gcd(dis,kcrit,q).length!==1)return null;
  return {dis,a,L,c,D};
}
function resultant(a,b,q){
 a=tr(a.slice());b=tr(b.slice());if(!a.length||!b.length)return 0;
 const m=a.length-1,n=b.length-1;
 if(n===0)return pow(b[0],m,q);
 if(m===0)return pow(a[0],n,q);
 if(m<n)return md((m*n%2?-1:1)*resultant(b,a,q),q);
 const r=rem(a,b,q);if(!r.length)return 0;
 return md((m*n%2?-1:1)* pow(b[n],m-r.length+1,q)*resultant(b,r,q),q);
}
function interpolate(values,q){
 let nums=values.slice(),sum=[0],basis=[1];
 for(let i=0;i<values.length;i++){
  sum=add(sum,sc(basis,nums[0],q),q); nums=nums.slice(1).map((v,j)=>md(v-nums[j],q));
  if(i+1<values.length)basis=sc(mul(basis,[md(-i,q),1],q),inv(i+1,q),q);
 }
 return tr(sum);
}
function evaluateEdge(e,k,t,q,r,reverse=false){
 const [U,V,A,B]=e, span=V-U, E=md((A-B)*inv(span,q),q), L=md((B-U)*inv(span,q),q);
 const A1=md(2*E*L+E*E-1,q), A2=md(3*E*L*L+3*E*E*L+E*E*E-1,q);
 const w=reverse?[0,1]:[r],d=reverse?[r,md(-1,q)]:[md(-r,q),1];
 const d2=mul(d,d,q),d3=mul(d2,d,q), ww=mul(w,w,q);
 return tr(add(add(sc(d3,A2,q),sc(mul(w,d2,q),3*A1,q),q),
      add(sc(mul(add(sc(ww,3,q),[md(k,q)],q),d,q),E-1,q),[md(-t,q)],q),q));
}
function leadingRatiosPass(e,pmod){
 const [X,Y,A,B]=e, h=Y-X, H=A-B-h;
 const C=(A-X)**2-(B-X)**2-h*h,D=(A-X)**3-(B-X)**3-h**3;
 const a2=D,a1=3*h*C-2*D,a0=D-3*h*C+3*h*h*H;
 if(!a0||!a2||a1*a1-4*a0*a2===0)return false;
 const pole=[md(a0,pmod),md(a1,pmod),md(a2,pmod)];
 if(!pole[2]||gcd(pole,[-1,...Array(11).fill(0),1].map(x=>md(x,pmod)),pmod).length!==1) return false;
 return ![-2,-1,0,1,2].some(u=>a1*a1-2*a0*a2===u*a0*a2);
}
const rv=e=>[e[1],e[0],e[3],e[2]];
function checkFixture(k,p,q,t,raw,marks){
 const f=x=>x**3+k*x;
 const a=e=>f(e[0])-f(e[1]),lev=e=>a(e)+f(e[2])-f(e[3]);
 const cyc=raw.map(C=>C.map((e,i)=>i%2?rv(e):e));
 const roots=[...new Set(raw.flat(2))];
 
 const qCheckClean=[];
 for(let l of [p,q])qCheckClean.push({l,
   rootUnique:new Set(roots.map(x=>md(x,l))).size===24,
   scoreUnique:new Set(roots.map(f).map(x=>md(x,l))).size===24,
   signedScoreUnique:new Set(roots.flatMap(x=>[md(f(x),l),md(-f(x),l)])).size===48,
   rootAndDerivUnits:roots.every(x=>md(x*(3*x*x+k),l)!==0),
   derivativeUnique:new Set(roots.map(x=>md(3*x*x+k,l))).size===24});
 const E=marks.map(([i,j])=>raw[i][j]), D=E.map(e=>curve(e,k,t,q));
 const all=rootSetCheck();
 const gg=gcd(D[0].dis,D[1].dis,q), named=md(-gg[0],q);
 const use=arr=>arr.map(e=>({e,t:lev(e)}));
 const bdr=obj=>curve(obj.e,k,obj.t,q)?.dis;
 const pull=(obj,B,rev=false)=> {
  const n=3*(B.length-1); if(n>=q)throw Error("interpolation degree");
  return interpolate(Array.from({length:n+1},(_,w)=>resultant(evaluateEdge(obj.e,k,obj.t,q,w,rev),B,q)),q);
 };
 function palette(w){
   if(w.length===1) return bdr(w[0]);
   return tr(mul(bdr(w[0]),pull(w[0],palette(w.slice(1))),q));
 }
 const reversed=w=>[...w].reverse().map(({e,t})=>({e:rv(e),t:-t}));
 const caps=[];
 for(const arr of cyc.map(use)){
  const goodDirs=arr.concat(reversed(arr)).every(x=>bdr(x));
  if(!goodDirs){caps.push({goodDirs});continue;}
  let goodInnov=0,badInnov=0;
  for(const aa of [arr,reversed(arr)])for(let i=0;i<4;i++){
    const rot=aa.slice(i).concat(aa.slice(0,i));
    for(let j of [1,2]) (gcd(palette(reversed(rot.slice(0,j))),bdr(rot[j]),q).length===1)?goodInnov++:badInnov++;
  }
  function terminal(ed,w0){
   let P=[md(-w0,q),1];
   for(const x of ed) P=pull(x,P,true);
   return P;
  }
  const closeW=Array.from({length:8},(_,x)=>x).find(w=>gcd(terminal(arr.slice(0,3),w),terminal(reversed(arr.slice(3)),w),q).length===1);
  caps.push({goodDirs,goodInnov,badInnov,closeW,lead:arr.concat(reversed(arr)).every(x=>leadingRatiosPass(x.e,q))});
 }
 const rg=[101,211,401,503,601,701,1009,1013,1201,1229,1601,2003].find(r=>{
   const cs=E.map(e=>curve(e,k,t,r));return cs.every(Boolean)&&gcd(cs[0].dis,cs[1].dis,r).length===1;
 });
 const ggap=d=>{const zz=[0,1,d.L,md(d.L+d.a,q)],gg=[];for(let i=0;i<4;i++)for(let j=0;j<i;j++)gg.push(md(zz[i]-zz[j],q));return gg};
 const gs=D.map(ggap);
 const gapratios=gs[0].reduce((cnt,u,i)=>cnt+gs[0].filter((v,j)=>j<i&&md(u*gs[1][j]-v*gs[1][i],q)===0).length,0);
 const comp=D.map((d,i)=>E[i].map(x=>ev(d.dis,x,q)));
 const ms=marks.map(([i,j])=>{
   let tcyc=cyc[i]; if(j%2)tcyc=[...tcyc].reverse().map(rv);
   const at=tcyc.findIndex(e=>e.every((w,h)=>w===raw[i][j][h]));
   return use(tcyc.slice(at).concat(tcyc.slice(0,at)));
 });
 const crossSupports=ms.map((w,i)=>Array.from({length:4},(_,j)=>gcd(palette(w.slice(0,j+1)),D[1-i].dis,q)));
 const delayed=ms.map((w,i)=>Array.from({length:3},(_,j)=>{
   return gcd(pull(w[0],palette(w.slice(1,j+2))),palette(ms[1-i].slice(0,j+2)),q);
 }));
 return {all,p,q,t,levels:raw.flat().map(lev),firstScores:raw.flat().map(a),qCheckClean,caps,rg,g:gg,named,gs,gapratios,comp,crossSupports,delayed,
   neitherActual:!roots.includes(named),virtual:md(-4*k**3-27*md(f(named)-t,q)**2,q)};
 function rootSetCheck() {
  return roots.length===24&&raw.every(c=>new Set(c.flat()).size===12)
   &&cyc.every(c=>c.every((e,i)=>e[1]===c[(i+1)%c.length][0]))
   &&raw.flat().every(e=>lev(e)===t)
   &&new Set(raw.flat().map(x=>md(a(x),p))).size===8
   &&raw.every(c=>new Set(c.map(x=>md(a(x),q))).size===4)
   &&(a(E[0])-a(E[1]))!==0&&md(a(E[0])-a(E[1]),q)===0
   &&p!==q&&md(t,p)===0&&md(t,q)!==0;
 }
}

const requireCheck=(b,s)=>{if(!b)throw Error(s);};
const strictControl=checkFixture(3,193,2441,12352,[
 [[54,32,76,82],[19,32,53,48],[19,56,57,16],[54,56,38,29]],
 [[43,1,12,41],[13,1,31,27],[13,6,22,7],[43,6,58,64]]
],[[0,2],[1,2]]);
const cw=[
 [[55,85,93,87],[166,85,53,164],[166,20,209,241],[55,20,32,79]],
 [[72,74,26,66],[37,74,38,13],[37,44,131,136],[72,44,14,84]]
];
const pure=checkFixture(0,599,449,-301896,cw,[[0,0],[1,0]]);
function allGates(f){
 return f.all&&f.qCheckClean.every(r=>Object.values(r).slice(1).every(Boolean))&&
        f.caps.every(r=>r.goodDirs&&r.goodInnov===16&&r.badInnov===0&&r.closeW===0&&r.lead);
}
requireCheck(allGates(pure)&&allGates(strictControl),"same true p/q, whole signed clean, genuine innovations and nonidentity");
requireCheck(strictControl.g.join()==="1120,1"&&strictControl.delayed.flat(1).every(x=>x.join()==="1"),
 "one genuinely first-origin nonpure alias with no delayed root meeting full opposite palette");
requireCheck(pure.g.join()==="193,0,0,1"&&pure.delayed.every(x=>x[0].join()==="34,0,0,1"),
 "pure original pair has exact different first-origin and delayed cube-orbits mod its real q");
requireCheck(pure.firstScores[0]===-447750&&pure.firstScores[4]===-31976&&pure.gapratios===0&&pure.rg===211,
 "pure literal scores and no automatic gap ratio or exact branch coincidence");
const raw=[[cw[0][0],-3n,16n],[cw[1][0],-361n,279n]];
const T=-301896n,Q=449n;
for(const [E,num,den] of raw){
 const [X,Y,A,B]=E.map(BigInt),h=Y-X,H=A-B-h,C=(A-X)**2n-(B-X)**2n-h*h,
       D=(A-X)**3n-(B-X)**3n-h*h*h;
 const N=T*num,B2=81n*H*H*C*C-108n*D*H**3n,
       B1=(108n*C**3n-162n*D*C*H)*T,B0=-27n*D*D*T*T;
 requireCheck(B2*N*N+B1*N*den+B0*den*den===0n&&den%Q!==0n,"exact genuine rational cube branch, good reduction");
 requireCheck((N-256n*den)%Q===0n,"two distinct exact rational cube labels reduce to common original q orbit");
}
requireCheck(raw[0][1]*raw[1][2]!==raw[1][1]*raw[0][2],"exact rational labels differ");
// Exact arithmetic of a representative positive exponent schedule.
const U=20000n,gamma=2000n,eta=20n,chi=500n,k_inv=200n;
requireCheck(8n*k_inv<gamma && 100n*eta===gamma && 4n*chi===gamma,"parameters");
requireCheck(3n*eta+2n*k_inv-2n*gamma < -4n*chi &&
  9n*eta<2n*U+2n*gamma-chi && 2n*eta<chi,"rooted, union, and saturation slack");
const result={
 nonpure_original_branch_1321_no_delayed_match: true,
 pure_original_rational_cube_branch:256,
 pure_original_delayed_cube_branch:415,
 pure_original_primes:[599,449],
 both_examples_all_q_innovations:true, exact_exponent_slack:true};
if(typeof console!=="undefined")console.log(result);
return result;
})()
