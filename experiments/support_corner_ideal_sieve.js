// node experiments/support_corner_ideal_sieve.js
"use strict";
function test(){
 const abs=Math.abs,mod=(x,m)=>(x%m+m)%m,gcd=(x,y)=>y?gcd(y,x%y):abs(x),assert=(ok,s)=>{if(!ok)throw Error(s)},omega=(x)=>{let k=0;for(let p=2;p*p<=x;p++)if(x%p===0){k++;while(x%p===0)x/=p}return k+(x>1?1:0)},deg=[1,2,3,3],H=(z)=>[z,z*z,z**3,z**3+z*z-z],Disc=(i,x)=>[1,4*x,27*x*x,5+22*x-27*x*x][i];
 let fibres=0,elim=0,clean=0;
 for(let m=2;m<=150;m++){
  const M=Array.from({length:4},()=>new Map);
  for(let z=0;z<m;z++){let [a,b,c,d]=H(z).map(x=>mod(x,m));const y=d-c;
   const rs=[b-a*a,c-a**3,d-a**3-a*a+a,c*c-b**3,(d-b)**2-b*(b-1)**2,(c-y)**2-(c-y)*(y+1)-y*(y+1)**2];assert(rs.every(r=>mod(r,m)===0),"six integer eliminants");elim+=6;
   for(const[i,x]of [a,b,c,d].entries())M[i].set(x,(M[i].get(x)||0)+1);
   const D=[a,b,c,d].map((x,i)=>Disc(i,x));if(D.some(x=>x===0))continue;
   let n=m,parts=[1,1,1,1];for(let p=2;p<=n;p++){if(n%p)continue;let v=1;while(n%p===0){v*=p;n/=p}const vals=D.map(x=>{let v=0;while(x%p===0){x/=p;v++}return v});parts[vals.indexOf(Math.max(...vals))]*=v}
   const k=parts.indexOf(Math.max(...parts)),q=parts[k];assert(q**4>=m,"one complete large part");for(let i=0;i<4;i++)if(i!==k)assert(gcd(abs(D[k]),abs(D[i]))%gcd(q,abs(D[i]))===0,"simultaneously clean witnesses");clean++;
  }
  for(let i=0;i<4;i++)for(const[x,w]of M[i]){assert(w<=deg[i]**omega(m)*gcd(m,abs(Disc(i,x)))**2,"Hensel projection bound");fibres++}
 }
 const A=[1,2,3,5,8,9,12],r=new Map;for(const x of A)for(const y of A)if(x!==y){const v=x**3-y**3;r.set(v,(r.get(v)||0)+1)}
 const banks=new Map;for(const[a,x]of r)for(const[c,y]of r){const u=a-c;if(!banks.has(u))banks.set(u,new Map);banks.get(u).set(a,x*y)}
 let fixed=0,actual=0;
 for(const m of [3,4,7,8,9,12,16,25,27,35,49,60]){
  let pred=0,sup=0,full=0,same=0,modCounts=Array(m).fill(0);for(const[u,R]of banks){const bins=Array(m).fill(0);let w=0;for(const[a,x]of R){bins[mod(a,m)]+=x;w+=x}
   full+=w*w;modCounts[mod(u,m)]+=w*w;sup+=Math.max(...bins)**2;same+=bins.reduce((s,v)=>s+v*v,0);
   for(const[a,x]of R){const forecast=mod(a*a+3*u+1,m);pred+=x*bins[forecast];for(const[b,y]of R){const c=a-u;if(mod(b-a*a,m)===0&&mod(c-a**3,m)===0)actual+=x*y}}}
  assert(same===modCounts[0]&&sup<=same&&pred*pred<=full*sup,"actual fixed-modulus orthogonality and changing forecasts");fixed++;
 }
 return {trueFixedModuli:fixed,actualNonlinearMarks:actual,sixEliminantInstances:elim,henselResidueFibres:fibres,simultaneousCleanWitnesses:clean};
}
if(typeof module!=="undefined"&&require.main===module)console.log(test());
