"use strict";
const ok=(b,s)=>{if(!b)throw Error(s);};
const input=[{"p":17,"a":[41,69,172,175],"b":[317,21,541,502],"K":4,"J":16,"lambda":16,"t":11339},{"p":23,"a":[6,100,189,198],"b":[126,205,208,250],"K":22,"J":1,"lambda":4,"t":11339},{"p":29,"a":[3,7,8,23],"b":[126,205,208,250],"K":1,"J":1,"lambda":6,"t":11339}];
const reports=[];
for(const {p,a:E,b:F,K,J,lambda,t} of input){
 const m=x=>(x%p+p)%p,f=x=>m(m(x)**3),Q=(x,y)=>m(m(x)**2+m(x)*m(y)+m(y)**2);
 const inv=a=>{a=m(a);ok(a,'native unit');let z=1;for(let j=p-2;j;j>>=1,a=a*a%p)if(j&1)z=z*a%p;return z;};
 const phi=(x,y,u,v)=>{
  const n=m((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y))),d=m((u-x)*Q(v,y)-(v-y)*Q(u,x));
  if(!n||!d)return null;return m(n*inv(d));
 };
 const old=(a,b)=>{const r=[...a,...b];let c=1;
  for(const [axis,side,invert] of [[4,2,0],[4,2,0],[2,4,1],[2,4,1]].map((v,i)=>[v[0],i%2?v[1]:0,v[2]])){
    const x=phi(r[side],r[side+1],r[side+axis],r[side+axis+1]);if(x===null)return null;c=m(c*(invert?inv(x):x));
  }return c;
 };
 const rev=a=>[a[1],a[0],a[3],a[2]],tr=a=>[a[0],a[2],a[1],a[3]];
 const Z=[...E,...F].flatMap(x=>[x,-x]);for(const h of [m,f])ok(new Set(Z.map(h)).size===16,'real signed global dictionary');
 const tt=a=>a[0]**3-a[1]**3-a[2]**3+a[3]**3;
 ok(tt(E)===t&&tt(F)===t&&m(t)===0,'true exact old native level');
 const vv=[old(E,F),old(rev(E),rev(F)),old(tr(E),tr(F)),old(rev(tr(E)),rev(tr(F)))];ok(vv.every(a=>a!==null),'four literal old unit charts');
 ok(m(vv[0]*inv(vv[1])*vv[2]*inv(vv[3]))===J,'actual full compound at exceptional score value');
 const A=m(E[0]-E[1]),B=m(E[2]-E[3]),G=m(f(E[0])-f(E[1]));
 const o=([x,y,u,v])=>{
   const d=m(x-y-u+v),Q=m(x*x-y*y-u*u+v*v);if(!d)return null;
   const r=m(x-y),s=m(u-v),gg=m(f(x)-f(y));
   if(!r||!s||A===r||B===s||G===gg||f(x)===f(E[0])||f(v)===f(E[3]))return null;
   return {z:m(Q*inv(d)+lambda*d),H:m((G-gg)*m(A*B-r*s)*inv((A-r)*(B-s))),
    J:m(m((f(x)-f(E[0]))*inv(f(v)-f(E[3])))**2)};
 };
 const a=o(F);ok(a&&a.J===J,'authenticated target chart');
 const d=m(E[0]+E[3]-E[1]-E[2]),T=m(E[0]**2+E[3]**2-E[1]**2-E[2]**2);
 ok(m(T*inv(d)+lambda*d)===a.z,'two physical rows share original native projection');
 const ic=Array(p);for(let x=0;x<p;x++)ic[f(x)]=x;
 let ct=0,seen=false;
 for(let X=0;X<p;X++)for(let V=0;V<p;V++)for(let Y=0;Y<p;Y++){
  const U=ic[m(f(X)+f(V)-f(Y))],R=[X,Y,U,V],sig=[...E,...R].flatMap(x=>[m(x),m(-x)]);
  if(sig.includes(0)||new Set(sig).size!==16)continue;
  const s=o(R);if(s&&s.z===a.z&&s.H===a.H&&s.J===a.J){ct++;if(R.every((x,i)=>x===m(F[i])))seen=true;}
 }
 ok(seen&&ct>0,'complete finite receiver sees original real receiver');
 reports.push({p,J,K,lambda,H:a.H,z:a.z,nativeCount:ct});
}

let branchChecks=0,forcedAlias=0;
for(const p of [17,23,29,31])for(const kap of [0,1,2,-3]){
 const m=x=>(x%p+p)%p,inv=a=>{let b=1;a=m(a);ok(a,'inverse');for(let i=p-2;i;i>>=1,a=a*a%p)if(i&1)b=b*a%p;return b;};
 for(let g=1;g<p;g++)for(let K=1;K<p;K++)for(let C=0;C<p;C++){
  const q=[[1,0],[1,g],[K,C],[K,m(C-g)]].map(([a,b])=>{
   const c=m(b*inv(a));
   return kap===0?String(m(-c)):[m(2*c),m(c*c+4*kap**3*inv(27*a*a))].join(',');
  });
  branchChecks++;
  if(!q.some((x,i)=>q.every((y,j)=>i===j||y!==x))){
   ok((K===p-1&&C===0)||(K===1&&C===g),'all branches paired forces native signed alias');
   forcedAlias++;
  }
 }
}
console.log(JSON.stringify({t:11339,reports,branchChecks,forcedAlias}));

