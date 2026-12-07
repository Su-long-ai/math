#!/usr/bin/env node
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p, rr=p=>Array.from({length:p},(_,i)=>i);
let gates=0, project=0, spectra=0, aliasHits=0, global=0;
for(const p of [5,7,11,13]){
 const R=rr(p),iv=Array(p); for(let x=1;x<p;x++)iv[x]=R.find(j=>mod(x*j,p)===1);
 for(const kappa of [0,3]){
  const f=x=>mod(x**3+kappa*x,p);
  const a=2,b=mod(2-3,p);
  const chord=c=>R.flatMap(x=>R.flatMap(y=>mod(f(x)-f(y),p)===c?[[x,y]]:[]));
  const rows=chord(a).flatMap(([x,y])=>chord(b).map(([X,Y])=>[
    mod(f(x)-f(X),p),mod(x+X,p),mod(y+Y,p),mod(x-X,p),mod(y-Y,p),1+mod(7*x+3*y+5*X+Y,5)
  ]));
  const xi=2, c=mod(xi*iv[2],p);
  const direct=Array(p).fill(0), psd=Array(p).fill(0);
  let diag=0,aliases=0;
  for(let i=0;i<rows.length;i++){
   const E=rows[i];diag+=E[5]**2;
   for(let j=0;j<rows.length;j++){
    const F=rows[j], [s,m,n,d,e]=E.slice(0,5).map((z,k)=>mod(z-F[k],p));
    const W=E[5]*F[5];
    if(d&&e){ const upper=mod(c*s*(m*iv[d]+n*iv[e]),p); direct[upper]+=W;gates++; }
    else if((!d&&!m&&e)||(!e&&!n&&d)){
      assert.equal(s,0); aliases+=W;aliasHits++;
    }
   }
  }
  for(const u of R)for(const v of R){
   const pair=[];
   const exceptional=(u===v&&(u===1||u===p-1)) ||
      (![1,p-1].includes(u)&&![1,p-1].includes(v)&&
       mod(a*((u-1)*iv[(u+1)%p])**3,p)===b&&
       mod(a*((v-1)*iv[(v+1)%p])**3,p)===b&&
       (kappa%p===0||
         (mod(a*(u-1)*iv[(u+1)%p],p)===b&&mod(a*(v-1)*iv[(v+1)%p],p)===b)));
   for(const [L,M,N,d,e,w] of rows){
    const j=p*mod(M-u*d,p)+mod(N-v*e,p);
    if(!pair[j])pair[j]=[];
    pair[j].push([L,w]);
   }
   for(let i=0;i<pair.length;i++)if(pair[i]){
    const P=pair[i];
    if(!exceptional|| (i!==0 && ![1,p-1].includes(u)&& ![1,p-1].includes(v)))assert.ok(P.length<=9);
    else assert.ok(P.length<=3*p);
    for(const [l,w] of P)for(const [m,z] of P)psd[mod(c*(u+v)*(l-m),p)]+=w*z;
   }
   project++;
  }
  psd[0]-=p*p*diag+p*aliases;
  assert.ok(psd.every((t,i)=>t===direct[i])); global++;
  if(kappa===0&&p%3===2)assert.equal(aliases,0);
  if(p<=7){
   const fixes=R.flatMap(s=>R.flatMap(a=>R.map(b=>[s,a,b])));
   for(const [nu,l1,l2] of fixes)for(let r=0;r<Math.min(p*p,25);r++){
    const e1=Math.floor(r/p),e2=r%p, sum=Array(p).fill(0);
    // Integrate m,n exactly: each pair contributes p² iff both linear coefficients vanish.
    sum.fill(0);
    for(const [s,a,b] of fixes)if(a&&b && mod(c*s*iv[a]-l1,p)===0 && mod(c*s*iv[b]-l2,p)===0)
       sum[mod(-nu*s-e1*a-e2*b,p)]+=p*p;
    assert.ok(sum.slice(1).every(v=>v===sum[1]));
    const want=l1&&l2?p*p*(mod(nu+c*(e1*iv[l1]+e2*iv[l2]),p)===0?p-1:-1):
       (!l1&&!l2?p*p*(e1===0?p-1:-1)*(e2===0?p-1:-1):0);
    assert.equal(sum[0]-sum[1],want); spectra++;
   }
  }
 }
}
console.log(JSON.stringify({gates,project,spectra,aliasHits,global}));
