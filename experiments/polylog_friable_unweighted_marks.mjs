// True integer events only. No numerical test establishes an asymptotic saving.
function checkUnweighted(){
 const gcd=(x,y)=>y?gcd(y,x%y):x, ps=[2,3,5,7,11,13,17],pf=n=>ps.filter(p=>n%p===0);
 let instances=0,unitWords=0,nonzeroRows=0,gcdChecks=0;
 for(const T of [72,150,300]){
  const S=Array.from({length:T},(_,i)=>i+1).filter(n=>pf(n).reduce((x,y)=>x*y,1)===n);
  const pairs=(A,B)=>{const m=new Map();for(const x of A)for(const y of B)m.set(x-y,(m.get(x-y)||0n)+1n);return m};
  const r=pairs(S,S),dot=(f,g,ok)=>[...f].reduce((z,[h,c])=>z+(ok(h)?c*(g.get(h)||0n):0n),0n),all=()=>true,E=dot(r,r,all);
  for(const flip of [0,1])for(const order of [1,2]){
   const selection=n=>(flip?[...pf(n)].reverse():pf(n)).slice(0,2),ds=order===1?ps.map(p=>[p]):ps.flatMap((p,i)=>ps.slice(i+1).map(q=>[p,q]));
   for(const digits of ds){
    const D=digits.reduce((u,v)=>u*v,1),A=S.filter(n=>digits.every(p=>selection(n).includes(p))),B=S.filter(n=>gcd(n,D)===1);
    const ra=pairs(A,A),rb=pairs(B,B),rab=pairs(A,B),ok=h=>h!==0&&h%D===0;
    const mixed=dot(rab,rb,all),Z=dot(ra,rb,ok),W=dot(rb,rb,ok),J=dot(ra,ra,h=>h!==0);
    if(mixed*mixed>E*(Z+BigInt(A.length*B.length))||Z*Z>J*W)throw Error("incorrect comparison");
    if(dot(ra,ra,all)>dot(pairs(S.filter(n=>n<=T/D),S.filter(n=>n<=T/D)),pairs(S.filter(n=>n<=T/D),S.filter(n=>n<=T/D)),all))throw Error("failed true dilation");
    if(W)nonzeroRows++;
    if(mixed)unitWords+=Number(mixed);
    let check=0n;const Bs=new Set(B);
    for(const x of A)for(const y of B)for(const z of B)if(Bs.has(z-x+y))check++;
    if(check!==mixed)throw Error("event not actual");
    for(const x of B)for(const y of B)if(x>y&&(x-y)%D===0){const g=gcd(x,y),U=x/g,V=y/g;if(!S.includes(U)||!S.includes(V)||gcd(U,V)!==1||(U-V)%D!==0)throw Error("lost mark");gcdChecks++}
    instances++;
   }
  }
 }
 if(!unitWords||!gcdChecks||!nonzeroRows)throw Error("no positive events");
 return {instances,unitWords,nonzeroRows,gcdChecks};
}
console.log(checkUnweighted());
