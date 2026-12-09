// Low-height exact check of the provenance and the linear collision estimates.
// The theorem, not this finite check, supplies the growing many-prime pair of stars.
const f=x=>x*x*x, mod=(x,p)=>((x%p)+p)%p;
const a11=[1,2,3,5], sg=[1,-1,-1,1];
const score=([a,y])=>f(a)-f(y), level=E=>score(E)-score(E.slice(2));
const reflect=([a,y,A,Y])=>[-y,-a,A,Y];
const prod=(xs,p)=>xs.reduce((x,y)=>x*mod(y,p)%p,1);
const pow=(x,e,p)=>{let r=1;x=mod(x,p);while(e){if(e&1)r=r*x%p;e>>=1;x=x*x%p;}return r;};
function check(ok,msg){if(!ok)throw Error(msg);}
function phase(E,F,p){
 const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V;
 const D=prod([a-b-A+B,y-v-Y+V],p), N=mod((b-a)*(v-y)-(B-A)*(V-Y),p);
 const T=mod(f(a)-f(A)-f(b)+f(B),p), I=prod([level(E),j-r,k,s,k-s,j*k-r*s],p);
 check(D,'dead crossed denominator');
 return [T*N%p*pow(D,p-2,p)%p,I];
}
let old=0;
for(let k=0;k<1000;k++){
 const E=a11.map((x,i)=>x+11*(1+((k+17)*(k+i+7)*(i+1))%210));
 const R=a11.map((x,i)=>x+11*(1+((k+33)*(k+i+4)*(i+3))%227));
 check(level(reflect(R))===level(R)&&score(reflect(R))===score(R),'exact reflection changed scores');
 check(phase(E,reflect(R),11).join()==='9,4','old live phase not constant');
 old++;
}
// At fixed exact native C mod q, one prescribed linear form leaves O(q^2) native tuples.
const forms=[];
for(let i=0;i<4;i++)forms.push([i,-1,0]);
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(const eps of [-1,1])forms.push([i,j,eps]);
const lin=(E,[i,j,e])=>E[i]+(j<0?0:e*E[j]);
const projected=[];
for(const q of [5,7,11,13,17,23]){
 const count=forms.map(()=>new Uint32Array(q*q));
 for(let a=0;a<q;a++)for(let y=0;y<q;y++)for(let A=0;A<q;A++)for(let Y=0;Y<q;Y++){
  const E=[a,y,A,Y], c=mod(level(E),q);
  for(let k=0;k<forms.length;k++)count[k][q*c+mod(lin(E,forms[k]),q)]++;
 }
 const max=Math.max(...count.map(x=>Math.max(...x)));
 check(max<=3*q*q,'linear projection overran C-level bound');
 projected.push([q,max]);
}
// Exact real-row merge accounting for the mixed p,q congruence L2 comparison.
const summaries=[];
for(const [p,q] of [[5,7],[17,13],[29,23]]){
 const d=p*q,B=171,H=new Map(),M=forms.map(()=>new Map());
 const lists=a11.map(r=>Array.from({length:Math.floor((B-r)/11)+1},(_,k)=>r+11*k));
 for(const a of lists[0])for(const y of lists[1])for(const A of lists[2])for(const Y of lists[3]){
  const E=[a,y,A,Y],C=level(E),pk=[C,...E.map(x=>mod(x,p))].join(),dk=[C,...E.map(x=>mod(x,d))].join();
  H.set(dk,(H.get(dk)||0)+1);
  for(const [i,S] of M.entries()){
   const k=pk+','+mod(lin(E,forms[i]),q);S.set(k,(S.get(k)||0)+1);
  }
 }
 const energy=S=>[...S.values()].reduce((t,x)=>t+x*x,0), orig=energy(H), max=Math.max(...M.map(energy));
 check(max<=3*q*q*orig,'lift projection Cauchy ledger');
 summaries.push([p,q,orig,max]);
}
console.log(JSON.stringify({old,linearForms:forms.length,projected,summaries}));
