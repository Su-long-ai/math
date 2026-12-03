/* Fixed-source graph voltage plus additive second Laurent coefficient.
 * node experiments/support_c08_double_additive_graph_ports.js */
function trial(){
 const ok=(a,b)=>{if(!a)throw Error(b);};
 function bank(p,k) {
  const md=x=>(x%p+p)%p, mm=(...a)=>a.reduce((d,x)=>md(d*x),1);
  const i=Array(p).fill(0);i[1]=1;
  for(let a=2;a<p;a++)i[a]=md(-Math.floor(p/a)*i[p%a]);
  const dv=(a,b)=>{b=md(b);if(!b)throw Error("nonunit");return mm(a,i[b]);};
  const f=x=>md(x**3+k*x),Q=(x,y)=>md(x*x+x*y+y*y+k);
  function edge(x,y,a,v) {
   const j=md(x-y),q=md(a-v),h=md(j-q),r=md(a-x),G=md(f(x)-f(y)),D=md(f(a)-f(v)),t=md(G-D);
   if(!(j&&q&&h&&r&&t))return null;
   const W=dv(mm(r,t),h),X=dv(mm(r,r+h,j+q,t,t),mm(9,h,h,h));
   const L=dv(y-x,r),alpha=dv(v-y,r),U=dv(md((L+alpha)**2-L*L-1),alpha-1),T=dv(W,3);
   ok(X===mm(1-U,T,T),"literal logarithm of the true graph branch");
   const n=mm(f(a)-f(x),md(mm(j,j,Q(a,v))-mm(G,q))), d=mm(j,G,md(mm(a-x,Q(v,y))-mm(v-y,Q(a,x))));
   return {W,X,U,T,theta:d?dv(n,d):null};
  }
  return {md,mm,dv,f,edge};
 }
 const all=[];
 for(const [p,k,x,y,X,Y] of [[23,0,4,1,7,8],[83,1,7,2,13,8],[107,-5,7,4,6,1],[263,0,12,4,29,16],[1307,5,62,60,42,31]]){
  const b=bank(p,k),{md,edge}=b, sq=new Set(Array.from({length:p},(_,i)=>md(i*i)));
  ok(!sq.has(5)&&!sq.has(p-3),"native prime avoids both forbidden quadratic slopes");
  let single=new Map(),cross=new Map(),n=0,max1=0,max2=0;
  for(let a=0;a<p;a++)for(let v=0;v<p;v++){
    const u=edge(x,y,a,v),w=edge(X,Y,a,v);
    if(u){const lab=u.W*p+u.X,c=(single.get(lab)||0)+1;single.set(lab,c);max1=Math.max(c,max1);}
    if(u&&w){
      const lab=md(u.W-w.W)*p+md(u.X-w.X),c=(cross.get(lab)||0)+1;
      cross.set(lab,c);max2=Math.max(c,max2);n++;
    }
  }
  ok(n>0&&max1<=9&&max2<=60,"finite all-boundary true joint inverse");
  all.push({p,k,live:n,max1,max2,sameGap:x-y===X-Y,equalScore:b.f(x)-b.f(y)===b.f(X)-b.f(Y)});
 }
 // Exact equal-score / equal-gap source pairs on the field, no common component shortcut.
 const p0=83,B=bank(p0,0),a0=[10,4],b0=[79,73],counts=new Map();
 ok(a0[0]-a0[1]===b0[0]-b0[1]&&B.md(B.f(a0[0])-B.f(a0[1])-B.f(b0[0])+B.f(b0[1]))===0,
    "actual equal native score and gap case");
 for(let a=0;a<p0;a++)for(let v=0;v<p0;v++){
   const e=B.edge(...a0,a,v),f=B.edge(...b0,a,v);
   if(e&&f){const j=B.md(e.W-f.W)*p0+B.md(e.X-f.X);counts.set(j,(counts.get(j)||0)+1);}
 }
 const nativeEqualMax=Math.max(...counts.values());ok(nativeEqualMax<=60,"same-score edge fibre");
 // Real original p,t0 word, same (graph voltage, old one-character label), different X.
 const p=1307,z=bank(p,0), [r,s,u,v]=[[33,49,7,19],[50,75,58,59],[62,86,60,80],[110,112,42,136]];
 const f=([a,b,c,d])=>a**3+b**3-c**3-d**3;
 ok([r,s,u,v].every(x=>f(x)===146384)&&new Set([r,s,u,v].flat()).size===16,"literal original same-t0 fixture");
 const data=[r,s].map(A=>{
   const e=z.edge(A[0],A[2],u[0],u[2]),d=z.edge(A[0],A[3],v[0],v[2]);
   const revU=z.md(2-e.U),revT=z.md(-e.T),
         c2=z.md(revT+d.T),c5=z.md(-z.mm(revU,revT,revT)-z.mm(d.U,d.T,d.T)-2*z.mm(revT,d.T));
   ok(z.md(d.X-e.X)===z.md(c5+c2*c2),"logarithmic second graph coefficient additive after exact reversal");
   const opposite=z.edge(u[0],u[2],A[0],A[2]);
   ok(z.md(e.W+opposite.W)===0&&z.md(e.X+opposite.X)===0,"actual anti-symmetry for both additive port labels");
   return [z.md(d.W-e.W),z.dv(d.theta,e.theta),z.md(d.X-e.X)];
 });
 ok(data[0][0]===1144&&data[1][0]===1144&&data[0][1]===813&&data[1][1]===813&&data[0][2]!==data[1][2],
    "new additive label separates the physically identical old pair label");
 return {portFibres:all,nativeEqualMax,actualHalfLabelsWithX:data};
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)
 console.log(trial());
