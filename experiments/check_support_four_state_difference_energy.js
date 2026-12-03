// Literal four-state difference spectrum grouped by actual score occupancies; no external deps.
function run(){
 const ck=(b,m)=>{if(!b)throw Error(m)};let out=[];
 for(const [p,A] of [[37,[1,2,3,7,8,14,19,23,25]],[67,[1,2,3,4,5,6,8,10,12,16]]]){
 const m=x=>(x%p+p)%p,P=x=>m(x*x*x+2*x*x+5*x),V=x=>m(3*x*x+4*x),n=A.length;
 let pairs=Array.from({length:p},()=>[]),row=Array.from({length:p},()=>[]);for(let x of A)for(let y of A){pairs[m(P(x)+P(y))].push([x,y]);row[m(P(x)-P(y))].push([x,y])}
 const slices=Array.from({length:p},()=>new Map),st=[];for(let g=0;g<p;g++)for(let [x,y] of row[g])for(let [z,w] of row[g]){
 const C=m(P(x)+P(w)),a=m(V(x)+V(w)),b=m(V(y)+V(z)),k=a*p+b,wt=1/(n*n*row[g].length);ck(C===m(P(y)+P(z)),'score slice');
 const mm=slices[C];const old=mm.get(k)||{ct:0,wt:0};mm.set(k,{ct:old.ct+1,wt:old.wt+wt});st.push([C,a,b,wt])}
 const direct=new Float64Array(p*p),grp=new Float64Array(p*p);
 for(let [C,a,b,w] of st)for(let [D,c,d,v] of st){const tau=m(D-C),e=m((c-a)*(d-b));if(tau&&e)direct[tau*p+e]+=w*v}
 let minNonempty=Infinity,maxContrib=0,overlap=0;
 let buckets=new Map;
 for(let C=0;C<p;C++)for(let D=0;D<p;D++){if(C===D||!slices[C].size||!slices[D].size)continue;let tau=m(D-C),sl=new Float64Array(p),raw=new Float64Array(p);
 let sc=[...new Set(pairs[C].map(([x,y])=>m(V(x)+V(y))))],sd=[...new Set(pairs[D].map(([x,y])=>m(V(x)+V(y))))];
 for(let a of sc)for(let b of sc)for(let c of sd)for(let d of sd)raw[m((c-a)*(d-b))]++;
 for(let [s,k] of slices[C])for(let [r,l] of slices[D]){ck(k.ct<=36&&l.ct<=36,'three-code');
 const i=Math.floor(s/p),j=s%p,x=Math.floor(r/p),y=r%p;sl[m((x-i)*(y-j))]+=k.wt*l.wt}
 for(let e=1;e<p;e++){ck(sl[e]<=36*36/(n**4)*raw[e]+1e-10,'Cartesian envelope');grp[tau*p+e]+=sl[e]}
 let h=Math.floor(Math.log2(pairs[C].length)),j=Math.floor(Math.log2(pairs[D].length)),bn=h+':'+j+':'+tau;if(!buckets.has(bn))buckets.set(bn,[]);buckets.get(bn).push(sl);
 }
 for(let [bn,ss] of buckets){let q=bn.split(':').map(Number),h=q[0],j=q[1];let L=h=>pairs.filter(t=>t.length>0&&Math.floor(Math.log2(t.length))===h).length;ck(ss.length<=Math.min(L(h),L(j)),'shift multiplicity');
 for(let e=1;e<p;e++){let a=ss.reduce((t,sl)=>t+sl[e],0);let b=ss.reduce((t,sl)=>t+sl[e]*sl[e],0);ck(a*a<=Math.min(L(h),L(j))*b+1e-14,'same-shift Cauchy')}
 maxContrib=Math.max(maxContrib,ss.length);if(ss.length>1)overlap++;
 }
 let energy=0;for(let i=0;i<grp.length;i++){ck(Math.abs(grp[i]-direct[i])<1e-12,'exact four-state regrouping');energy+=grp[i]*grp[i]}
 ck(overlap>0&&energy>0,'nonvacuous');out.push({p,n,physicalStates:st.length,scoreSecond:pairs.reduce((t,x)=>t+x.length*x.length,0),sameShiftMultiplicity:maxContrib,energy:+energy.toFixed(9)});
 }return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(run());
