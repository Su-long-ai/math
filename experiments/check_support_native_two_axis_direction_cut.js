/* Node.js: node experiments/check_support_native_two_axis_direction_cut.js */
'use strict';
function ok(x,m){if(!x)throw new Error(m);}
const mod=(x,p)=>((x%p)+p)%p;
function decomp(p, ell) {
  const counts=new Map();
  const poly=(x,h)=>[x*x*x+ell*x,(3*x*x+ell)*h,3*x*h*h,h*h*h].map(x=>mod(x,p));
  let nonconstant=0;
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){
    const c=poly(a,u).map((x,i)=>mod(x+poly(b,v)[i],p));
    if(!c.slice(1).some(Boolean))continue;
    nonconstant++;
    const S0=mod(a+b,p), S1=mod(u+v,p), D0=mod(a-b,p), D1=mod(u-v,p);
    for(const r of [0,1,2,3]){
      const S=mod(S0+r*S1,p),D=mod(D0+r*D1,p);
      const R=c.reduce((s,x,i)=>s+x*r**i,0);
      ok(mod(3*S*D*D-4*R+S**3+4*ell*S,p)===0,'binary affine decomposition');
    }
    const k=c.join(',');counts.set(k,1+(counts.get(k)||0));
  }
  const maximum=Math.max(...counts.values());
  ok(maximum<=30&&nonconstant>1000,'bounded nonpure rational field fibre');
  return {p,ell,nonconstant,maximum};
}
function radial(p) {
  let anchors=0, trueLines=0, checked=0;
  const E=[1,1,-1,-1], f=z=>mod(z.reduce((s,x,i)=>s+E[i]*x**3,0),p);
  const signrep=x=>Math.min(mod(x**3,p),mod(-(x**3),p));
  const israd=(z,w)=>Array.from({length:p},(_,j)=>j).some(r=>z.every((x,i)=>mod(r*x,p)===w[i]));
  outer: for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let c=1;c<p;c++)for(let d=1;d<p;d++){
    const z=[a,b,c,d]; if(f(z)||new Set(z.map(signrep)).size!==4)continue;
    anchors++;
    for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){
      const w=[x,y,u,v]; if(f(w)||w.every((t,i)=>t===z[i]))continue;
      checked++;
      const delta=w.map((t,i)=>t-z[i]);
      if([2,3].every(r=>f(z.map((t,i)=>t+r*delta[i]))===0)){
        trueLines++; ok(israd(z,w),'pure non-aliasing affine line has radial residue form');
      }
    }
    if(anchors===7)break outer;
  }
  ok(anchors===7&&trueLines>10,'nontrivial pure radial case');
  return {p,anchors,trueLines,checked};
}
function twisted(p) {
  const dirs=Array.from({length:p},(_,r)=>[1,r,mod(r*r,p),mod(r*r*r,p)]);
  dirs.push([0,0,0,1]);
  const groups=new Map();
  for(let i=0;i<dirs.length;i++) for(let j=i+1;j<dirs.length;j++)
    for(let r=1;r<p;r++)for(let s=1;s<p;s++){
      const w=dirs[i].map((x,k)=>mod(r*x+s*dirs[j][k],p)).join(',');
      ok(!groups.has(w),'unique two-support representation including infinity');
      groups.set(w,[i,j,r,s]);
    }
  return {p,twoSupportVectors:groups.size};
}
function square() {
  const P=x=>2*x*x*x-x*x+3*x, q=11, ps=[7,13,17], A=[1,2,4,5,7,9,11,14,18,21,24];
  const rows=new Map(), full=new Map(); let marked=0;
  function put(map,key,value){const x=map.get(key)||[];x.push(value);map.set(key,x);}
  for(const x of A) for(const w of A)for(const y of A)for(const z of A){
    if(new Set([x,w,y,z]).size!==4)continue;
    const T=P(x)+P(w),V=P(y)+P(z),h=T-V;
    if(!h||mod(h,q))continue;
    marked++;
    const b=[h,x%q,w%q,y%q,z%q].join(',');
    put(full,b,[T,V]);
    for(const p of ps) if(mod(h,p)) put(rows,[p,mod(T,p),mod(V,p),b].join(','),[T,V]);
  }
  let counted=0, re=0, exactDiagonal=0;
  for(const a of rows.values()) counted+=a.length*a.length;
  for(const a of full.values())for(const [T,V] of a)for(const [U,W] of a){
    const tau=T-U;ok(tau===V-W,'exact same-h transpose');
    for(const p of ps)if(mod(T-V,p)&&!mod(tau,p)){re++;if(!tau)exactDiagonal++;}
  }
  ok(counted===re&&re>0&&exactDiagonal>0,'same-q-profile exact score and integer attached p');
  const e=[48,33,52,17],f=[62,40,66,24], pp=2473, qq=7;
  const U=v=>v[0]**3+v[1]**3,V=v=>v[2]**3+v[3]**3;
  const hh=U(e)-V(e), tt=U(e)-U(f);
  ok(e.every((x,i)=>mod(x-f[i],qq)===0)&&hh===U(f)-V(f)&&mod(hh,qq)===0&&
     mod(hh,pp)!==0&&tt!==0&&mod(tt,pp)===0,
     'genuine nonzero switching carry contributes to same-q-profile budget');
  return {q,marked,counted,exactDiagonal,nonzeroProfileCarry:{p:pp,q:qq,h:hh,tau:tt}};
}
console.log(JSON.stringify({binary:decomp(11,2),radial:radial(17),twisted:twisted(11),square:square()}));