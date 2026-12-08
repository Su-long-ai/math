// True cubic return data and an abelian voltage lift. Run in Node or V8.
const f=x=>x**3,mod=(x,p)=>(x%p+p)%p,G=F=>f(F[0])-f(F[1]),C=F=>G(F)-f(F[2])+f(F[3]);
const check=(v,m)=>{if(!v)throw Error(m);};
function inv(a,p){a=mod(a,p);for(let i=1;i<p;i++)if((a*i)%p===1)return i;throw Error('not a unit');}
function native(E,F,p){
 const [x,y,X,Y]=E,[u,v,U,V]=F,j=x-y,k=X-Y,r=u-v,s=U-V,D=x-X+U-u,D_2=y-Y+V-v;
 const H=mod(mod(f(x)-f(X)-f(u)+f(U),p)*mod((x-u)*inv(D,p)+(y-v)*inv(D_2,p)-1,p),p);
 let I=1;for(const a of [C(F),j-r,k,s,k-s,j*k-r*s])I=mod(I*mod(a,p),p);
 check(H!==0&&I!==0,'not a literal live native chart');return {H,I};
}
const fixtures=[
 {p:1811,q:1,S:-39312,voltage:0,
  E:[[17,71,129,135],[22,79,41,80]],
  F:[[4,12,58,54],[24,10,42,28],[24,1,62,57],[4,9,114,113]]},
 {p:11,q:2,S:126,voltage:681912,
  E:[[13,36,52,57],[1,40,30,45]],
  F:[[19,20,4,11],[83,38,85,46],[83,90,5,54],[19,6,21,14]]}
];
function baseCycle(R){
 const E=[R.E[0],R.E[0],R.E[1],R.E[1]], K=[0,0,1,1];
 for(let i=0;i<4;i++){
  check(C(E[i])===R.S&&C(R.F[i])===R.S&&G(E[i])!==G(R.F[i])&&mod(G(E[i])-G(R.F[i]),R.p*R.q)===0,'not a true matched edge');
  check(new Set(E[i].concat(R.F[i])).size===8,'not a real private octet');
 }
 check(R.F[0][0]===R.F[3][0]&&R.F[1][0]===R.F[2][0]&&R.F[0][0]!==R.F[1][0],'wrong real head incidence');
 check(new Set(R.F.map(F=>mod(f(F[1]),R.p))).size===4&&new Set(R.F.map(G)).size===4,'colour or true score repeat');
 return R.F.map((F,i)=>({E:E[i],F,K:K[i],mate:F[1]}));
}
const sig=[1,-1,1,-1],st={actualEdges:0,totalStarts:0,closedStarts:0,fixtures:[]};
function lift(w,mode,powered,units){
 const expected=mode.map((m,j)=>mod(w.reduce((v,x,i)=>v+sig[i]*powered(x,j),0),m));
 let U=1;
 if(units)for(let i=0;i<w.length;i++)U=mod(U*(sig[i]===1?units[1](w[i]):inv(units[1](w[i]),units[0])),units[0]);
 const closed=expected.every(z=>z===0)&&U===1;
 function step(axis,u,i){const m=mode[axis], b=mod(powered(w[i],axis),m);return mod(u+sig[i]*b,m);}
 const walk=(axes,startUnit)=>{
  let s=axes.slice(),u=startUnit;
  for(let i=0;i<4;i++){
   s=s.map((z,j)=>step(j,z,i));
   if(units){const v=units[1](w[i]);u=mod(u*(sig[i]===1?v:inv(v,units[0])),units[0]);}
  }
  const c=s.every((z,j)=>z===axes[j])&&u===startUnit;
  check(c===closed,'sheet dependence or incorrect alternating sign');
  st.totalStarts++;st.closedStarts+=+c;
 };
 function all(j,a){
  if(j<mode.length){for(let x=0;x<mode[j];x++)all(j+1,a.concat(x));return;}
  if(units)for(let u=1;u<units[0];u++)walk(a,u);else walk(a,1);
 }
 all(0,[]);
 return {mode:mode.slice(),congruences:expected,product:U,closed};
}
for(const R of fixtures){
 const w=baseCycle(R);st.actualEdges+=w.length;
 const V=w.reduce((s,e,i)=>s+sig[i]*f(e.mate),0);
 check(V===R.voltage,'bad true integer voltage');
 const out=[];
 out.push(lift(w,[R.p===1811?17:13],e=>f(e.mate),null));
 out.push(lift(w,[5,7,13],(e,k)=>[e.mate,e.mate**2,e.mate**3][k],null));
 if(R.p===1811){
  w.forEach(e=>{e.units=native(e.E,e.F,R.p);});
  out.push(lift(w,[R.p],e=>e.units.H,null));
  out.push(lift(w,[17],e=>f(e.mate),[R.p,e=>e.units.I]));
 }
 st.fixtures.push({p:R.p,q:R.q,S:R.S,V,results:out});
}
check(st.closedStarts>0&&st.closedStarts<st.totalStarts,'expected both closure and rejection');

const W=baseCycle(fixtures[0]), marks=W.map(e=>[f(e.mate),e.F[0],0]);
function mul(a,b,q) {
 const zz=[a[0]+b[0],a[1]+b[1],a[2]+b[2]+a[0]*b[1]-a[1]*b[0]];
 return q?zz.map(x=>mod(x,q)):zz;
}
const word=(identity,q,reverse=false)=>{
 let g=identity.slice();
 for(let i=0;i<4;i++){
  const ii=reverse?3-i:i; g=mul(g,marks[ii].map(v=>v*(reverse?-sig[ii]:sig[ii])),q);
 }return g;
};
const heis=word([0,0,0],0);
check(heis[0]===0&&heis[1]===0&&heis[2]!==0,'expected a real area not detected by additive balances');
const direct=marks.reduce((v,a,i)=>v+marks.slice(i+1).reduce((w,b,r)=>w+sig[i]*sig[i+1+r]*(a[0]*b[1]-a[1]*b[0]),0),0);
check(direct===heis[2]&&word([0,0,0],0,true)[2]===-direct,'wrong ordered area or inverse');
st.heisenberg={exact:heis,checked:0,moduli:[]};
for(const q of [5,7,11,13,17,19]){
 let retained=0;
 for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++){
  const x=[a,b,c], y=word(x,q);
  const closed=y.every((z,i)=>z===x[i]);
  check(closed===(mod(direct,q)===0),'nonabelian sheet condition is wrong');
  retained+=+closed;st.heisenberg.checked++;
 }
 st.heisenberg.moduli.push([q,retained]);
}
if(typeof console!=='undefined')console.log(JSON.stringify(st));st;
