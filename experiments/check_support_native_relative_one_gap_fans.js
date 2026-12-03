'use strict';
function run(p,k){
  const red=x=>(x%p+p)%p,inv=Array(p).fill(0);
  for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(red(a*b)===1){inv[a]=b;break}
  const h=inv[2],f=Array.from({length:p},(_,i)=>red(i**3+k*i)),branches=[];
  const pair=Array.from({length:p},()=>[]);
  const bad=x=>[x,x+2*k,x+6*k,x+4*k,x-2*k,2*(x+2*k)**3-x*(x+6*k)**2].some(a=>!red(a));
  for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(x!==w&&!bad(red(3*(x*x+w*w))))pair[red(f[x]+f[w])].push([x,w,red(3*(x*x+w*w))]);
  const row=(u,v)=>{
    const [x,w,A]=u,[y,z,B]=v;
    if(new Set([x,y,z,w]).size!==4)return null;
    return [x,y,z,w,A,B,red(x-y),red(z-w),red(h*(x+y)),red(h*(z+w)),red(f[x]-f[y])];
  };
  const pool=[];
  for(let C=1;C<9;C++)for(let u of pair[C].slice(0,22))for(let v of pair[C].slice(0,22)){
    const q=row(u,v);if(q)pool.push(q);
  }
  const q=pool[0],ok=x=>x[4]!==q[4]&&x[5]!==q[5]&&
    (x[6]!==q[6]||x[8]!==q[8])&&(x[7]!==q[7]||x[9]!==q[9]);
  const others=[pool.find(x=>ok(x)&&x[6]!==q[6]&&x[7]!==q[7]),pool.find(x=>ok(x)&&x[6]===q[6]&&x[7]!==q[7]),pool.find(x=>ok(x)&&x[6]!==q[6]&&x[7]===q[7])];
  if(others.some(x=>!x))throw Error('missing actual source gap types');
  const H=(q,d)=>{
    const a=inv[red(q[6]-d[6])],b=inv[red(q[7]-d[7])];
    return a&&b?red((q[10]-d[10])*((d[8]-q[8])*a-(d[9]-q[9])*b)):null;
  },W=(q,d)=>red((q[4]-d[4])*(q[5]-d[5]));
  for(const q0 of others){
    let count=new Uint16Array(2*p*p*p),live=0,max=0,exceptionalFiniteGaps=0;
    for(let C=0;C<p;C++)for(let u of pair[C])for(let v of pair[C]){
      const d=row(u,v);if(!d)continue;
      const J=H(q,d),J0=H(q0,d),a=W(q,d),a0=W(q0,d);
      if(J===null||J0===null||!a||!a0||a===a0)continue;
      const R=red(a*inv[a0]),g=red(J-J0);live++;
      for(let I=0;I<2;I++){
        const gap=d[6+I],id=((I*p+R)*p+g)*p+gap;
        if(gap===red(-q[7-I])||gap===red(-q0[7-I]))exceptionalFiniteGaps++;
        max=Math.max(max,++count[id]);
      }
    }
    if(max>60||!exceptionalFiniteGaps)throw Error('fixed-gap issue');
    branches.push({same_first_gap:q[6]===q0[6],same_second_gap:q[7]===q0[7],live,exceptionalFiniteGaps,max_gap_fibre:max});
  }
  return {p,k,branches};
}

function cancellation(p,k){
  const r=x=>(x%p+p)%p,iv=Array(p).fill(0);
  for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){iv[a]=b;break}
  const f=x=>r(x**3+k*x),ir=Array.from({length:p},(_,i)=>i).filter(x=>r(x*x)===p-1);
  if(ir.length!==2)throw Error('split isotropic test expected');
  let q;
  outer:for(let x=1;x<p;x++)for(let y=x+1;y<p;y++)for(let z=y+1;z<p;z++)for(let w=z+1;w<p;w++)
    if(r(f(x)-f(y)-f(z)+f(w))===0){const h=iv[2];q=[r(x-y),r(z-w),r(h*(x+y)),r(h*(z+w))];break outer}
  if(!q)throw Error('no actual source');
  let genericChecks=0,exceptionalChecks=0,actualSourceCandidates=0,maxFiniteLifts=0,maxPerCurve=0;
  for(let R=1;R<p;R++){
    const [j,s,m,n]=q,al=iv[r(j-R)],be=iv[r(s+R)];if(!al||!be)continue;
    for(const rho of ir){
      const K=r(al-rho*be),T=r(-R*R*(1+rho));let singularCount=0, total=0;
      for(let V=1;V<p;V++){
        const U=r(K+rho*V);if(!U)continue;
        const J=r(R+iv[U]),S=r(-R+iv[V]);if(!J||!S)continue;
        const predicted=r(R*(K*K+2*K*rho*V)*U*V+V**3-U**3),fromNative=r((J*V*V-S*U*U)*U*V);
        if(predicted!==fromNative)throw Error('gap curve square coefficient identity');
        const L=r(al*m-be*n-r(R*iv[2])*((al-U)-(be-V))+rho*T*(be*be-V*V));
        let thisV=0;
        for(let nn=0;nn<p;nn++){
          const mm=r((L+V*nn)*iv[U]);
          if(r(J*(3*mm*mm+k+J*J*iv[4])-S*(3*nn*nn+k+S*S*iv[4])))continue;
          if(r((al-U)-rho*(be-V)))throw Error('order 3 condition');
          const constant=r(r(R*iv[2])*((al-U)-(be-V))-al*m+U*mm+be*n-V*nn-rho*T*(be*be-V*V));
          if(constant)throw Error('order 2 condition');
          thisV++;total++;
        }
        if(predicted){genericChecks++;if(thisV>2)throw Error('over two midpoint lifts');maxFiniteLifts=Math.max(maxFiniteLifts,thisV)}
        else {singularCount++;exceptionalChecks++}
      }
      if(singularCount>3||total>5*p)throw Error('gap cancellation not a real curve');
      maxPerCurve=Math.max(maxPerCurve,total);actualSourceCandidates+=total;
    }
  }
  return {p,k,genericChecks,exceptionalChecks,actualSourceCandidates,maxFiniteLifts,maxPerCurve};
}
console.log({fixed_gaps:[[47,0],[59,2],[71,7],[83,3]].map(([p,k])=>run(p,k)),
  split_isotropic_cancellation:[[89,5],[101,7],[113,3]].map(([p,k])=>cancellation(p,k))});
