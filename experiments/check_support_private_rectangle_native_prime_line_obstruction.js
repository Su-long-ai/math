'use strict';
function test(){
 const ok=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
 const signed=(x,p)=>Math.min(mod(x,p),mod(-x,p));
 const testPrime=(p)=>{
   const cube=Array.from({length:p},(_,x)=>mod(x*x*x,p)),inv=[];
   cube.forEach((t,x)=>{inv[t]=x;});
   ok(new Set(cube).size===p,'actual inert prime cube permutation');
   const inv2=(p+1)/2, inv3=Array.from({length:p},(_,i)=>i).find(t=>(3*t)%p===1);
   const sq=Array(p).fill(0), recip=[];sq[0]=0;
   for(let t=1;t<p;t++){sq[t*t%p]=t;recip[t]=Array.from({length:p},(_,i)=>i).find(i=>i*t%p===1);}
   let affineSquares=0,realLabels=0,fullLifts=0,badTuples=0,emptyBases=0;
   let minima=Infinity;
   for(const z of [7,17,20,27]){
     const left=[2,3,4,z], wx=mod(left.reduce((t,x)=>t+cube[x],0),p);
     let held=0;
     for(let U=1;U<p;U++)for(let V=1;V<p;V++){
       if(U===V)continue;
       const a=mod(U-V,p),iA=recip[a],C=mod((4*wx-cube[U]-cube[V])*inv3,p);
       if(!C)continue;
       let pairSq=0;
       for(let R=0;R<p;R++){
         const B=mod(2*R-U*U-V*V,p),XS=mod((C-V*B)*iA,p),YS=mod((U*B-C)*iA,p);
         if(!sq[XS]||!sq[YS])continue;
         pairSq++;
         const X=sq[XS],Y=sq[YS],right=[U+X,U-X,V+Y,V-Y].map(x=>mod(x*inv2,p));
         ok(mod(right.reduce((s,x)=>s+cube[x],0),p)===wx,'true reconstructed cubic subtotal');
         ok(mod(right.reduce((s,x)=>s+x*x,0),p)===R,'true right square subtotal');
         const eight=[...left,...right], esq=eight.map(x=>signed(x,p));
         if(esq.includes(0)||new Set(esq).size!==8){badTuples++;continue;}
         const ds=left.map((x,i)=>mod((1-2*(i%2))*(cube[x]-cube[right[i]]),p));
         ok(ds.every(Boolean)&&mod(ds[0]-ds[1]+ds[2]-ds[3],p)===0,'exact residue witness stream');
         const H=mod(ds[0]-ds[1],p),G=mod(ds[2]-ds[1],p);
         if(!H||!G){badTuples++;continue;}
         realLabels++;held++;
         if((17*U+11*V+13*R)%113!==0)continue;
         const fixed=new Set(esq),cand=[];
         for(let b=0;b<p;b++){
           const score=[b,b+H,b+ds[0],b+ds[0]+G].map(x=>mod(x,p));
           ok(new Set(score).size===4,'four base offsets independent of b');
           const pre=score.map(x=>inv[x]),keys=pre.map(x=>signed(x,p));
           if(keys.includes(0)||new Set(keys).size!==4||keys.some(x=>fixed.has(x)))continue;
           const want=[score[2]-score[0],score[2]-score[1],score[3]-score[1],score[3]-score[0]].map(x=>mod(x,p));
           ok(want.every((x,j)=>x===ds[j]),'actual t=0 same-slot graph');
           ok(new Set([...eight,...pre].map(x=>signed(cube[x],p))).size===12,'true signed cubic injection');
           cand.push(b);
         }
         ok(cand.length>=p-74,'physical offset exclusion count');
         if(!cand.length)emptyBases++;
         fullLifts+=cand.length;
       }
       ok(Math.abs(pairSq-p/4)<=2,'two affine quadratic characters');
       affineSquares++;
     }
     ok(held>=p**3/35,'many physical clean label triples for this true prefix');
     minima=Math.min(minima,held);
   }
   return {p,affineSquares,realLabels,fullLifts,badTuples,emptyBases,minima};
 };
 const fields=[83,89,101,107,113].map(testPrime);
 const x=[2,3,4,30],y=[29,13,1,8],base=[39,32,27,26], A=[...x,...y,...base], t=15255,p=113;
 const F=x=>x**3,sig=(x,p)=>Math.min(mod(x,p),mod(-x,p));
 const ds=x.map((x_,i)=>(1-2*(i%2))*(F(x_)-F(y[i])));
 const pairs=[[39,27],[32,27],[32,26],[39,26]];
 ok(t%p===0&&ds.every((v,i)=>v===t-F(pairs[i][0])+F(pairs[i][1])),'separate fully genuine integer four-grid');
 ok(new Set(A.map(x=>sig(x,p))).size===12&&new Set(A.map(x=>sig(F(x),p))).size===12,'separate true integer signed clean');
 return {fields,actualIntegerControl:1};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(test(),null,2));
