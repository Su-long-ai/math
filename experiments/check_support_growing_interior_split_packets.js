#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);},m=(x,p)=>((x%p)+p)%p, mb=(x,p)=>((x%p)+p)%p;
 function step(F,d){
   let A=[0n],B=[0n];
   for(let i=F.length-1;i>=0;i--){
     const a=Array(A.length+1).fill(0n),b=Array(B.length+1).fill(0n);
     for(let j=0;j<A.length;j++){a[j]+=d*B[j];a[j+1]+=A[j];b[j]+=A[j];b[j+1]+=B[j];}
     a[0]+=F[i];A=a;B=b;
   }
   while(A.length>1&&!A.at(-1)&&!B.at(-1)){A.pop();B.pop();}
   const G=Array(2*A.length-1).fill(0n);
   for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)G[i+j]+=A[i]*A[j]-d*B[i]*B[j];
   return G;
 }
 const ds=[2n,3n,5n,7n],F=ds.reduce(step,[0n,1n]),degree=F.length-1,J=721,A=405n,B=77n;
 const s=[[3n,13n],[6n,16n]],t=[[4n,10n],[9n,15n]],f=x=>x**3n+2n*x,g=([x,y])=>f(x)-f(y);
 const dif=(x,y)=>[x[0]*y[1]-y[0]*x[1],x[1]*y[1]],c=R=>[g(R),(R[0]-R[1])**2n];
 const [a,b,d,e]=[...s,...t].map(c),ab=dif(a,b),de=dif(d,e),ad=dif(a,d),be=dif(b,e);
 ok(g(s[0])-g(s[1])===g(t[0])-g(t[1])&&A*ab[1]*de[1]*ad[0]*be[0]===B*ab[0]*de[0]*ad[1]*be[1],"literal 405/77 octet");
 function pow(a,e,p){let r=1;a=m(a,p);while(e){if(e&1)r=m(r*a,p);a=m(a*a,p);e>>=1;}return r;}
 const ev=(F,x,p)=>{let r=0;for(let i=F.length-1;i>=0;i--)r=m(r*x+F[i],p);return r;};
 const evalh=X=>F.reduce((t,c,i)=>t+c*X**BigInt(i)*B**BigInt(degree-i),0n);
 const P=Array.from({length:J},(_,i)=>evalh(BigInt(i+1)*A));
 const packets=Array.from({length:J},()=>[]),sub=new Uint8Array(100001);
 for(let p=2;p*p<sub.length;p++)if(!sub[p])for(let j=p*p;j<sub.length;j+=p)sub[j]=1;
 let small=0,large=0,decor=0,split=0,largestShare=0;
 for(let p=11;p<sub.length;p++)if(!sub[p]){
   const q=BigInt(p);
   if(A%q===0n||B%q===0n||ds.some(d=>pow(Number(d),(p-1)/2,p)!==1))continue;
   let roots=[0];
   for(const d of ds){let x=1;while(m(x*x,p)!==Number(d))x++;roots=roots.flatMap(y=>[m(y+x,p),m(y-x,p)]);}
   const R=new Set(roots);
   if(R.size!==degree||R.has(0))continue; // discriminant and zero boundary are good
   split++;
   const z=m(Number(A)*pow(Number(B),p-2,p),p);
   let members=0,ornament=0;
   for(let i=1;i<=J;i++){
     if(R.has(m(i*z,p))&&!R.has(m(i,p))){
       ok(P[i-1]%q===0n,"real homogeneous shifted norm");
       let D=P[i-1],v=0;while(D%q===0n){D/=q;v++;}
       if(v&1){members++;if(p>J){packets[i-1].push(p);large++;}else small++;}
     }
   }
   // Fixed decorated rational root condition q: L(β+i)=z, count by its degree.
   for(const beta of R)for(let i=1;i<=J;i++){
      const x=m(beta+i,p),Lnum=m((1-x*x)**2,p),Lden=m((1+x*x)**2,p);
      if(Lden&&Lnum===m(z*Lden,p))ornament++;
   }
   ok(members<=degree*(Math.floor(J/p)+1),"genuine interval occupancy, no pairwise resultants");
   ok(ornament<=4*degree*(Math.floor(J/p)+1),"decorated angle occupancy by map degree");
   largestShare=Math.max(largestShare,members);decor+=ornament;
 }
 // Greedy apply conflict graph argument to the *found* nonempty partial radicals.
 const used=new Set();let disjoint=0;
 for(const R of packets)if(R.length&&R.every(p=>!used.has(p))){
  R.forEach(p=>used.add(p));disjoint++;
 }
 ok(small>=1&&large>=25&&disjoint>=25&&decor>=100,"genuine split growing-index fixture");
 log("PASS "+J+" actual evaluations, "+split+" good split primes, "+small+" small-prime attachments, "+large+" large-prime attachments ("+used.size+" retained), "+disjoint+" pairwise disjoint partial radicals, max shared "+largestShare+", "+decor+" decorated angle detections");
}
run(console.log);
