
'use strict';
function check(kappa) {
  const assert=(a,m)=>{if(!a)throw Error(m||'assert');};
  const p=137,q=149,R=p*q,M=5600,K1=17,K2=31,L1=19,L2=27,m=kappa?3:4,n=23;
  const mod=(a,p)=>(a%p+p)%p,cube=x=>x*x*x+kappa*x;
  const f=(x,r)=>mod(cube(mod(x,r)),r);
  const diff=(x,y,r)=>mod(f(x,r)-f(y,r),r);
  const up=[],lo=new Map(),roots=Array.from({length:p},()=>[]);
  for(let x=0;x<p;x++)roots[f(x,p)].push(x);
  for(let x=1;x<=M;x++)if(x%p&&x%q)for(const [part,K] of [[0,K1],[1,K2]]){
    for(const ya of roots[mod(f(x,p)-K,p)]){
    if(!ya||mod(x+ya,p)===0)continue;
    for(let y=ya;y<=M;y+=p)if(y%q&&mod(x-y,q)!==0&&mod(x+y,q)!==0){
      const e=[x,y,cube(x)-cube(y)];
      if(part===0)up.push(e);
      else {const key=f(x,q)*q+f(y,q);if(!lo.has(key))lo.set(key,[]);lo.get(key).push(e);}
    }
  }
  }
  let s0;
  for(let a=0;a<R;a++)if(mod(a,p)===mod(K1-K2,p)&&mod(a,q)===mod(L1-L2,q)){s0=a;break;}
  const U=Math.ceil((2*cube(M))/R)+1;
  const counter=new Uint16Array(U);
  const bkey=(x,u)=>mod(f(x,q)-L1,q)*q+mod(f(u,q)-L2,q);
  for(const [x,u,g] of up)for(const [X,Y,b] of lo.get(bkey(x,u))||[]){const S=g-b;if(S>0)counter[(S-s0)/R]++;}
  const candidates=[];
  const Kset=new Set([mod(K1,p),mod(-K1,p),mod(K2,p),mod(-K2,p)]);
  const rc=(x,y,r)=>mod(x-y,r)===0||mod(x+y,r)===0||f(x,r)===f(y,r)||mod(f(x,r)+f(y,r),r)===0;
  const rawConflict=(x,y)=>rc(x,y,p)||rc(x,y,q)||Kset.has(diff(x,y,p));
  function nativeLabel(E,F){
    const [x,u,X,U]=E,[y,v,Y,V]=F;
    const j=mod(x-y,p),k=mod(u-v,p),r=mod(X-Y,p),s=mod(U-V,p);
    return [mod(f(x,p)-f(y,p)-f(X,p)+f(Y,p),p),mod(j*k-r*s,p),mod(j-r,p),k,s,mod(k-s,p)]
      .reduce((a,b)=>mod(a*b,p),1);
  }
  const inv=Array(p).fill(0);inv[1]=1;for(let x=2;x<p;x++)inv[x]=mod(-Math.floor(p/x)*inv[p%x],p);
  const D=([x,u,X,U])=>mod(x-u-X+U,p);
  function alt(A,B){
    const [x,u,X,U]=A,[y,v,Y,V]=B;
    const j=mod(x-y,p),k=mod(u-v,p),r=mod(X-Y,p),s=mod(U-V,p),
          c=mod(f(x,p)-f(y,p)-f(X,p)+f(Y,p),p),d=mod((j-r)*(k-s),p);
    assert(d!==0,'alternate old additive denominator');return mod(c*mod(j*k-r*s,p)*inv[d],p);
  }
  const hl=(A,B)=>mod((K1-K2)*((A[2]-A[3])*inv[D(A)]+(B[0]-B[1])*inv[D(B)]),p);
  for(let z=0;z<U;z++)if(counter[z]>=m)candidates.push([counter[z],z*R+s0]);
  candidates.sort((a,b)=>b[0]-a[0]);
  const eligible=(a,b)=>mod(a[0]-b[0],q)!==0;
  const shots=rows=>{
    const map=new Map();
    for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++)if(i!==j)for(let t=0;t<4;t++){
      const x=rows[i][t],y=rows[j][t],g=diff(x,y,R);
      if(map.has(g)&&(map.get(g)[0]!==x||map.get(g)[1]!==y))return null;map.set(g,[x,y]);
    }
    return map;
  };
  function verifyScores(rows,ambient){
    const map=shots(rows);if(!map)return false;
    for(const x of ambient)for(const y of ambient)if(x!==y){
      const g=diff(x,y,R);
      if(map.has(g)&&(map.get(g)[0]!==x||map.get(g)[1]!==y))return false;
    }
    return true;
  }
  
  let roster,S;
  const tryCap=Math.min(100000,candidates.length);
  const cache=new Map(candidates.slice(0,tryCap).map(([k,s])=>[s,[]]));
  for(const [x,u,g] of up)for(const [X,U,b] of lo.get(bkey(x,u))||[]){
    if(!cache.has(g-b))continue;
    const E=[x,u,X,U];
    if(D(E)&&E.every(z=>f(z,p)&&f(z,q)&&mod(3*z*z+kappa,p)&&mod(3*z*z+kappa,q))&&!rc(x,u,p)&&!rc(x,u,q)&&!rc(X,U,p)&&!rc(X,U,q)&&!rawConflict(x,X)&&!rawConflict(x,U)&&!rawConflict(u,X)&&!rawConflict(u,U))cache.get(g-b).push(E);
  }
  for(const [target,pool] of cache){
    const selection=[];
    function dfs(i){
      if(selection.length>=m)return true;
      if(selection.length+pool.length-i<m)return false;
      for(let j=i;j<pool.length;j++){
        const A=pool[j];
        if(selection.some(B=>A.some(x=>B.some(y=>rawConflict(x,y)))||
          diff(A[0],A[1],q)===diff(B[0],B[1],q)||diff(A[0],A[2],p)===diff(B[0],B[2],p)||mod(A[0]-A[2]-B[0]+B[2],p)===0||
          !nativeLabel(A,B)||!nativeLabel(B,A)||!hl(A,B)||!hl(B,A)))continue;
        selection.push(A);
        if(verifyScores(selection,selection.flat())&&dfs(j+1))return true;
        selection.pop();
      }
      return false;
    }
    if(dfs(0)){roster=selection;S=target;break;}
  }
  assert(roster,'no polynomial dual roster');
  let privateAdditiveFibres=0;
  for(let i=0;i<m;i++)for(let l=0;l<m;l++)if(i!==l){
    const [x,u,X,U]=roster[i],[x1,u1,X1,U1]=roster[l],d=mod(x-X,p),d1=mod(x1-X1,p);
    assert(d&&d1&&d!==d1,'source cross-gap pole separation');
    let tested=0;
    for(let Y=0;Y<p;Y++)for(const V of roots[mod(f(Y,p)-K2,p)]){
      const y=mod(Y+d,p),vScore=mod(f(y,p)-K1,p),c=mod(f(x,p)-f(X,p)-f(y,p)+f(Y,p),p);
      if(mod(4*kappa**3+27*vScore*vScore,p)===0||!c||mod(X-Y,p)===0)continue;
      // Geometric v-roots need not be rational. The discriminant shows three simple
      // roots; at most the two listed v's hit either second denominator.
      const bad=new Set([mod(u-U+V,p),mod(u1-U1+V,p)]);
      assert(bad.size<3&&mod(d1+Y-y,p)!==0);
      for(const v of roots[vScore])if(!bad.has(v)){
        const r=mod(X-Y,p),k=mod(u-v,p),s=mod(U-V,p);
        assert(mod(r*k-r*s,p)===mod(r*(k-s),p)&&mod(c*r,p)!==0,'nonzero simple-pole coefficient');
      }
      tested++;
    }
    assert(tested>0,'geometric private additive fibers');privateAdditiveFibres+=tested;
  }
  const ambient=roster.flat().slice();
  const keep=shots(roster),marked=new Set(keep.keys());
  for(let z=1;z<=R&&ambient.length<n;z++)if(z%p&&z%q&&f(z,p)&&f(z,q)&&!ambient.some(y=>rawConflict(z,y)||marked.has(diff(z,y,R))||marked.has(diff(y,z,R))))ambient.push(z);
  assert(ambient.length===n,'pad');
  assert(verifyScores(roster,ambient),'whole ambient CRT chord isolation');
  let T=0;
  for(const x of ambient)for(const u of ambient)if(x!==u&&diff(x,u,p)===K1)
   for(const X of ambient)for(const U of ambient)if(new Set([x,u,X,U]).size===4&&cube(x)-cube(u)-cube(X)+cube(U)===S)T++;
  assert(T===m,'uncut old p cell');
  let pairs=0;for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j){
    const [x,u,X,U]=roster[i],[y,v,Y,V]=roster[j],t=cube(x)-cube(u)-cube(y)+cube(v),C=cube(x)-cube(X)-cube(y)+cube(Y);
    assert(t!==0&&C!==0&&t%p===0&&t%q!==0&&C%q===0&&C%p!==0&&nativeLabel(roster[i],roster[j])&&hl(roster[i],roster[j]),'true dual binary phases');
    pairs++;
  }
  let gen;
  for(let b=2;b<p;b++){let x=1,j=0;do{x=mod(x*b,p);j++;}while(x!==1);if(j===p-1){gen=b;break;}}
  const log=[];for(let x=1,j=0;j<p-1;j++,x=mod(x*gen,p))log[x]=j;
  const mat=roster.map((E,i)=>roster.map((F,j)=>i===j?-1:log[nativeLabel(E,F)]));
  let maxTrace=0;
  for(let h=1;h<p-1;h++){
    let trace=0;
    for(let i=0;i<m;i++)for(let j=0;j<m;j++){
      let re=0,im=0;
      for(let z=0;z<m;z++)if(mat[i][z]>=0&&mat[j][z]>=0){
        const arg=2*Math.PI*h*(mat[i][z]-mat[j][z])/(p-1);re+=Math.cos(arg);im+=Math.sin(arg);
      }
      trace+=re*re+im*im;
    }
    maxTrace=Math.max(maxTrace,trace);
  }
  const H=roster.map((E,i)=>roster.map((F,j)=>i===j?0:alt(E,F)));
  let maxAltTrace=0,activeTested=0;
  for(let mod0=0;mod0<p;mod0++)for(let h=0;h<p-1;h++)if(mod0||h){
    activeTested++;
    let trace=0;
    for(let i=0;i<m;i++)for(let j=0;j<m;j++){
      let re=0,im=0;
      for(let z=0;z<m;z++)if(mat[i][z]>=0&&mat[j][z]>=0){
        const arg=2*Math.PI*(h*(mat[i][z]-mat[j][z])/(p-1)+mod0*(H[i][z]-H[j][z])/p);
        re+=Math.cos(arg);im+=Math.sin(arg);
      }
      trace+=re*re+im*im;
    }
    maxAltTrace=Math.max(maxAltTrace,trace);
  }
  assert(activeTested===p*(p-1)-1,'full old mixed modes');
  return {kappa,p,q,R,M,n,m,K1,K2,L1,L2,S,roster,maxTrace,maxAltTrace,activeTested,privateAdditiveFibres,physicalSelf:m*(m-1)*(2*m-3),maxRoot:Math.max(...ambient),samePhysicalDualLagPairs:pairs,ambientCRTIsolatedChords:marked.size,trueOldPCellRows:T};
}
console.log(JSON.stringify([0,1].map(check),null,2));
