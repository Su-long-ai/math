'use strict';
const assert=(a,m)=>{if(!a)throw Error(m)};
const A=Array.from({length:29},(_,i)=>i+2),f=(x,k)=>x*x*x+k*x;
const push=(M,k,v)=>{if(!M.has(k))M.set(k,[]);M.get(k).push(v)};
const pw=(x,e)=>BigInt(x)**BigInt(e);
const pc=(x,m)=>{
 assert(x!==0n,'zero class');
 let y=x<0n?-x:x, r=x<0n&&m%2===0?-1n:1n;
 for(let p=2n;p*p<=y;p+=(p===2n?1n:2n)){
   let e=0;while(y%p===0n){e++;y/=p;}
   r*=pw(p,e%m);
 }
 return r*y;
};
const native=(a,x,k)=>[a-x,a+x,a*a+a*x+x*x+k,a*a-a*x+x*x+k];
const VXp=(a,X,k,mode)=>mode.reduce((z,row,i)=>z*row.reduce((u,e,j)=>e?u*pw(native(a,X[i],k)[j],e):u,1n),1n);
const nsign=(Y,E,S,k)=>f(Y[0],k)+f(Y[1],k)-f(Y[2],k)-f(Y[3],k)-f(Y[4],k)===-S&&E.every((v,i)=>v===Y[i]);
const singleton=(X,Xp)=>X.some(x=>Xp.includes(x));
const rawclass=(X,Q,P,m,h)=>{
 const vals=[...new Set([...X,...Q])],sum=[0,0,0,0],counts=[];
 for(const x of vals) {
  const row1=X.includes(x)?P[X.indexOf(x)]:[0,0,0,0],row2=Q.includes(x)?P[Q.indexOf(x)]:[0,0,0,0];
  const val=row1.map((v,i)=>((v-row2[i])%m+m)%m);
  for(let j=0;j<4;j++)sum[j]=(sum[j]+val[j])%m;
  counts.push(...val.slice(0,h));
 }
 assert(sum.every(a=>a===0),'fixed word exponent sum');
 return counts;
};
const fs=[
 [[1,0,0,0],[0,1,0,0],[0,0,0,0]],
 [[2,0,1,0],[0,0,0,1],[0,2,0,0]],
 [[0,0,1,1],[0,0,0,0],[0,0,1,0]],
 [[0,1,0,0],[1,0,1,0],[0,0,0,0]]
];
let groups=0,checks=0,pairs=0,global=0,fixture=null;
for(const k of [0,5]){
 const R=new Map(), T3=new Map(), PP=new Map();
 for(const x of A)for(const y of A)if(x!==y) {
   if(x<y)push(PP,f(x,k)+f(y,k),[x,y]);
   for(const z of A)if(z!==x&&z!==y){
    push(R,f(x,k)+f(y,k)-f(z,k),[x,y,z]);
    push(T3,f(x,k)+f(y,k)+f(z,k),[x,y,z]);
   }
 }
 const Sset=[...R.keys()].filter(s=>R.get(s).length>=8).slice(0,8);
 if(k===0&&!Sset.includes(792))Sset.push(792);
 for(const S of Sset){
   const groupsE=new Map(), Xs=R.get(S);
   for(const [sc,V] of PP)for(const E of V)for(const D of T3.get(sc+S)||[]){
      const Y=[...E,...D];if(new Set(Y).size!==5)continue;
      assert(nsign(Y,E,S,k),'original 3+5 exact equality');push(groupsE,E.join(','),Y);
   }
   const usable=[...groupsE.entries()].filter(([p,Y])=>Y.length>=6&&Xs.some(X=>Y.some(Y=>!X.some(x=>Y.includes(x))))).slice(0,20);
   for(const [Etag,Ys] of usable){
     const E=Etag.split(',').map(Number), anchorBins=new Map();
     for(const Y of Ys)push(anchorBins,Y[2],Y);
     for(const [m,mode] of [[2,fs[0]],[2,fs[2]],[3,fs[1]],[4,fs[1]],[5,fs[3]]]){
       const classRows=new Map();
       const b=X=>BigInt(1+E[0]*X[0]+(E[1]+X[1])*(X[2]+E[0]))*BigInt(X[0]-X[2]);
       let GG=0, exact=0, shared=0, compareOff=0;
       for(const Y of Ys){
         const a=Y[2], B=new Map(), Cr=[];
         for(let j=0;j<Xs.length;j++){
           const X=Xs[j];
           if(X.some(x=>Y.includes(x)))continue;
           const F=VXp(a,X,k,mode);if(!F)continue;
           const w=1+(X[0]+E[0])%2; // two integer units represent a bounded half-integral weight
           const o=pc(F*b(X),m);
           B.set(o,(B.get(o)||0)+w);
           Cr.push([j,o,w]);
         }
         classRows.set(Y.join(','),Cr);
         for(const v of B.values())GG+=v*v;
       }
       for(let j=0;j<Xs.length;j++)for(let l=0;l<Xs.length;l++){
         const x=Xs[j],y=Xs[l], eq=singleton(x,y);
         if(!eq){
           const es=rawclass(x,y,mode,m,k&&m!==2?2:4);
           const primes=m===4?[2]:[m];
           assert(primes.some(p=>{
              let q=m,v=0;while(q%p===0){q/=p;v++;}const P=p**v;
              return es.filter(e=>e%P!==0).length>=2;
           }), 'two surviving primitive branch slots');
         }
         let col=0;
         for(const [a,rows] of anchorBins){
           const fx=VXp(a,x,k,mode)*b(x), fy=VXp(a,y,k,mode)*b(y);
           const compatible=fx&&fy&&pc(fx,m)===pc(fy,m);
           for(const Y of rows){
             const arow=classRows.get(Y.join(','));
             const first=arow.find(row=>row[0]===j),second=arow.find(row=>row[0]===l);
             if(!first||!second)continue;
             assert((first[1]===second[1])===Boolean(compatible),'canonical class ratio');
             if(compatible)col+=first[2]*second[2];
             if(!eq&&fixture===null)fixture={k,S,E,Y,x,y,a,m,sourceCount:rows.length};
             checks++;
           }
         }
         exact+=col;if(eq)shared+=col;else compareOff+=col;
         pairs++;
       }
       assert(GG===exact&&GG===shared+compareOff,'group Gram exact');
       groups++;global+=GG;
     }
   }
 }
}
assert(fixture,'need distinct physical true triples and opposite early source');
console.log(JSON.stringify({groups,checks,pairs,global,fixture}));