/* Real-q star constant terms, exceptional breaks, and true private samples. */
const q=107,N=18,A=Array.from({length:N},(_,i)=>i+1),B=A.map(x=>x**3),off=[3,11],arr=Array.from({length:N},(_,i)=>i);
const mod=x=>(x%q+q)%q,check=(v,m)=>{if(!v)throw Error(m)},add=(m,k,v)=>m.set(k,(m.get(k)??0)+v);
const pow=(x,k)=>{let y=1;for(;k;k>>=1,x=x*x%q)if(k&1)y=y*x%q;return y};
const ker=(a,b)=>{let y=1;for(const K of off){let c=mod(a-b+K),d=mod(a-b-K);if(!c||!d)return 0;y=y*c*pow(d,q-2)%q}return pow(y,(q-1)/2)===1?1:-1};
const K=Array.from({length:q},(_,a)=>B.map(b=>ker(a,b))),X=K.slice(0,7);
check(new Set(B.map(mod)).size===N,'actual q-injective');
const R=off.flatMap(k=>[mod(k),mod(-k)]),D=new Set(R.flatMap(a=>R.map(b=>mod(a-b))));
function inspect(vals,act) {
 const seen=new Map(), terms=vals.flatMap((v,i)=>act[i]?[[v,i<2?1:-1]]:[]);
 for(const [v,a] of terms)for(const H of off){let x=mod(v-H),y=mod(v+H);add(seen,x,a);add(seen,y,-a);}
 const bad=[...seen.values()].every(e=>e%2===0);
 if(bad)for(let i=0;i<terms.length;i++)check(terms.some(([w],j)=>j!==i&&D.has(mod(terms[i][0]-w))),'no isolated active shift in a bad block');
 return bad;
}
const F2=new Map();for(const a of B)for(const b of B)add(F2,a+b,1);
const E4=new Map(),E2=new Map();for(const [a,x] of F2)for(const [b,y] of F2)add(E4,a-b,x*y);
for(const a of B)for(const b of B)add(E2,a-b,1);
let w0=0,w4=0,g2=0,cases=[0,0,0,0];
for(const a of arr)for(const b of arr)for(const c of arr)for(const d of arr){
 const g=[B[a],B[b],B[c],B[d]],L=g[0]+g[1]-g[2]-g[3];
 if(inspect(g,[1,1,1,1])){cases[0]++;if(!L)cases[1]++;}
 if(inspect(g,[1,0,1,0])){cases[2]++;if(!L)cases[3]++;}
 let cc=0,c2sub=0,c1sub=0;for(let i=0;i<q;i++){let k=K[i],v=k[a]*k[b]*k[c]*k[d];cc+=v;if(i<7){c2sub+=v;c1sub+=k[a]*k[c];}}
 if(!L)w0+=cc;
 w4+=(E4.get(-L)??0)*cc;
 g2+=(E2.get(-L)??0)*c2sub*c1sub;
}
let v0=0,v4=0,v2=0;
for(const k of K){const h=new Map();for(const i of arr)for(const j of arr)add(h,B[i]+B[j],k[i]*k[j]);for(const [a,m] of h){v0+=m*m;for(const [b,n] of h)v4+=(E4.get(b-a)??0)*m*n;}}
for(const x of X)for(const y of X){
 const h=new Map();for(const i of arr)for(const j of arr)add(h,B[i]+B[j],x[i]*y[i]*x[j]);for(const [a,m] of h)for(const [b,n] of h)v2+=(E2.get(b-a)??0)*m*n;
}
check(w0===v0&&w4===v4&&g2===v2,'actual constant terms by independent polynomial convolution');
const obs=new Map(),phys=[];
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++)for(let l=k+1;l<N;l++){
 const plus=[A[i],A[j],A[k],A[l]],t=B[i]+B[j]+B[k]+B[l];if(!obs.has(t))obs.set(t,[]);
 for(const minus of obs.get(t))if(new Set([...plus,...minus]).size===8&&phys.length<3)phys.push({plus,minus,t,phase:minus.reduce((p,y)=>p*ker(B[i],y**3),1)});
 obs.get(t).push(plus);
}
check(phys.length>0,'genuine all-private original octets at literal exact equal levels');
console.log(JSON.stringify({q,N,cases,w0,w4,g2,phys}));