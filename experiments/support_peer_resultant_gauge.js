// node experiments/support_peer_resultant_gauge.js
"use strict";
function checkGauge(){
const p=89,q=5,t=7209,P=x=>x**3, mod=(x,m)=>(x%m+m)%m,sc=(x,m)=>Math.min(mod(x,m),mod(-x,m)),
chi=x=>[0,1,-1,-1,1][mod(x,q)];
const es=[[49,37,83,80],[25,37,67,70],[25,8,22,14],[49,8,58,44]],S=[...new Set(es.flat())];
const assert=(x,s)=>{if(!x)throw Error(s)};
assert(S.length===12 && new Set(S.map(x=>mod(P(x),p))).size===12,"twelve real separated roots");
const Ng=new Map;for(const x of S)for(const y of S)if(x!==y){const g=mod(P(x)-P(y),p);Ng.set(g,(Ng.get(g)||0)+1);}
let sl=new Map,sr=new Map,cols=[],rho=[],wv=[],sig=[],ks=[],js=[],weights=[];
const set=(m,k,v)=>{if(m.has(k))assert(m.get(k)===v,"vertex unitary well-defined");m.set(k,v);};
for(let i=0;i<4;i++){const [x,y,c,d]=es[i],g=mod(P(x)-P(y),p),r=mod(P(x)-P(c),p),K=(x-y)*(x-c)*(d-y)*(d-c),J=(x-y)*(d-c);
assert(P(x)-P(y)-P(c)+P(d)===t,"native D=t");
assert(mod((P(x)-P(y))*(P(x)-P(c)),p)!==0,"unit native and cross row");cols.push(sc(g,p),sc(r,p));
let l=x+":"+mod(c,q),v=y+":"+mod(d,q),L=chi(x-c),R=chi(d-y);
set(sl,l,L);set(sr,v,R);assert(L!==0&&R!==0&&chi(K)===L*chi(J)*R,"exact signed gauge");
let N=Ng.get(g),coef=(x%7-3)*(y%11-5)+(c%5-1)*(d%3+1);
assert(N>0&&coef!==0,"nonzero physical coefficient and true original row");
assert(coef*chi(K)/N===L*(coef*chi(J)/N)*R,"row-weighted actual coefficients");
wv.push(coef*chi(K)/N);weights.push(N);ks.push(K);js.push(J);rho.push(r);sig.push(L*R);}
assert(sl.size===2&&sr.size===2&&new Set(cols).size===8,"clone cycle and rainbow");
assert(new Set(sig).size===2 && sig.reduce((a,b)=>a*b,1)===1,"nonconstant but cycle-trivial");
return {p,q,t,original_row_sizes:weights,transverse_rows:rho,peer_K:ks,native_gap_product:js,character_quotient:sig};
}
if(typeof module!=="undefined"&&require.main===module)console.log(checkGauge());