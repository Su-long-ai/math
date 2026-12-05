// Test the five permitted shape cases in support-two-linear-recut-projections.md.
"use strict";
function ck(q,m){if(!q)throw Error(m);}
const inputs=[{E:[19,21,6,14],t:126,k:0},{E:[12,9,10,3],t:-2,k:7}];
const recuts=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];
let shared=0,zero=0,moves=0,branchNonzero=0,fieldRawAtZero=0,fieldRawAtMoves=0,ordinary=0,companionRaw=0,finiteComparisons=0;
for(const {E,t,k} of inputs) {
 const f=x=>x*x*x+k*x,score=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
 ck(recuts(E).every(R=>score(R)===t),"four literal recuts share true exact carry");
 for(const p of [23,29,31,37,41,43,53,59,71,83,101,103]){
 const m=x=>((x%p)+p)%p, iv=new Int32Array(p);iv[1]=1;for(let x=2;x<p;x++)iv[x]=m(-Math.floor(p/x)*iv[p%x]);
 const roots=Array.from({length:p},()=>[]);for(let x=0;x<p;x++)roots[m(x*x)].push(x);
 const dat=recuts(E).map(([x,y,u,v])=>[m(x-y),m(u-v),m(f(x)-f(y)),m((x-y)*(u-v))]);
 const [a,k1,g1,P1]=dat[0], [j2,k2,g2,P2]=dat[1], [j3,k3,g3]=dat[2], [j4,k4,g4,P4]=dat[3];
 if(!a||!k1||P1===P2||P2!==P4||new Set(dat.map(d=>d[0])).size<4||new Set(dat.map(d=>d[1])).size<4)continue;
 ck(k3===m(-a)&&m(g1+g3)===m(t),"reversal gap and score formula");
 const raw=(r,s,g)=>{
    if(!r||!s)return 0;
    const u=m((m(4*g)*iv[r]-r*r-4*k)*iv[3]),v=m((m(4*m(g-t))*iv[s]-s*s-4*k)*iv[3]);
    let ans=0;
    for(const Xp of roots[u])for(const Up of roots[v]){
      const F=[m(m(Xp+r)*iv[2]),m(m(Xp-r)*iv[2]),m(m(Up+s)*iv[2]),m(m(Up-s)*iv[2])];
      ck(m(score(F))===m(t),"genuine native raw lift of selected gap/score state");ans++;
    }
    return ans;
 };
 for(let g=0;g<p;g++)if(g!==g3){
    // L2 with an active companion H3, all other target H_j regular at s=K3.
    const r=m(m(g-g3)*m(a*k3-P1)*iv[m(a-j3)]);
    ck(r===m(-a*(g-g3))&&r!==0,"companion residue is private, even after a linear projection");
    ordinary++;companionRaw+=raw(a,k3,g);
 }
 const s0=m(P2*iv[a]); if(s0===k1||s0===k3||s0===k2||s0===k4||!s0)continue;
 const B=(r,s,g)=>m(m(g-g2)*iv[m(r-j2)]*iv[m(s-k2)]+m(g-g4)*iv[m(r-j4)]*iv[m(s-k4)]);
 const g0=s=>{
   if(s===k2||s===k4)return null;
   const L=m(iv[m(a-j2)]*iv[m(s-k2)]), R=m(iv[m(a-j4)]*iv[m(s-k4)]), D=m(L+R);
   return D?m(m(L*g2+R*g4)*iv[D]):null;
 };
 if(g0(s0)===null)continue;
 shared++;let have=0;
 // The engineered field carrier g(r,s)=g0(s)+b(r-a) makes L2 constant along C.
 const b=7;
 for(let s=1;s<p;s++){
   if(s===k1||s===k3)continue;
   const g=g0(s);if(g===null)continue;
   ck(B(a,s,g)===0,"paired form is identically zero on the constructed private divisor");
   const term=(j,K,G,r)=>m(m(b*m(a-j)-m(g-G))*iv[m(a-j)]*iv[m(r-j)]*iv[m(s-K)]);
   const dB=m(term(j2,k2,g2,a)+term(j4,k4,g4,a));
   const lead=m(a*m(g-g1)*m(a*s-P2)*dB);
   if(s===s0){ck(lead===0,"finite common product zero survives leading pole/zero");zero++;fieldRawAtZero+=raw(a,s,g);}
   if(lead){have++;moves++;fieldRawAtMoves+=raw(a,s,g);}
   for(const z of [1,2,3,5]) {
      const r=m(a+z);if(!m(r-j2)||!m(r-j4))continue;
      const g1p=m(g+b*z), Bz=B(r,s,g1p);
      ck(m(Bz*iv[z])===m(term(j2,k2,g2,r)+term(j4,k4,g4,r)),"literal difference quotient of common factor is regular");
      finiteComparisons++;
   }
 }
 if(have)branchNonzero++;
}
}
ck(shared>0&&zero===shared&&branchNonzero===shared&&fieldRawAtZero>0&&fieldRawAtMoves>0&&companionRaw>0,
   "constant branch, moving exceptional value, and ordinary companion poles have live geometric tests");
console.log({shared,zero,moves,branchNonzero,fieldRawAtZero,fieldRawAtMoves,ordinary,companionRaw,finiteComparisons,status:"PASS"});
