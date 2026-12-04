
const fixtures=[
 {x:[2,3,4,30],y:[29,13,1,8],base:[39,32,27,26],t:15255,p:113},
 {x:[9,17,6,20],y:[5,12,14,21],base:[19,22,7,10],t:7120,p:89},
 {x:[15,34,21,32],y:[36,27,14,25],base:[29,9,65,67],t:-293517,p:1553}];
function field(p,kappa){
 const m=x=>((x%p)+p)%p;
 function pow(a,e){let x=1;for(a=m(a);e;e>>=1,a=m(a*a))if(e&1)x=m(x*a);return x;}
 const inv=x=>m(x)?pow(x,p-2):0;
 const P=x=>m(x*x*x+kappa*x);
 const Q=(x,y)=>m(x*x+x*y+y*y+kappa);
 function parts([x,y],[z,w]){
  const d0=m((z-x)*Q(w,y)-(w-y)*Q(z,x)),
   d1=m((x-y)*Q(z,w)-(z-w)*Q(x,y)),d2=m(P(z)-P(x));
  return [d0,d1,d2];
 }
 function phi(c,e){const [d0,d1,d2]=parts(c,e);return d0?m(d1*d2*inv(d0)):0;}
 function hol(c,e,c1,e1){const a=phi(c,e),b=phi(c1,e1),c0=phi(c,c1),d0=phi(e,e1);return a*b*c0*d0?m(a*b*inv(m(c0*d0))):0;}
 return {m,P,Q,phi,hol,parts};
}
function real(c){
 const P=x=>x**3,A=[...c.x,...c.y,...c.base], S=A.map(P),
  [a0,a1,a2,a3]=c.base, d=([x,y])=>P(y)-P(x), h=P(a1)-P(a0), v=[0,h,c.t-P(a0)+P(a2),c.t-P(a0)+P(a3)];
 let es=[[0,2],[1,3],[0,3],[1,2]].map(([i,j])=>{
  for(let x of A)for(let y of A)if(P(y)-P(x)===v[j]-v[i])return[x,y];return null;
 });
 const {m,hol,phi,P:pf}=field(c.p,0), [e02,e13,e03,e12]=es,
      c02=[a0,a2],c13=[a1,a3],c03=[a0,a3],c12=[a1,a2],
      H=[hol(c02,e02,c13,e13),hol(c03,e03,c12,e12)];
 const roots=[...c.base,...es.flat()];
 return {p:c.p,t:c.t,H,es,physical:new Set(roots).size,rawResidue:new Set(roots.map(m)).size,scoreResidue:new Set(roots.map(pf)).size};
}
function assert(c, m){if(!c)throw Error(m||"assertion")}
const Aout=[];
for(const i of [0,2]){
 const u=fixtures[i], q=real(u), P=x=>x**3,A=[...u.x,...u.y,...u.base], S=A.map(P);
 const [a0,a1,a2,a3]=u.base, [e02,e13,e03,e12]=q.es, c02=[a0,a2],c13=[a1,a3],c03=[a0,a3],c12=[a1,a2],
 d=([a,b])=>P(b)-P(a), V=[0,P(a1)-P(a0),d(e02),d(e03)];
 assert(q.H.every(x=>x!==0&&x!==1),"both actual holonomies are nonprincipal");
 assert(q.rawResidue===12&&q.scoreResidue===12&&q.physical===12);
 assert(u.t%u.p===0&&q.es.every((e,j)=>d(e)-d([c02,c13,c03,c12][j])===u.t));
 let pools=q.es.map(e=>new Set(A.filter(x=>A.some(y=>Math.abs(P(x)-P(y))===Math.abs(d(e))))));
 assert(pools.every((w,j)=>[...w].every(x=>!u.base.includes(x))&&pools.slice(0,j).every(z=>[...w].every(x=>!z.has(x)))));
 for(const eps of [1,-1])for(let i=0;i<4;i++)for(const z of S){
  const b=V[i]-eps*z;assert(V.filter(v=>S.includes(eps*(v-b))).length<=2,"true full-support hole");
 }
 const {m,phi}=field(u.p,0);
 for(let [c,e,f,g] of [[c02,e02,c13,e13],[c03,e03,c12,e12]]){
  const W=phi(c,e),L=phi(f,g),R=m(phi(c,f)*phi(e,g));
  assert(W&&L&&R);
  for(let h=1;h<u.p;h++){
   let inv=1;while(m(inv*h)!==1)inv++;
   assert((m(W*L-h*R)===0)===(m(m(W*inv)*L-R)===0),"one-cell unit rescale");
  }
 }
 Aout.push(q);
}
let mx=0,checked=0;
for(let p of [7,11,17,19,29,41])for(let kappa of [0,-3,7]){
 const {m,P,parts}=field(p,kappa), by=Array.from({length:p},()=>[]);
 for(let z=0;z<p;z++)for(let w=0;w<p;w++){
  const G=m(P(z)-P(w));if(G)by[G].push([z,w]);
 }
 for(let G=1;G<p;G++)for(const c of by[G]){
  let b=0;
  for(const e of by[G]){if(parts(c,e).some(x=>x===0))b++;checked++;}
  assert(b<=24,"vertical Bezout budget is 6+9+9");
  mx=Math.max(mx,b);
 }
}
console.log(JSON.stringify({Aout,mx,checked}));
