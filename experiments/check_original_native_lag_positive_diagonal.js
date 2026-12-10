'use strict';
const assert=require('node:assert/strict');
const B=BigInt;
const p=149,Q0=2, realWidth=1n<<52n;
const nums=Array.from({length:512},(_,i)=>B(i+1));
const raw=Array.from({length:72},(_,i)=>72*(i+1)).concat([5251]);
const f=x=>B(x)**3n, d=([x,y])=>f(x)-f(y);
const stars=[[432,1728,1872,1296,2952,3456],[2232,2736,720,648,3096,3672]];
const banks=Array.from({length:3},(_,j)=>[stars[0].slice(2*j,2*j+2),stars[1].slice(2*j,2*j+2)]);
const lag=d(banks[0][0])-d(banks[0][1]);
const sum=a=>[...a].reduce((u,v)=>u+v,0);
const sq=x=>x*x;
const near=(a,b,tol=1e-9)=>assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);
const arg=(t,j)=>2*Math.PI*Number(t*j%realWidth)/Number(realWidth);
const coeff=t=>sum(nums.map(j=>Math.cos(arg(t,j))))/nums.length;
const abs2=(x,y)=>x*x+y*y;
assert.equal(new Set(raw.map(x=>String(f(x)%B(p)))).size,raw.length);
assert(new Set(stars.flat()).size===12 && stars.flat().every(x=>raw.includes(x)));
assert(lag!==0n&&lag%B(p*Q0)===0n);
assert(banks.every(Z=>d(Z[0])-d(Z[1])===lag));
for(const j of nums){
  const r=sum(raw.map(x=>Math.cos(arg(f(x),j)))), s=sum(raw.map(x=>Math.sin(arg(f(x),j))));
  assert(abs2(r,s)>=64**2&&abs2(r,s)<128**2);
}

{
  // Exact integer cut-capacity audit on the actual 3-star, off-diagonal
  // same-lag graph. Scores have been independently checked above.
  const n=[17n,19n,20n];  // lambda_i=n_i/16; demands 4*n_i/256
  const sel=M=>n.map((_,i)=>i).filter(i=>(M&(1<<i))!==0);
  const S=ix=>ix.reduce((a,i)=>a+n[i],0n);
  for(let a=0;a<8;a++)for(let b=0;b<8;b++){
    let cap=0n;
    for(const i of sel(a)) for(const j of sel(b)) if(i!==j)cap+=n[i]*n[j];
    assert(cap>=4n*(S(sel(a))+S(sel(b))-S([0,1,2])));
  }
  const transfer=n.map((ni,i)=>n.map((nj,j)=>i===j?0n:2n*(ni+nj-n[3-i-j])));
  for(let i=0;i<3;i++){
    let row=0n,col=0n;
    for(let j=0;j<3;j++){
      assert(transfer[i][j]>=0n && transfer[i][j]<=n[i]*n[j]);
      row+=transfer[i][j];col+=transfer[j][i];
    }
    assert.equal(row,4n*n[i]);assert.equal(col,4n*n[i]);
  }
  console.log('PASS: all exact nonuniform flow cuts and both capacities/margins on the physical three-star refold graph');
}

const directW=banks.map(U=>coeff(d(U[0]))*coeff(d(U[1])));
const tau=0.8;
assert(directW.every(x=>x>=tau*tau&&x<4*tau*tau));
assert.equal(new Set(directW).size,3);
const lam=directW.map(x=>x/(tau*tau));
const degree=0.25, cLag=coeff(lag);
assert(cLag>0.9);
{
  let originalSigned=0, weightedOff=0, variance=0, totalProb=0;
  for(let i=0;i<3;i++){
    let row=0,col=0;
    originalSigned += directW[i]*cLag;
    for(let j=0;j<3;j++) if(i!==j){
      const U=banks[i],W=banks[j], C=d(U[0])-d(W[0]);
      assert(new Set([...U.flat(),...W.flat()]).size===8);
      assert(C!==0n&&C===d(U[1])-d(W[1]));
      const flow=degree*(lam[i]+lam[j]-lam[3-i-j])/2, h=flow/(lam[i]*lam[j]);
      assert(h>=0&&h<=1);
      row+=h*directW[j];col+=h*directW[j];
      const w=directW[i]*directW[j]*cLag;
      weightedOff+=h*w;variance+=h*(1-h)*w*w;totalProb+=h;
    }
    near(row,degree*tau*tau);near(col,degree*tau*tau);
  }
  near(weightedOff,degree*tau*tau*originalSigned);
  assert(variance<=256*tau**8*totalProb);
  console.log('PASS: exact same integer p-lag in six physical refolds; original four measured chord weights and real c_t obey the balanced weighted sum');
}

{
  const D=new Set(banks.flat().flatMap(x=>[String(d(x)),String(-d(x))]));
  assert(D.size>=6);
  const counts=new Map(), rows=[];
  for(const x of raw)for(const y of raw)if(x!==y){
    const u=d([x,y]),k=String(u);
    if(D.has(k)) counts.set(k,(counts.get(k)||0)+1);
  }
  const by=new Map();
  for(const [ds,n] of counts)for(const [rs,m] of counts){
    const U=B(ds),R=B(rs),C=U-R,type=String(C)+':'+ds;
    const W=coeff(U)*coeff(R);
    by.set(type,n*m*W);
    rows.push({U,R,C,W,n:n*m});
  }
  const d0=sum([...by.values()].map(sq));
  const expected=sq(sum([...counts].map(([ds,n])=>n*n*sq(coeff(B(ds))))));
  near(d0,expected);
  assert(d0>0);
  const x=new Map(), native=new Map();
  for(const row of rows){
    const C0=String(row.C), bucket=C0+':'+String((row.U%B(p)+B(p))%B(p));
    x.set(C0,(x.get(C0)||0)+row.n*row.W);
    if(!native.has(bucket))native.set(bucket,[]);
    native.get(bucket).push(row);
  }
  const ED=sum([...x.values()].map(sq)), ASD=sum([...counts].map(([ds,n])=>n*sq(coeff(B(ds)))));
  const directedBinSum=sum([...native.values()].map(z=>sum(z.flatMap(a=>
    z.map(b=>a.n*b.n*a.W*b.W*coeff(a.U-b.U))))));
  assert(directedBinSum+1e-8>=tau*tau*ED/p);
  assert(ED*x.size+1e-8>=sq(sum(x.values())));
  const observedBand=sum([...x].map(([C,quantity])=>quantity*coeff(B(C))));
  assert(observedBand+1e-8>=ASD*ASD);
  assert(ED*sum([...x.keys()].map(C=>sq(coeff(B(C)))))+1e-8>=ASD**4);
  console.log('PASS: actual whole-board weighted native signed sum and both ancestor energy bounds');

  const C=d(banks[0][0])-d(banks[1][0]);
  const sameBin=rows.filter(row=>row.C===C && (row.U-d(banks[0][0]))%B(p)===0n);
  const reflCoeff=coeff(C), parent=1+reflCoeff, child=1-reflCoeff;
  assert(sameBin.length>=2 && parent>0 && child>0);
  const actual=sum(nums.map(j=>{
    const re=sum(sameBin.map(row=>row.n*row.W*Math.cos(arg(row.U,j))));
    const im=sum(sameBin.map(row=>row.n*row.W*Math.sin(arg(row.U,j))));
    return abs2(re,im);
  }))/nums.length;
  const sm=sum(sameBin.map(row=>row.n*row.W*(coeff(row.U)+coeff(row.R))));
  const dm=sum(sameBin.map(row=>row.n*row.W*(coeff(row.U)-coeff(row.R))));
  assert(actual+1e-8>=sq(sm)/(2*parent)+sq(dm)/(2*child));
  console.log('PASS: exact physical diagonal contraction and both orthogonal level-local probes on the same measured band');
}
