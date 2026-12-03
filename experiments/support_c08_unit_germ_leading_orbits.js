/* Leading-orbit exact free-level inverse. Run: node experiments/support_c08_unit_germ_leading_orbits.js */
function test(){
 const check=(a,b)=>{if(!a)throw Error(b);};
 const W=[13n,22n,55n,29n], A=[[88n,33n],[144n,44n],[121n,77n]],k=5n;
 const f=x=>x**3n+k*x;
 check(new Set([...W,...A.flat()]).size===10,"true private physical path except overlaps of adjacent edge graph endpoints");
 const levels=[],disc=[];
 for(let i=0;i<3;i++){
   const x=W[i],a=W[i+1],[v,y]=A[i],h=v-y-a+x,Q=v*v-y*y-a*a+x*x,t=f(v)-f(y)-f(a)+f(x);
   check(h!==0n&&t!==0n,"true exact level nonzero");
   levels.push(t);
   disc.push(9n*Q*Q+12n*k*h*h-12n*t*h);
 }
 const probes=[5n,7n,11n], md=(x,P)=>(x%P+P)%P;
 function chi(a,p){const r=md(a,p);if(!r)return 0;for(let i=1n;i<p;i++)if(md(i*i,p)===r)return 1;return -1;}
 const rows=probes.map(p=>disc.map(d=>chi(d,p)));
 const sub=Array.from({length:7},(_,j)=>j+1);
 check(sub.every(i=>rows.some(row=>row.reduce((s,x,j)=>((i>>j)&1)?s*x:s,1)===-1)),
       "three actual rational leading squareclasses independent");
 const p=1213n, mod=x=>md(x,p);
 const inv=a=>{for(let y=1n;y<p;y++)if(mod(y*a)===1n)return y;throw Error("unit");};
 const entries=A.map(([v,y],i)=>{
   const r=W[i+1]-W[i], alpha=mod((v-y)*inv(r)), ll=mod((y-W[i])*inv(r)),B=mod(alpha-1n);
   const A1=mod((ll+alpha)**2n-ll*ll-1n), A2=mod((ll+alpha)**3n-ll**3n-1n);
   const U=mod(A1*inv(B)),V=mod(A2*inv(3n*B)),T=mod(levels[i]*inv(3n*B));
   const M=[1n];
   for(let q=0n;q<p;q++)if(mod(1n+U*(q-1n)+V*(q-1n)**2n)===0n)M.push(q);
   check(M.length===3&&!M.includes(0n)&&mod(M[1]+M[2])!==0n,"split simple nonzero leading rates");
   const Pder=mu=>mod(1n+2n*U*(mu-1n)+3n*V*(mu-1n)**2n);
   if(i===0){
      // Leading cubic coefficients and shape are independently read from its roots.
      const [_,a,b]=M,s0=a-1n,s1=b-1n;
      check(V===inv(s0*s1)&&U===mod(-V*(s0+s1)),"edge U,V decode");
   }
   return {U,V,T,M,Pder};
 });
 function path(select){
   let m=1n,a=0n,b=0n;
   select.forEach((mu,i)=>{
     const {T,Pder}=entries[i],g=inv(Pder(mu)),r=inv(m);
     const edgeA=mod(-k*(mu-1n)*inv(3n)*g),edgeB=mod(T*g);
     b=mod(mu*b+edgeB*r*r);a=mod(mu*a+edgeA*r);m=mod(mu*m);
   });
   return [m,a,b];
 }
 const rateSet=new Set();
 for(const x of entries[0].M)for(const y of entries[1].M)for(const z of entries[2].M){
   const [m]=path([x,y,z]);rateSet.add(m);
 }
 check(rateSet.size===27,"split field preserves all 27 exact leading patterns in this finite fixture");
 const B0=path([1n,1n,1n])[2];
 check(B0===mod(entries.reduce((s,e)=>s+e.T,0n)),"all-unit leading voltage sum");
 const recovered=[];let six=0;
 for(let i=0;i<3;i++){
   const {T,M,Pder}=entries[i];
   for(const mu of M.slice(1)){
     const sel=[1n,1n,1n];sel[i]=mu;
     const [m,a,b]=path(sel),P=entries.slice(0,i).reduce((s,e)=>s+e.T,0n),
       N=entries.slice(i+1).reduce((s,e)=>s+e.T,0n),u=inv(mu*mu),v=inv(Pder(mu));
     check(b===mod(mu*P+v*T+u*N),"single-nonunit exact W^-2 formula");
     if(v!==u)recovered[i]=mod((b-u*B0-(mu-u)*recovered.slice(0,i).reduce((s,e)=>s+e,0n))*inv(v-u));
     six++;
   }
 }
 check(recovered.length===3&&recovered.every((v,i)=>v===entries[i].T),"recover all three free exact level residues");
 return {levels:levels.map(String),discs:disc.map(String),probeSigns:rows,splitPrime:Number(p),
         allRates:rateSet.size,singleBranchChecks:six,recovered:recovered.map(Number)};
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)
 console.log(test());
