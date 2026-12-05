"use strict";
const FIX=[{"p":17,"k":0,"t":4879,"E":[[1,2,3,17],[4,31,11,33],[9,8,13,19]]},{"p":19,"k":7,"t":152,"E":[[1,2,4,6],[10,23,25,30],[12,7,21,20]]},{"p":29,"k":0,"t":10614,"E":[[1,2,3,22],[9,20,32,37],[16,5,6,19]]},{"p":31,"k":7,"t":29946,"E":[[1,2,3,31],[9,18,25,37],[22,5,8,27]]},{"p":37,"k":0,"t":777,"E":[[1,2,6,10],[9,23,26,31],[34,17,35,21]]}];

const ck=(b,m)=>{if(!b)throw Error(m)};
let native=0,uniqueCurves=0,sharedCurves=0,forecastPairs=0,rawStates=0,bothLines=0,maxLineRatio=0,aliasDeltas=0,zeroPlanes=0;
for(const {p,k,t,E}of FIX){
 const md=a=>((a%p)+p)%p,f=x=>x*x*x+k*x;
 const pow=(g,e)=>{let b=1;while(e){if(e&1)b=md(b*g);g=md(g*g);e>>=1;}return b;};
 const I=Array.from({length:p},(_,i)=>i?pow(i,p-2):0),inv=x=>I[md(x)];
 ck(md(t)===0&&t&&E.every(([x,y,u,v])=>f(x)-f(y)-f(u)+f(v)===t),"physical native source");
 let coeff=new Map();
 for(let r=1;r<p;r++)for(let s=1;s<p;s++)for(let c=1;c<p;c++){
   const a=[md(1-c),md(c*s),md(c*r),md(-(1+c)*r*s)];
   ck(md(a[0]*a[3]-a[1]*a[2])===md(-r*s),"no reducible level");
   const ns=inv(a.find(x=>x));const key=a.map(x=>md(ns*x)).join(",");
   if(coeff.has(key)){
     let [u,v,d]=coeff.get(key);
     ck(c!==1&&c!==p-1&&md(c+d)===0&&u===md(r*(c+1)*inv(c-1))&&v===md(s*(c+1)*inv(c-1)),"the one proportional mate");
     sharedCurves++;
   }else coeff.set(key,[r,s,c]);
 }
 uniqueCurves+=coeff.size;
 const lits=E.map(([x,y,u,v])=>[md(x-y),md(u-v),md(f(x)-f(y))]);
 const more=lits.flatMap(([r,s,g])=>[[r,s,g],[r,s,md(g+1)],[s,r,g],[r,md(s+1),g]]);
 function rhs([r,s,g],A,B,j,l){
   ck(j&&md(r*s-j*l),"live reciprocal coordinates");
   return md(g-(A*inv(j)+B*l)*(r-j)*(s-l)*inv(r*s-j*l));
 }
 for(let a=0;a<more.length;a++)for(let b=a+1;b<more.length;b++){
   let a0=more[a],a1=more[b];if(a0.join(",")===a1.join(",")||!a0[0]||!a0[1]||!a1[0]||!a1[1])continue;
   const pp=[md(a0[0]*a0[1]),md(a1[0]*a1[1])];
   for(const [A,B] of [[1,0],[0,1],[7,4],[-pp[0],1]])for(const [C,D] of [[1,0],[0,1],[7,4],[-pp[1],1]]){
      let ok=false;
      for(let j=1;j<p&&!ok;j++)for(let l=1;l<p&&!ok;l++){
         if(pp.some(q=>q===md(j*l)))continue;
         const left=rhs(a0,A,B,j,l),right=rhs(a1,C,D,j,l);
         if(left!==right)ok=true;
         if(md(A+B*pp[0])===0)ck(left===md(a0[2]+B*(a0[0]-j)*(a0[1]-l)*inv(j)),"canceled pole formula");
         if(md(C+D*pp[1])===0)ck(right===md(a1[2]+D*(a1[0]-j)*(a1[1]-l)*inv(j)),"second canceled pole formula");
      }
      ck(ok,"different complete target triples never give identical reciprocal plane");forecastPairs++;
   }
 }
 const lifts=Array.from({length:p},()=>[]);
 for(let u=0;u<p;u++)for(let v=0;v<p;v++)lifts[md(f(u)-f(v))].push([u,v]);
 const maps=Array.from({length:16},()=>new Map());
 const forms=[[0,1],[1,0],[3,1],[5,-2]];
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let [u,v]of lifts[md(f(x)-f(y))]){
    const j=md(x-y),l=md(u-v),j1=md(x-u),l1=md(y-v);
    if(!j||!l||!j1||!l1)continue;
    ck(md(j-l)===md(j1-l1),"common physical ordinary defect");rawStates++;
    const C=[inv(j),l],D=[inv(l1),j1];
    for(let a=0;a<4;a++)for(let b=0;b<4;b++){
      const [u1,v1]=forms[a],[u2,v2]=forms[b],k1=md(u1*C[0]+v1*C[1]),k2=md(u2*D[0]+v2*D[1]),key=k1*p+k2,M=maps[4*a+b];
      M.set(key,(M.get(key)||0)+1);
    }
 }
 for(let M of maps)for(let n of M.values()){ck(n<=12*p,"line pair leaves only O(p) true raw points");bothLines++;maxLineRatio=Math.max(maxLineRatio,n/p);}
 for(let s0=0;s0<lits.length;s0++)for(let s1=s0+1;s1<lits.length;s1++){
   let [J,K,G]=lits[s0],[R,S,g]=lits[s1];
   if(md(J*K-R*S)===0)continue;
   const c1=md(K*inv(J)),c2=md(S*inv(R));
   for(let x=1;x<=6;x++)for(let y=1;y<=6;y++){
     const b0=md(-x*inv(J)+y*K),b1=md(-x*inv(R)+y*S),DET=md(inv(J)*S-inv(R)*K);
     ck(DET!==0,"leading distinct product determinant");
     const al=md(-(b0*S-b1*K)*inv(DET)),be=md((inv(J)*b1-inv(R)*b0)*inv(DET));
     ck(al===md(x)&&be===md(y),"recover both boundary parameters");zeroPlanes++;
   }
 }
 native++;
}
ck(native===5&&sharedCurves>5000&&forecastPairs>1000&&bothLines>1000&&zeroPlanes>100,"coverage");
console.log(JSON.stringify({native,uniqueCurves,sharedCurves,forecastPairs,rawStates,bothLines,maxLineRatio:+maxLineRatio.toFixed(4),zeroPlanes,status:"PASS"}));