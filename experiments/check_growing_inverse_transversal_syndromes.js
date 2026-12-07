'use strict';
// No packages. Arithmetic only; a finite record test is not an asymptotic assertion.
const assert=require('node:assert/strict');
const bank=[11,31,41,61,71], directions=[0,1,0,1,0], ell=5;
const product=bank.reduce((x,p)=>x*BigInt(p),1n);
const keep=bank.map((_,i)=>i).filter(i=>directions[i]===0);
const primes=keep.map(i=>bank[i]),Q=primes.reduce((x,p)=>x*BigInt(p),1n);
const mod=(a,p)=>((a%p)+p)%p;
const modb=(a,p)=>Number((a%BigInt(p)+BigInt(p))%BigInt(p));
const inv=(a,p)=>{
  for(let z=1;z<p;z++)if(mod(a*z,p)===1)return z;
  assert.fail("nonunit");
};
function proj(row,recut){
  const [x,y,u,v]=row.a,b=recut===0?[x,y,u,v]:[x,u,y,v];
  const [a,c,d,e]=b,G=a**3n-c**3n,g=d**3n-e**3n;
  return {G,g,j:a-c,r:d-e,b,C:G-g};
}
function cell(row,p,dir){
 const E=proj(row,dir);
 if([E.j,E.r,E.j-E.r,E.G,E.g,E.C].some(x=>modb(x,p)===0))return null;
 const R=mod(modb(E.r,p)*inv(modb(E.j,p),p),p);
 if(R===1||R===p-1)return null;
 return [modb(E.G,p),R];
}
const rows=[];
for(let u=21;u<=350;u++){
 for(const m of [BigInt(u),BigInt(u)+product]){
   const a=[m+9n,2n*m+11n,m+1n,2n*m+9n],w=BigInt(1+u%7);
   assert.equal(proj({a},0).C,126n);
   assert.equal(proj({a},1).C,126n);
   rows.push({a,w});
 }
}
const mass=rs=>rs.reduce((s,x)=>s+x.w,0n);
// Different mothers really can force opposite local choices even in actual data.
const p0=bank[0], cert=new Map();
for(const row of rows){const a=cell(row,p0,0);if(a)cert.set(a[1],row);}
const pair=Array.from(cert.keys()).find(a=>cert.has(inv(a,p0)));
assert(pair&&pair!==inv(pair,p0));
assert.equal(mod(cell(cert.get(pair),p0,0)[1]*cell(cert.get(inv(pair,p0)),p0,0)[1],p0),1);
let nodes=[{hist:[],rs:rows}], maxcaps=[], transversalChecks=0;
for(let i=0;i<bank.length;i++){
 const p=bank[i],tot=new Map(),next=[];
 for(const node of nodes)for(const row of node.rs){
   const a=cell(row,p,directions[i]);if(!a)continue;
   tot.set(a[1],(tot.get(a[1])??0n)+row.w);
 }
 const select=new Set();
 for(const a of tot.keys()){
   const b=inv(a,p),wa=tot.get(a),wb=tot.get(b)??0n;
   if(wa>wb||(wa===wb&&a<b))select.add(a);
 }
 for(const a of select)for(const b of select){assert.notEqual(mod(a*b,p),1);transversalChecks++;}
 let capnum=0n,capden=1n;
 for(const node of nodes){
   const cells=new Map();
   for(const row of node.rs){
    const a=cell(row,p,directions[i]);if(!a||!select.has(a[1]))continue;
    const key=a.join(',');
    if(!cells.has(key))cells.set(key,[]);
    cells.get(key).push(row);
   }
   for(const [key,rs] of cells){
    const x=mass(rs),y=mass(node.rs);
    if(x*capden>y*capnum){capnum=x;capden=y;}
    next.push({hist:[...node.hist,key],rs});
   }
 }
 nodes=next;maxcaps.push([capnum,capden]);assert(nodes.length);
}
const folded=new Map();
for(const node of nodes){
 const key=keep.map(i=>node.hist[i]).join('|');
 folded.set(key,(folded.get(key)??0n)+mass(node.rs));
}
const cn=keep.reduce((z,i)=>z*maxcaps[i][0],1n),cd=keep.reduce((z,i)=>z*maxcaps[i][1],1n);
for(const w of folded.values())assert.ok(w*cd<=mass(rows)*cn);
const pop=nodes.flatMap(x=>x.rs).map(row=>proj(row,0));
const logs=new Map(),rawlogs=new Map();
for(const p of primes){
 let chosen;
 for(let g=2;g<p&&!chosen;g++){
   let z=1;const a=new Map();
   for(let s=0;s<p-1;s++){a.set(z,s);z=mod(z*g,p);}
   if(a.size===p-1){assert.equal(z,1);chosen=a;}
 }
 assert(chosen);rawlogs.set(p,chosen);logs.set(p,new Map([...chosen].map(([z,h])=>[z,h%ell])));
}
const d=2,msgs=[];
for(let a=0;a<ell;a++)for(let b=0;b<ell;b++){
 const msg=[a,b], coeff=primes.map((_,i)=>mod(a+i*b,ell));
 const active=coeff.filter(Boolean).length;
 let cond=1n;for(let i=0;i<primes.length;i++)if(coeff[i])cond*=BigInt(primes[i]);
 if(a||b)assert.ok(active>=primes.length-d+1);
 msgs.push({msg,coeff,cond});
}
const dot=(a,b)=>mod(a.reduce((r,x,i)=>r+x*b[i],0),ell);
let native=0,wordChecks=0,fourierChecks=0;
const binJ=4,gfTr=x=>x>>1; // Tr on F_4 = F_2[w]/(w²+w+1)
function gfMul(a,b){
 let c=0;if(b&1)c^=a;if(b&2)c^=a<<1;
 if(c&4)c^=7;return c;
}
const bin=(h,p)=>Math.floor(binJ*h/(p-1));
const binF=new Map();
let binFourierChecks=0,binSyndromeChecks=0;
for(const p of primes)for(let c=1;c<binJ;c++){
 const N=p-1,f=Array.from({length:N},(_,h)=>1-2*gfTr(gfMul(c,bin(h,p))));
 const Ft=[];
 const e=h=>[Math.cos(2*Math.PI*h/N),Math.sin(2*Math.PI*h/N)];
 for(let a=0;a<N;a++){
   const z=[0,0];
   f.forEach((u,h)=>e(-a*h).forEach((v,i)=>z[i]+=u*v/N));
   Ft.push(z);
 }
 assert.ok(Math.abs(Ft[0][0])<=binJ/N+1e-9);
 const norm=Ft.reduce((acc,[x,y])=>acc+x*x+y*y,0);
 assert.ok(Math.abs(norm-1)<1e-9);
 assert.ok(Ft.reduce((acc,[x,y])=>acc+Math.hypot(x,y),0)<=Math.sqrt(binJ)*Math.log(2*p)**2);
 const der=f.map((a,i)=>a-f[(i-1+N)%N]);
 assert.ok(der.filter(Boolean).length<=binJ);
 for(let a=0;a<N;a++){
    const z=[0,0];
    der.forEach((u,h)=>e(-a*h).forEach((v,i)=>z[i]+=u*v/N));
    const [X,Y]=Ft[a],[U,V]=e(-a);
    assert.ok(Math.hypot(X*(1-U)+Y*V-z[0],Y*(1-U)-X*V-z[1])<1e-9);
 }
 for(let h=0;h<N;h++){
   const z=Ft.reduce((acc,[X,Y],a)=>{const [U,V]=e(a*h);return acc+X*U-Y*V},0);
   assert.ok(Math.abs(z-f[h])<1e-9);binFourierChecks++;
 }
 binF.set(p+','+c,f);
}
const hist=new Map(),histF=msgs.map(()=>Array(ell).fill(0));
for(const top of pop)for(const bot of pop){
 const {j,r,G,C,b:a}=top,{j:k,r:s,G:h,b:b}=bot,t=G-h;
 if(top.C!==bot.C||!t||t%Q||new Set(a.concat(b)).size!==8)continue;
 const N=j*k-r*s,D=(j-r)*(k-s),can=C*k*s*D*N;
 const vals=[], bvals=[];
 for(const p of primes){
    const root=logs.get(p);
    for(const x of [N,D,C,j,r,k,s,can])assert.ok(modb(x,p));
    const A=mod(modb(r,p)*inv(modb(j,p),p),p), B=mod(modb(s,p)*inv(modb(k,p),p),p);
    assert.notEqual(mod(A*B,p),1);
    const H=mod(modb(C*N,p)*inv(modb(D,p),p),p);
    assert.equal(H,mod(modb(C,p)*(inv(1-A,p)+inv(1-B,p)-1),p));
    const gauge=modb(C*k*s*D,p);
    assert.equal(root.get(modb(can,p)),mod(root.get(modb(N,p))+root.get(gauge),ell));
    vals.push(root.get(modb(N,p)));bvals.push(bin(rawlogs.get(p).get(modb(N,p)),p));wordChecks++;
 }
 native++;
 const BS=[bvals.reduce((a,b)=>a^b,0),bvals.reduce((a,b,i)=>a^gfMul(i,b),0)];
 for(let u=0;u<binJ;u++)for(let v=0;v<binJ;v++){
   const c=primes.map((p,i)=>u^gfMul(v,i));
   if(u||v)assert.ok(c.filter(Boolean).length>=primes.length-1);
   const target=1-2*gfTr(gfMul(u,BS[0])^gfMul(v,BS[1]));
   let here=1;
   for(let i=0;i<primes.length;i++)if(c[i])here*=binF.get(primes[i]+','+c[i])[rawlogs.get(primes[i]).get(modb(N,primes[i]))];
   assert.equal(here,target);binSyndromeChecks++;
 }
 const S=[mod(vals.reduce((z,a)=>z+a,0),ell),mod(vals.reduce((z,a,i)=>z+i*a,0),ell)];
 const key=S.join(',');hist.set(key,(hist.get(key)??0)+1);
 for(let u=0;u<msgs.length;u++){
   const m=msgs[u];
   assert.equal(dot(m.coeff,vals),dot(m.msg,S));
   histF[u][dot(m.msg,S)]++;
   fourierChecks++;
 }
}
assert(native>0);
for(const {msg:w} of msgs){
 // Exact in the cyclotomic coefficient model: zeta^0+...+zeta^(ell-1)=0.
 const hs=Array(ell).fill(0);
 for(let u=0;u<msgs.length;u++)for(let e=0;e<ell;e++)hs[mod(e-dot(msgs[u].msg,w),ell)]+=histF[u][e];
 assert.ok(hs.slice(1).every(x=>x===hs[1]));
 assert.equal(hs[0]-hs[1],ell**d*(hist.get(w.join(','))??0));
}
console.log(JSON.stringify({rows:rows.length,finalRows:pop.length,foldedCells:folded.size,native,wordChecks,fourierChecks,transversalChecks,binFourierChecks,binSyndromeChecks}));
