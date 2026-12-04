// Exact integer and modular regressions for two-row secants and locked basepoints.
const ok=(b,s)=>{if(!b)throw Error(s);},fr=(r,k)=>{const [a,v,b,u]=r,d=a+v-b-u,Q=a*a+v*v-b*b-u*u,t=a**3+v**3-b**3-u**3+k*d;return {a,v,b,u,d,Q,t};};
const privacy=(xs,p,k)=>[xs,xs.map(x=>x**3+k*x)].every(v=>v.every((x,i)=>x%p&&v.every((y,j)=>i===j||((x-y)%p&&(x+y)%p))));
const X=[[4,45,7,43],[6,118,61,112]],E=X.map(r=>fr(r,0)),D=E[0].Q*E[1].d-E[1].Q*E[0].d,C=E[0].d*E[1].d*(E[0].d-E[1].d);ok(D===-9312&&C===2352,'true secant');const ls=[7,12,13,15,17,20,21,23],qs=[149,197,443,541,71,131,167,311];
let N=1n;for(let i=0;i<ls.length;i++){let p=qs[i],l=ls[i];ok(privacy(X.flat(),p,0)&&C%p&&(D+l*C)%p===0,'same records and witnesses');N*=BigInt(p);}
ok(N>2n*16n*118n**6n,'fixture determinant budget');let g=(a,b)=>b?g(b,a%b):Math.abs(a);ok(D/g(D,C)===-194&&C/g(D,C)===49,'reconstruction true fraction');
const R=[[3,4,2,12],[32,45,7,54]],k=1403,q=23,T=R.map(r=>fr(r,k));ok(privacy(R.flat(),q,k)&&T[0].t===-11466&&T[0].t===T[1].t,'genuine distinct locked point');
ok(T[0].d-T[1].d===-23&&T[0].Q-T[1].Q===-207,'not equal exact coordinates');const mod=(x,p)=>(x%p+p)%p;let sols=[];let trec=T[1],a=trec.a;
for(let v=0;v<q;v++)for(let b=0;b<q;b++)for(let u=0;u<q;u++){
 const l=fr([a,v,b,u],k);if([l.d-T[0].d,l.Q-T[0].Q,l.t-T[0].t].every(x=>x%q===0))sols.push([v,b,u]);}
ok(sols.length===2&&sols.every(([v,b,u])=>v===mod(trec.v,q)&&[b,u].sort((x,y)=>x-y).join(',')===[trec.b,trec.u].map(x=>mod(x,q)).sort((x,y)=>x-y).join(',')),'three-root residue receiver');
let cross=0;for(let a=1;a<12;a++)for(let v=1;v<12;v++)for(let b=1;b<12;b++)for(let u=1;u<12;u++)for(let k of [0,-3,1403]){const {d,Q,t}=fr([a,v,b,u],k),Ka=Q+d*d-2*a*d,Kv=Q+d*d-2*v*d;ok(Ka===2*(v-b)*(v-u)&&Kv===2*(a-b)*(a-u),'cross factors');ok(3*Ka*Kv===3*Q*Q+d**4+4*k*d*d-4*t*d,'cross product moment incidence');cross++;}
console.log(JSON.stringify({same_t:E[0].t,actual_secant:[-194,49],fixed_projections:ls,own_secant_primes:qs,modulus:N.toString(),real_basepoint:[k,q,T[0].t],basepoint_residue_completions:sols,peer_product_checks:cross}));
