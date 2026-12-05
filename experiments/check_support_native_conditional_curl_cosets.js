"use strict";
const FIX=[{"p":17,"k":0,"t":4879,"E":[[1,2,3,17],[4,31,11,33]]},{"p":19,"k":7,"t":152,"E":[[1,2,4,6],[10,23,25,30]]},{"p":29,"k":0,"t":10614,"E":[[1,2,3,22],[9,20,32,37]]},{"p":31,"k":7,"t":29946,"E":[[1,2,3,31],[9,18,25,37]]},{"p":37,"k":0,"t":777,"E":[[1,2,6,10],[9,23,26,31]]},{"p":43,"k":7,"t":15738,"E":[[1,2,3,25],[9,18,31,37]]},{"p":53,"k":0,"t":1378,"E":[[1,2,7,12],[4,14,25,27]]},{"p":61,"k":0,"t":10614,"E":[[1,2,3,22],[9,20,32,37]]},{"p":71,"k":7,"t":4970,"E":[[1,2,3,17],[5,10,24,27]]},{"p":73,"k":0,"t":3577,"E":[[1,2,8,16],[19,26,11,25]]},{"p":97,"k":7,"t":12222,"E":[[1,2,4,23],[10,6,25,30]]},{"p":101,"k":0,"t":15554,"E":[[1,2,4,25],[7,12,14,27]]},{"p":109,"k":7,"t":218,"E":[[1,2,5,7],[4,21,31,34]]}];

const ck=(q,m)=>{if(!q)throw Error(m)};
let pairs=0,indices=0,raw=0,live=0,privateHead=0,privateLabels=0,cosets2=0,cosets3=0,identity0=0,rank8=0,maskedRows=0,maskedSlots=0,numMasks=0,maxQError=0;
let minComplete=1,maxScale=0;
for(const {p,k,t,E} of FIX) {
 const m=z=>((z%p)+p)%p,f=x=>x*x*x+k*x; 
 const pow=(z,e)=>{let u=1;while(e){if(e&1)u=m(u*z);z=m(z*z);e>>=1;}return u;};
 const I=Array.from({length:p},(_,i)=>i?pow(i,p-2):0);
 const inv=z=>{let x=m(z);ck(x!==0,"zero inverse");return I[x];};
 const q=(a,b)=>m(a*a+a*b+b*b+k);
 const port=(a,b,c,d)=>[m(f(c)-f(a)),m((a-b)*q(c,d)-(c-d)*q(a,b)),m((c-a)*q(d,b)-(d-b)*q(c,a))];
 const value=([U,N,D])=>U&&N&&D?m(U*N*inv(D)):0;
 const pair=[...E].map(([x,y,u,v])=>({j:m(x-y),l:m(u-v),g:m(f(x)-f(y)),x:m(x)}));
 const [a0,a1]=pair;
 ck(t&&t%p===0&&E.every(([x,y,u,v])=>f(x)-f(y)-f(u)+f(v)===t),"actual native sources");
 ck(a0.j&&a1.j&&a0.l&&a1.l&&a0.j!==a1.j&&a0.l!==a1.l&&a0.g!==a1.g&&m(a0.j*a0.l-a1.j*a1.l)&&m(f(a0.x)-f(a1.x))&&m(3*a0.x*a0.x+k),"source gates");
 const s1=m(-(a0.j-a1.j)*a0.l*a1.l*inv(a0.l-a1.l));
 ck(s1&&m(a0.j-a1.j+s1*(a0.l-a1.l)*inv(a0.l*a1.l))===0,"simple head boundary coefficient");
 const a=(z,r,s)=>m(1+z.j*inv(r-z.j)+z.l*inv(s-z.l));
 for(let s=1;s<p;s++)if(s!==a0.l&&s!==a1.l)for(let h=0;h<p;h++){
   const g=m((h+a0.g*a(a0,0,s)-a1.g*a(a1,0,s))*inv(a(a0,0,s)-a(a1,0,s)));
   const G=m((h*(s-a0.l)*(s-a1.l)+a0.g*a0.l*(s-a1.l)-a1.g*a1.l*(s-a0.l))*inv((a0.l-a1.l)*s));
   ck(g===G,"axis rational identity");identity0++;
 }
 const Qn=[];for(let b=1;b<p;b++){let o=pow(b,(p-1)/2);Qn[b]=(o===1?0:1);}
 const Tn=[];let rt=1;
 if((p-1)%3===0){for(let v=2;v<p;v++)if(pow(v,(p-1)/3)!==1){rt=pow(v,(p-1)/3);break;}for(let b=1;b<p;b++){let o=pow(b,(p-1)/3);Tn[b]=o===1?0:o===rt?1:2;}}
 const lifts=Array.from({length:p},()=>Array.from({length:p},()=>[]));
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)lifts[m(x-y)][m(f(x)-f(y))].push([x,y]);
 const caches=Array.from({length:4},(_,i)=>Array.from({length:p},(_,x)=>Array.from({length:p},(_,y)=>value(port(E[i>>1][(i&1)*2],E[i>>1][(i&1)*2+1],x,y)))));
 const basis=Array.from({length:p},()=>[]), add=(h,z)=>{
   const B=basis[h]; if(B.length===8)return;
   let v=z.slice();for(const [w,i] of B){let s=v[i];v=v.map((a,j)=>m(a-s*w[j]));}
   let i=v.findIndex(x=>x!==0);if(i<0)return;
   let c=inv(v[i]);B.push([v.map(x=>m(x*c)),i]);
 };
 const Iwidth=Math.max(2,Math.floor(p/3)),heads=x=>m(x-Math.floor(p/2))<Iwidth,tails=x=>m(x)<Iwidth;
 const rawMask=(x,y,u,v)=>heads(m(2*x+1))&&heads(m(2*y+1))&&tails(m(2*u+1))&&tails(m(2*v+1));
 const scMask=(x,y,u,v)=>heads(m(5*f(x)+3))&&heads(m(5*f(y)+3))&&tails(m(5*f(u)+3))&&tails(m(5*f(v)+3));
 const bb=Array.from({length:p},()=>[0,0]);
 const b2=Array.from({length:p},()=>[0,0]),b3=Array.from({length:p},()=>[0,0,0]),pr=new Set(),gCounts=new Array(p).fill(0);
 for(let r=1;r<p;r++)for(let s=1;s<p;s++){
   if(pair.some(z=>r===z.j||s===z.l))continue;
   const A=a(a0,r,s),B=a(a1,r,s);
   for(let g=0;g<p;g++){
     const H0=m((g-a0.g)*A),H1=m((g-a1.g)*B),h=m(H0-H1);
     if(A!==B)ck(m((h+a0.g*A-a1.g*B)*inv(A-B))===g,"recover the score on actual h fibre");
     else ck(m((a1.g-a0.g)*A)===h,"finite base");
     for(const [X,Y] of lifts[r][g])for(const [U,V] of lifts[s][g]){
       ck(m(f(X)-f(Y)-f(U)+f(V))===0,"raw target exact level mod p");raw++;gCounts[h]++;
       const [N0,N1,N2,N3]=[caches[0][X][Y],caches[1][U][V],caches[2][X][Y],caches[3][U][V]];
       if(X===a0.x&&N1&&N2&&N3){
         const [u,n,d]=port(E[0][0],E[0][1],X,Y);
         ck(u===0,"private head star");
         if(n&&d&&m(Y-E[0][1])){ck(d===m(-(Y-E[0][1])*(3*X*X+k)),"literal own head denominator");privateHead++;pr.add(h);}
       }
       if(!H0||!H1||!N0||!N1||!N2||!N3)continue;
       const W=m(N0*N1*inv(N2)*inv(N3));ck(W,"complete ratio unit");
       b2[h][Qn[W]]++;if(rt!==1)b3[h][Tn[W]]++;live++;
       add(h,[1,X,Y,U,V,m(f(X)),m(f(Y)),m(f(U)),m(f(V))]);
       if(rawMask(X,Y,U,V)&&scMask(X,Y,U,V)){bb[h][Qn[W]]++;maskedRows++;}
     }
   }
 }
 ck(gCounts.every(n=>n>0),"all h appear on full native level");
 indices+=p;privateLabels+=pr.size;
 rank8+=basis.filter(b=>b.length===8).length;
 ck(basis.every(b=>b.length===8),"the sole constant linear direction is the true level");
 if(bb.flat().some(x=>x)){numMasks++;maskedSlots+=bb.flat().filter(x=>x).length;}
 const tot=b2.flat().reduce((a,b)=>a+b,0),S=b2.flat().reduce((a,b)=>a+b*b,0),mean=tot/(2*p),R=b2.flat().reduce((a,b)=>a+(b-mean)**2,0);
 ck(Math.abs(S-tot*tot/(2*p)-R)<0.00005*tot,"birthday linear error cancels exactly");
 maxScale=Math.max(maxScale,R/tot**2*p*p);minComplete=Math.min(minComplete,tot/p**3);
 for(let h=0;h<p;h++){
  const N=b2[h][0]+b2[h][1];maxQError=Math.max(maxQError,Math.abs(b2[h][0]-b2[h][1])/(p**1.5));
  cosets2+=b2[h].filter(n=>n>0).length;
  if(rt!==1){ck(b3[h].reduce((a,b)=>a+b,0)===N,"same true cubic coset chart");cosets3+=b3[h].filter(n=>n>0).length;}
  if(p>=61)ck(b2[h].every(n=>n>0),"both actual field signs in every tested large-p increment");
 }
 pairs++;
}
ck(pairs>=10&&live>1e6&&privateLabels>400&&cosets3>400,"native h and relative Kummer coverage");
console.log(JSON.stringify({pairs,indices,raw,live,privateHead,privateLabels,cosets2,cosets3,identity0,rank8,maskedRows,maskedSlots,numMasks,minComplete:+minComplete.toFixed(4),maxQError:+maxQError.toFixed(4),maxScale:+maxScale.toFixed(4),status:"PASS"}));
