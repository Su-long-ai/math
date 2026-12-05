"use strict";
function test(){
 const ck=(b,s)=>{if(!b)throw Error(s)};let trials=0,valid=0,lines=0,oneFull=0,cliques=0;
 let state=0x29398817;const rnd=q=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>11)%q;};
 for(const q of [7,11,13,17]){
  const m=x=>(x%q+q)%q, inv=Array(q).fill(0);for(let x=1;x<q;x++)for(let y=1;y<q;y++)if(m(x*y)===1)inv[x]=y;
  const det4=M=>{M=M.map(x=>x.slice());let d=1;for(let i=0;i<4;i++){let r=i;while(r<4&&!m(M[r][i]))r++;if(r===4)return 0;if(r!==i){[M[r],M[i]]=[M[i],M[r]];d=-d;}const a=m(M[i][i]);d=m(d*a);for(let j=i+1;j<4;j++){const e=m(M[j][i]*inv[a]);for(let k=i;k<4;k++)M[j][k]=m(M[j][k]-e*M[i][k]);}}return m(d);};
  const mul=(M,x)=>M.map(r=>m(r.reduce((a,e,j)=>a+e*x[j],0)));
  const native=(v,w,h)=>{const D=m(v[0]*w[1]-v[1]*w[0]);if(!D)return false;
   const b3=m((w[1]*v[3]-v[1]*w[3])*inv[D]),d2=m((-w[0]*v[2]+v[0]*w[2])*inv[D]),d3=m((-w[0]*v[3]+v[0]*w[3])*inv[D]),j=m(-d2),k=m(-b3*inv[h]);
   return j&&k&&m(d3-j*k)===0;
  };
  const basis=Array.from({length:q+1},(_,i)=>i===q?[0,1]:[1,i]);
  const counts=(M,h)=>{let a=0,b=0;for(const [x,y] of basis){
   a+=+!!native(mul(M,[x,0,y,0]),mul(M,[0,x,0,y]),h);
   b+=+!!native(mul(M,[x,y,0,0]),mul(M,[0,0,x,y]),h);
   lines+=2;
  }return [a,b];};
  for(let i=0;i<2500;i++){trials++;const M=Array.from({length:4},()=>Array.from({length:4},()=>rnd(q)));if(!det4(M))continue;valid++;const [a,b]=counts(M,1+rnd(q-1));ck(a<=4||b<=4,"no both full native reguli");if(a>4||b>4)oneFull++;}
  // Explicit one full unit ruling K=1, G=J under standard Segre [su,sv,tu,tv].
  // Coordinates X0=su, λ=sv, u=tu-tv, v=tv-su.
  const C=[[1,0,0,0],[0,1,0,0],[0,0,1,-1],[-1,0,0,1]];
  const [a,b]=counts(C,1);ck(a===q-1&&b<=4,"one ruling is genuinely allowed");oneFull++;
  // Exact admissible concurrent and coplanar parameter masks.
  for(let h=1;h<Math.min(q,4);h++)for(let z=1;z<q;z++)for(let zz=1;zz<q;zz++)if(z!==zz){
   // λ=1,v=2,u=3; and a=c=1,b=3, in the two genuine clique families.
   for(const fn of [k=>[m(h+2*inv[k]),m(3+h+2*inv[k])],k=>m(k-1)?[inv[m(k-1)],m(h*k+3)]:[0,0]]){
    const [j,g]=fn(z),[j2,g2]=fn(zz);if(!j||!j2)continue;
    const dj=m(j-j2),dk=m(z-zz),dg=m(g-g2),D=m(dg*(j*z-j2*zz)-h*dj*dk);ck(dj&&dk&&dg&&!D,"every clique pair has exact live native H=h");
    const L=m(dg*inv[dj]);ck(L&&m(L*j-h)&&m(L*j2-h),"concurrent/coplanar clique unit receiver");cliques++;
   }
  }
 }
 return {trials,valid,idealRulingLineChecks:lines,observedOneFullRuling:oneFull,actualCliquePairs:cliques};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
