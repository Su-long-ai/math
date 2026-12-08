// Exact finite thick crossed-chart regression; all arithmetic on physical roots is BigInt.
'use strict';
const fixed=[[178,20,235,265],[178,75,85,180],[13,75,78,38],[13,20,18,3],[178,257,235,118],[59,257,256,20],[59,20,256,257]], cert=[{"p":101,"a":1,"b":3,"E":[17,46,37,15],"lab":[10,32]},{"p":101,"a":1,"b":59,"E":[31,33,28,29],"lab":[64,27]},{"p":101,"a":1,"b":55,"E":[32,40,79,30],"lab":[43,5]},{"p":101,"a":1,"b":80,"E":[48,22,43,46],"lab":[50,29]},{"p":101,"a":2,"b":52,"E":[82,5,29,80],"lab":[68,80]},{"p":101,"a":1,"b":29,"E":[24,21,3,22],"lab":[78,18]},{"p":101,"a":2,"b":27,"E":[78,38,8,76],"lab":[74,99]}];

const cert2=[[1,5,8,87],[2,25,42,66],[1,69,9,5],[6,33,14,32],[2,75,69,31],[3,13,66,88],[3,56,58,41]];
const mod=(a,p)=>(a%p+p)%p, inv=(a,p)=>{let x=mod(a,p),y=p,t=1,u=0;while(y){let q=Math.floor(x/y);[x,y]=[y,x-q*y];[t,u]=[u,t-q*u];}return x===1?mod(t,p):undefined;};
const f=(a,p)=>mod(mod(a*a,p)*a,p);
const G=(R,p)=>mod(f(R[0],p)-f(R[1],p),p);
const chart=(a,b,p)=>{const L=mod(f(a,p)-f(b,p),p),w=mod(6*L*L,p);return [w+1,mod(6*a*L,p),mod(6*b*L,p),w-1].map(x=>mod(x,p));};
const lab=(E,F,p)=>{
  const [x,y,X,Y]=[-E[1],-E[0],E[3],E[2]],[u,v,U,V]=[-F[1],-F[0],F[3],F[2]],
  d=[x-u,y-v,X-U,Y-V],j=x-y,k=X-Y,r=u-v,s=U-V,
  D1=mod(d[0]-d[2],p),D2=mod(d[1]-d[3],p);
  if(!D1||!D2)return;
  const h=mod(mod((f(x,p)-f(u,p)-f(X,p)+f(U,p))*inv(2,p),p)*mod(mod(d[0]+d[2],p)*inv(D1,p)+mod(d[1]+d[3],p)*inv(D2,p),p),p);
  const I=mod(mod(2*(j-r)*(k-s),p)*mod(mod(k*s,p)*mod(j*k-r*s,p),p),p);
  if(h&&I)return [h,I];
};
const good=(E,F,p)=>{
 let raw=[...E,...F].map(x=>Math.min(mod(x,p),mod(-x,p))), sc=[...E,...F].map(x=>Math.min(f(mod(x,p),p),mod(-f(mod(x,p),p),p)));
 return new Set(raw).size===8&&!raw.includes(0)&&new Set(sc).size===8&&!sc.includes(0)&&G(E,p)===G(F,p)&&lab(E,F,p);
};
for(let j=0;j<7;j++){
 const A=chart(cert[j].a,cert[j].b,cert[j].p);
 const [x,y,h,i]=cert2[j];if(JSON.stringify(good(chart(x,y,101),fixed[j],101))!==JSON.stringify([h,i])||h===cert[j].lab[0])throw Error('absolute port nonconstant certificate');
 if(JSON.stringify(good(A,fixed[j],cert[j].p))!==JSON.stringify(cert[j].lab))throw Error('literal gate certificate');
}
const PP=1000003,GROUPS=2,R=5, ps=[], isPrime=p=>{for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;};
const keep=[];let next=PP;
const noSigned=(L,p)=>{const d=L.map(x=>Math.min(mod(x,p),mod(-x,p))),s=L.map(x=>Math.min(f(mod(x,p),p),mod(-f(mod(x,p),p),p)));return !d.includes(0)&&!s.includes(0)&&new Set(d).size===L.length&&new Set(s).size===L.length;};
for(let g=0;g<GROUPS;g++){
 const Gp=[];
 for(let j=0;j<7;j++){
   const F=fixed[j];
   let found;
   for(let p=next;p<2*PP&&!found;p++){
     if(p%3!==2||!isPrime(p)||!noSigned(F,p))continue;
     const D=G(F,p), cbr=Array(p);
     for(let u=0;u<p;u++)cbr[f(u,p)]=u;
     if([0,1,2].includes(D)||new Set(fixed.map(x=>G(x,p))).size!==7)continue;
     let all=F.slice(), left=[], right=[], la=new Set();
     for(let L=1;L<p&&left.length+right.length<2*R;L++){
       const w=mod(6*L*L,p), x=cbr[mod(f(w+1,p)-D,p)],y=cbr[mod(f(w-1,p)+2-D,p)], labd=mod(x+w,p);
       const a=mod(x*inv(mod(6*L,p),p),p),b=mod(y*inv(mod(6*L,p),p),p),E=chart(a,b,p);
       if(!noSigned([...all,...E],p)||labd===1)continue;
       if(left.length<R){if(la.has(labd)||!lab(E,F,p))continue;left.push({p,a,b,E,L,w,x,y});la.add(labd);}
       else{if(!left.every(K=>lab(K.E,E,p)))continue;right.push({p,a,b,E,L,w,x,y});}
       all=[...all,...E];
     }
     if(left.length===R&&right.length===R){found={p,left,right};next=p+1;}
   }
   if(!found)throw Error('right/left chart sample');
   Gp.push(found);
 }
 keep.push(Gp);
}
const q=x=>BigInt(x), mods=(a,p)=>(a%p+p)%p, B=100003n;
const crt=(list,k)=>{let a=0n,M=1n;for(const st of list){
 const p=st.p,v=st[k],u=mod((v-Number(a%q(p)))*inv(Number(M%q(p)),p),p);
 a+=M*q(u);M*=q(p);}
 return [a,M];};
function lift(list,n,tries){
 const [x,M]=crt(list,'a'),[y,N]=crt(list,'b'),t=q(n+2),r=q(tries);
 const a=x+M*(4n*B+mods((17n*t+23n)*r*r+31n*t*t,B)),b=y+N*(B+mods((97n*t+7n)*r+19n*t*t,B)),
  L=a**3n-b**3n,w=6n*L*L;
 if(L<=0n)throw Error('negative chart');
 return [w+1n,6n*a*L,6n*b*L,w-1n].map(u=>2n*u);
}
const ff=fixed.map(F=>F.map(x=>2n*q(x)));
const gB=R=>R[0]**3n-R[1]**3n,C=R=>gB(R)+R[2]**3n-R[3]**3n;
let blocks,rows;
for(let t=1;t<100;t++){
 let z=0; rows=[]; blocks=[];
 for(const k of keep){
  const E=Array.from({length:R},(_,i)=>lift(k.map(X=>X.left[i]),z++,t));rows.push(...E);
  for(let j=0;j<7;j++){
   const ord=k[j],F=ord.right.map(U=>lift([U],z++,t));
   blocks.push({p:ord.p,j,E,F,F0:ff[j]});rows.push(...F);
  }
 }
 if(new Set(rows.map(E=>E[0])).size!==rows.length)continue;
 if(rows.some(E=>C(E)!==16n))throw Error('exact source/satellite C');
 let clean=true;for(const block of blocks){const p=q(block.p), all=[...block.E,...block.F,block.F0], known=new Set(all);
  const cells=rows.filter(E=>mods(gB(E)-gB(block.F0),p)===0n);
  if(cells.length!==2*R||!cells.every(E=>known.has(E))){clean=false;break;}
  const raw=new Set(),sc=new Set();
  for(const x of all.flat()){raw.add(mods(x,p));raw.add(mods(-x,p));sc.add(mods(x**3n,p));sc.add(mods(-(x**3n),p));}
  if(raw.size!==8*(2*R+1)||sc.size!==8*(2*R+1)){clean=false;break;}
  for(const V of rows)if(!known.has(V)&&V.some(x=>raw.has(mods(x,p))||sc.has(mods(x**3n,p)))){clean=false;break;}
 }
 if(clean)break;blocks=null;
}
if(!blocks)throw Error('no simultaneous foreign-safe chart');
let Ecount=0,C4=0,circuits=0,relativeFormula=0,gramChecks=0;
for(const block of blocks){
 const {p,E,F,F0}=block,pB=q(p), S=[F0,...F], hSeen=new Set();
 for(const A of E)for(const V of S){
  if(C(A)!==16n||C(V)!==16n||(gB(A)-gB(V))%(2n*pB)||gB(A)===gB(V))throw Error('exact co-carry');
  const aa=A.map(x=>Number(mods(x/2n,pB))), bb=V.map(x=>Number(mods(x/2n,pB)));
  const k=lab(aa,bb,p);if(!k)throw Error('phase hole');if(hSeen.has(k[0]))throw Error('noninjective actual additive output');hSeen.add(k[0]); Ecount++;
  if(V!==F0){const w=aa[0]-1,W=bb[0]-1,x=bb[1]-aa[1],z=bb[2]-aa[2],v=W-w;
   const N=mod(f(mod(W,p),p)+3*W-f(mod(w,p),p)-3*w,p);
   const hv=mod(N*mod((x-v)*inv(x+v,p)+(v-z)*inv(v+z,p),p),p);
   if(hv!==k[0])throw Error('reflected pole formula');relativeFormula++;
  }
 }
 for(let s=0;s<R;s++)for(let v=0;v<R;v++)if(v!==s)for(let t=0;t<R;t++){
 const words=[...E[s],...E[v],...F[t],...F0];if(new Set(words).size!==16)throw Error('16-root C4');
 C4++;
 }
}
for(let k=0;k<GROUPS;k++)for(const E of blocks[7*k].E){const l=ff.map(F=>gB(F)-gB(E));
 for(const path of [[0,1,2,3],[0,4,5,6]]){const s=path.reduce((t,j,k)=>t+(k%2?-l[j]:l[j]),0n);if(s)throw Error('integer raw-shadow closure');circuits++;
  for(const i of path)for(const j of path)if(i!==j&&l[j]%q(blocks[7*k+i].p)===0n)throw Error('private lag color');
 }
}
const alpha=new Set(rows.concat(ff).flat());
const report={groups:GROUPS,R,rawRoots:alpha.size,maxDigits:Math.max(...[...alpha].map(x=>String(x).length)),dyad:[PP,2*PP],
 literalUnitEdges:Ecount,true16RootC4ThroughSeeds:C4,exactPrivateRainbowCircuits:circuits,literalAlternateIdentityChecks:relativeFormula};
if(typeof console!=='undefined')console.log(JSON.stringify(report));report;
