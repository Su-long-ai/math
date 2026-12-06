// Run: node experiments/check_support_native_third_digit_matching.js
function check(x,m){if(!x)throw Error(m);}
function mod(x,d){return (x%d+d)%d;}
const D=11*23,L=67,fac=[11,23],M=D*(L+1),target=1;
const root=new Array(D);
for(let x=0;x<D;x++){const t=x**3%D;check(root[t]===undefined,"native cube bijection");root[t]=x;}
const a2=new Map(),a3=new Map(),raw=[];
let coll2=0,coll3=0;
for(let x=1;x<D;x++){
 const y=root[mod(target-x**3,D)];
 if(x>=y||!fac.every(p=>x%p&&y%p&&(x-y)%p&&(x+y)%p))continue;
 raw.push([x,y]);
 const L2=new Map(),L3=new Map();
 for(let i=1;i<=L;i++)for(let j=1;j<=L;j++){
  const X=x+i*D,Y=y+j*D,S=X**3+Y**3;
  check(S%D===target,"true old score");
  const a=S%(D**2),b=S%(D**3);
  if(!L2.has(a))L2.set(a,[X,Y,0]);
  if(!L3.has(b))L3.set(b,[X,Y,0]);
  L2.get(a)[2]++;L3.get(b)[2]++;
 }
 for(const [map,loc] of [[a2,L2],[a3,L3]])for(const [key,[X,Y,c]] of loc){
  if(!map.has(key))map.set(key,[]);
  map.get(key).push([X,Y]);
  if(map===a2)coll2+=c*c;else coll3+=c*c;
 }
}
const max=a=>[...a.entries()].reduce((x,y)=>x[1].length>=y[1].length?x:y);
function pick(a,N){
 const [s,v]=max(a),seen=new Set(),out=[];
 for(const [x,y] of v){
  const u=[x,y].flatMap(w=>[mod(w,D),mod(-w,D)]);
  if(u.some(t=>seen.has(t)))continue;
  u.forEach(t=>seen.add(t));out.push([x,y]);
 }
 check(new Set(out.flat()).size===2*out.length,"genuine positive private matching");
 check(out.every(([x,y])=>0<x&&x<M&&0<y&&y<M&&(x**3+y**3)%N===s),"all true scores share entire stated modulus");
 return [out.length,s];
}
const p2=pick(a2,D**2),p3=pick(a3,D**3);
check(p2[0]>=Math.floor(D/12)&&p3[0]>=Math.floor(L*L/(3*D)),"actual substantial same-carry bins");
console.log({D,L,states:raw.length,coll2,coll3,sharedD2:p2,sharedD3:p3});

// Two raw-private pools and TWO prescribed consecutive first carries.
// Within each chosen pool, all accepted values also have the same second carry.
const V=[],checked=new Set();
for(const [x,y] of raw){
 const marks=[x,y,mod(-x,D),mod(-y,D)];
 if(marks.some(w=>checked.has(w)))continue;
 marks.forEach(w=>checked.add(w));V.push([x,y]);
}
function targeted(pool,first){
 const u=new Map();
 for(const [x,y] of pool){
  const seen=new Map();
  for(let i=1;i<=L;i++)for(let j=1;j<=L;j++){
   const X=x+i*D,Y=y+j*D,S=X**3+Y**3;
   if((S-target)/D%D!==first)continue;
   const c=S%(D**3);
   if(!seen.has(c))seen.set(c,[X,Y]);
  }
  for(const [k,p] of seen){if(!u.has(k))u.set(k,[]);u.get(k).push(p);}
 }
 return max(u);
}
const [S0,A0]=targeted(V.filter((x,i)=>i%2===0),0),[S1,A1]=targeted(V.filter((x,i)=>i%2===1),1);
check(A0.length>=5&&A1.length>=5,"two nontrivial raw-private common third-digit cohorts");
for(const x of A0)for(const y of A1){
 const t=y[0]**3+y[1]**3-x[0]**3-x[1]**3;
 check(mod(t,D**3)===mod(S1-S0,D**3)&&fac.every(p=>t%p===0&&t%(p*p)!==0),"genuine actual ordinary valuation one, common modular but not necessarily exact lag");
}
console.log({twoPrescribedFirstCarries:[[S0,A0.length],[S1,A1.length]]});
