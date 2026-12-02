"use strict";
function test() {
  const ok=(x,s)=>{if(!x)throw Error(s);};
  const f=x=>x**3+x, der=x=>3*x*x+1;
  const md=(x,m)=>((x%m)+m)%m, q=3109, pFixed=239;
  const A=[5,37,46,57,1], T=[[8,47,52,8513],[10,62,65,293],[43,70,67,2957],[49,59,50,239],[217,305,263,439]];
  const a=f(A[0])-f(A[1]), c=f(A[2])-f(A[3]), u=a-c;
  const S=f(A[4])+a, L=f(A[4])+u, P=T.map(t=>t[3]), D=T.map(t=>S-f(t[0]));
  const roots=A.concat(T.flatMap(x=>x.slice(0,3)));
  ok(q!==pFixed&&u===37308&&u%q===0&&S===-50558&&L===37310,"actual switched prefix");
  ok(new Set(roots).size===20&&new Set(P).size===5,"mutually private true triples");
  for(const p of P.concat(q)){
    ok(p>2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d!==0),"prime mark");
    for(const h of [f,der]){
      const r=roots.map(x=>md(h(x),p));
      ok(new Set(r).size===roots.length,"full physical residue cleanliness");
    }
  }
  for(let i=0;i<T.length;i++){
    const [z,v,w,p]=T[i], b=f(z)-f(A[4]), d=f(v)-f(w);
    ok(f(z)-f(v)+f(w)===L&&a-b===c-d&&a-c===b-d&&D[i]===a-b
      &&D[i]!==0&&D[i]%p===0&&D[i]%q!==0,"original signed native record");
  }
  const chars=new Map(P.map(p=>[p,new Set(Array.from({length:p-1},(_,i)=>md((i+1)**2,p)))]));
  const chi=(p,x)=>md(x,p)===0?0:(chars.get(p).has(md(x,p))?1:-1);
  const quotient=(p,r,s)=>chi(p,r)*chi(p,s);  // inverse character equals itself
  const n=T.length, ind=[0,1,2,3,4];
  const M=(k,i,j)=>quotient(P[i],D[k]-D[j],D[k]);
  for(const k of ind)for(const i of ind)if(i!==k){
    ok(M(k,i,i)===1,"true diagonal anchored by own prime");
    for(const j of ind)if(j!==k)ok(Math.abs(M(k,i,j))===1,"unit cross probe");
  }
  const epsilon=P.map(p=>chi(p,-1));
  const aij=(i,j)=>chi(P[i],D[j]);
  const tri=(i,j,k)=>
    M(k,i,j)*M(k,j,i)*M(j,i,k)*M(j,k,i)*M(i,j,k)*M(i,k,j);
  let triCount=0, violating=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
    const rhs=epsilon[i]*epsilon[j]*epsilon[k]
      *aij(i,j)*aij(j,i)*aij(i,k)*aij(k,i)*aij(j,k)*aij(k,j);
    ok(tri(i,j,k)===rhs,"six-sign identity");
    if(rhs<0)violating.push([i,j,k]);
    ++triCount;
  }
  ok(violating.length>0&&epsilon.includes(1)&&epsilon.includes(-1),"nonvacuous mixed parity");
  let quadCount=0;
  for(const omit of ind){
    const [i,j,k,l]=ind.filter(v=>v!==omit);
    ok(tri(i,j,k)*tri(i,j,l)*tri(i,k,l)*tri(j,k,l)
           ===epsilon[i]*epsilon[j]*epsilon[k]*epsilon[l],"exact four-label parity");
    ++quadCount;
  }
  const skew=ind.filter(i=>P[i]!==pFixed), d=skew.length;
  const rank2=(B)=>{
    const R=B.map(x=>x.slice());let row=0;
    for(let c=0;c<R[0].length;c++){
      let k=row;while(k<R.length&&!R[k][c])++k;if(k===R.length)continue;
      [R[row],R[k]]=[R[k],R[row]];
      for(let j=row+1;j<R.length;j++)if(R[j][c])
        for(let i=c;i<R[j].length;i++)R[j][i]^=R[row][i];
      ++row;
    }
    return row;
  };
  let minRank=d, diagCases=0;
  for(let fill=0;fill<2**d;fill++){
    const B=skew.map((i,ii)=>skew.map((j,jj)=>ii===jj?(fill>>ii&1):
      Number(quotient(pFixed,D[i]-D[j],D[i])===-1)));
    const U=B.map((r,ii)=>r.map(x=>x^Number(chi(pFixed,D[skew[ii]])===-1)));
    ok(U.every((r,i)=>r.every((x,j)=>(x^U[j][i])===(i!==j?1:0))),"J-I independent of diagonal fill");
    const rr=rank2(B);minRank=Math.min(minRank,rr);
    ok(2*(rr+1)>=d-(d%2),"linear binary rank from skew numerator");
    ++diagCases;
  }
  // Old-anchor all-split countermodel; f, derivative and physical score conventions unchanged.
  const front=[73,153,3,49,146], rear=[[43,70,67,5711],[500,560,370,113093]], sq=661;
  const aa=f(front[0])-f(front[1]),cc=f(front[2])-f(front[3]),uu=aa-cc;
  const ss=f(front[4])+aa,ll=f(front[4])+uu;
  const rr=front.concat(rear.flatMap(r=>r.slice(0,3)));
  ok(new Set(rr).size===11&&ss===-80358&&ll===37310&&uu===-3074972&&uu%sq===0,
     "second genuine original all-split prefix");
  const attached=rear.map(r=>r[3]);
  for(const p of attached.concat(sq)){
    ok(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d!==0),"exact second prime");
    for(const h of [f,der]) ok(new Set(rr.map(x=>md(h(x),p))).size===11,"all-split whole root residues");
    chars.set(p,new Set(Array.from({length:p-1},(_,i)=>md((i+1)**2,p))));
  }
  const oddFactors=w=>{
    const V=new Set();
    if(w<0){V.add(-1);w=-w;}
    ok(w!==0,"nonzero field height");
    for(let p=2;p*p<=w;p++)if(w%p===0){let v=0;do{v^=1;w/=p;}while(w%p===0);if(v)V.add(p);}
    if(w>1)V.add(w);
    return V;
  };
  const squareclasses=[];
  let allSplitSymbols=0;
  for(const [z,v,w,p] of rear){
    const b=f(z)-f(front[4]),d=f(v)-f(w),t=aa-b;
    ok(f(z)-f(v)+f(w)===ll&&t===cc-d&&uu===b-d&&t%p===0&&t%sq!==0&&uu%p!==0,
       "nondegenerate actual all-split rectangle");
    for(const e of front){
      const up=f(z)-f(e),dn=ss-f(e);
      const c=oddFactors(up);
      for(const l of oddFactors(dn)) c.has(l)?c.delete(l):c.add(l);
      squareclasses.push(c);
      for(const p of attached){ok(quotient(p,up,dn)===1,"all genuine fields split at both p marks");++allSplitSymbols;}
    }
  }
  ok(attached[0]%4===3&&allSplitSymbols===20,"skew prime itself gives no old-anchor non-splitting");
  const basis=[...new Set(squareclasses.flatMap(c=>[...c]))];
  const actualClassRank=rank2(squareclasses.map(c=>basis.map(x=>Number(c.has(x)))));
  ok(actualClassRank===10&&basis.length===30,"all ten realized signed rational classes independent");
  return {pFixed,actualClassRank,allSplitSymbols,skewTips:skew.map(i=>T[i][0]),minRank,diagCases,triCount,quadCount,violating};
}
if (typeof module!=="undefined" && require.main===module) console.log("PASS",JSON.stringify(test()));
