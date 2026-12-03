'use strict';
function test(){
 const ok=(x,m)=>{if(!x)throw Error(m)}, mod=(x,p)=>(x%p+p)%p;
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const prime=p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(a=>p%a);
 const ps=Array.from({length:1900},(_,i)=>257+i).filter(prime);
 const lines=[[[1,-18],[0,61]],[[2,86],[-1,-9]],[[1,3],[2,-19]]];
 const backups=[ [13,7],[11,9],[9,17] ];
 const menus=(k,i)=>i%8===0?[backups[k],lines[k][1]]:i%8===1?[lines[k][0],backups[k]]:lines[k];
 function cloud(ls){
   const P=new Map();
   for(let z=1;z<=120;z++)for(const [m,c] of ls){const t=[z,m*z+c];P.set(t.join(','),t);}
   return [...P.values()];
 }
 function owner(P,ls,p){return ls.findIndex(([m,c])=>mod(P[1]-m*P[0]-c,p)===0);}
 function trueCover(P,forbid){
   let remaining=P.slice(),count=0;
   while(remaining.length){
     const groups=new Map();
     for(let i=0;i<remaining.length;i++)for(let j=0;j<i;j++){
       const [u,v]=remaining[i],[x,y]=remaining[j];
       if(u===x||(forbid&&v===y))continue;
       const g=gcd(u-x,v-y)*Math.sign(u-x),den=(u-x)/g,num=(v-y)/g;
       const C=v*den-num*u,key=[num,C,den].join(',');
       if(!groups.has(key))groups.set(key,new Set());
       groups.get(key).add(i);groups.get(key).add(j);
     }
     const groupsList=[...groups.values()].sort((a,b)=>b.size-a.size);
     const gone=groupsList.length?groupsList[0]:new Set([0]);
     ok(gone.size>=remaining.length/(8*4*0.8**-3),'hereditary cover fraction');
     remaining=remaining.filter((_,i)=>!gone.has(i));count++;
   }
   return count;
 }
 const H=400,rho=0.8,results=[];let weightedChecks=0,physicalAgreements=0;
 const full=[];
 for(let k=0;k<3;k++){
   const P=cloud(lines[k]),bank=ps.slice(64*k,64*(k+1)),weights=bank.map(Math.log),W=weights.reduce((a,b)=>a+b,0);
   ok(bank.length===64&&W>=2*4*rho**-3*Math.log(8*H*H),'nonvacuous log weight');
   full.push(...bank);
   const agrees=P.map(()=>0);
   const moments=[0,0,0];
   for(let i=0;i<bank.length;i++){
     const p=bank[i],ls=menus(k,i),N=[0,0],w=weights[i];
     if(k===2)ok(ls.every(([m])=>mod(m,p)!==0),'nonzero split residue slopes');
     P.forEach((point,j)=>{const who=owner(point,ls,p);if(who>=0){agrees[j]+=w;N[who]++;}});
     for(let d=0;d<3;d++) moments[d]+=w*N.reduce((s,x)=>s+x**(d+1),0);
     const fixture=[30,[12,146,33][k]];
     if(owner(fixture,ls,p)>=0)physicalAgreements++;
     weightedChecks++;
   }
   ok(agrees.every(w=>w>=rho*W),'each actual projection agrees at sufficient log mass');
   ok(moments[2]+1e-7>=rho**3*W*P.length**3/4,'weighted triple lower');
   ok(agrees.every(w=>w<=W+1e-9),'single assigned bin even with overlap');
   const cov=trueCover(P,k===2);
   ok(cov===2,'exact two-graph cover');
   results.push({points:P.length,primeCount:bank.length,exactCover:cov});
 }
 ok(new Set(full).size===192,'disjoint prime banks');
 let tripleCharge=0,vertical=0,horizontal=0,noncollinear=0;
 for(let p of [5,7,11,13,17,19,23,29]){
   for(let c=-7;c<8;c++){
     const t1=[[3,c],[3,c+p],[3,c+2*p]];
     const t2=[[0,c],[p,c],[2*p,c]];
     const t3=[[0,c],[1,c+1],[2,c+2+p]];
     const det=(A)=>(A[1][0]-A[0][0])*(A[2][1]-A[0][1])-(A[1][1]-A[0][1])*(A[2][0]-A[0][0]);
     ok(t1.every(P=>owner(P,[[1,c-3]],p)===0)&&(t1[1][1]-t1[0][1])%p===0,'vertical charge');
     ok(t2.every(P=>owner(P,[[1,c]],p)===0)&&(t2[1][0]-t2[0][0])%p===0,'forbidden flat charge');
     ok(t3.every(P=>owner(P,[[1,c]],p)===0)&&det(t3)!==0&&det(t3)%p===0,'noncollinear charge');
     tripleCharge+=3;vertical++;horizontal++;noncollinear++;
   }
 }
 const x=[2,3,4,30],y=[29,13,1,8],base=[39,32,27,26], A=[...x,...y,...base],t=15255,p=113;
 const d=(a,b)=>a**3-b**3, seq=x.map((a,i)=>(i%2===0?1:-1)*d(a,y[i]));
 const pairs=[[39,27],[32,27],[32,26],[39,26]];
 ok(new Set(A).size===12&&!A.some(a=>A.some(b=>d(a,b)===t))&&t%p===0&&seq.every((v,i)=>v===t-d(...pairs[i])),'true complete rectangle');
 ok([1,2].every(k=>y.reduce((s,v,i)=>s+v**k-x[i]**k,0)===[12,146][k-1])&&y[0]+y[1]-y[2]-y[3]===33,'actual common prefix observables');
 ok(physicalAgreements>=3*rho*64,'real fixture hits the supplied modular menus');
 return {independentPrimeBanks:results,weightedChecks,physicalAgreements,tripleCharge,vertical,horizontal,noncollinear};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(test(),null,2));
