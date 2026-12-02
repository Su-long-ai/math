// node experiments/support_two_colour_trace.js
"use strict";
function test(){
 const X=[93,82,45,32],Y=[63,16,39,20],p=17,q=59,n=8,mod=(a,p)=>(a%p+p)%p,D=new Map,inc=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);for(const x of X)for(const y of Y)if(x!==y)inc(D,x**3-y**3);
 const vs=[...D.keys()],h=(l)=>{const out=Array(l).fill(0);for(const v of vs)out[mod(v,l)]+=D.get(v);return out.map(z=>Math.max(z,Math.ceil(n*n/l)))},H=h(p),J=h(q),gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b),L=H.reduce(lcm),K=J.reduce(lcm),scale=L*L*K*K;
 // All entries below are integers in common units L²K².
 let direct=0,directOff=0,hs=0;for(const a of vs){hs+=D.get(a)**2*(L/H[mod(a,p)])*(K/J[mod(a,q)])*L*K;for(const b of vs)for(const c of vs){const e=b+c-a;if(!D.has(e)||mod(a-b,p)||mod(a-c,q))continue;const g=mod(a,p),h=mod(c,p),s=mod(a,q),z=mod(b,q),w=D.get(a)*D.get(b)*D.get(c)*D.get(e)*(L/H[g])*(L/H[h])*(K/J[s])*(K/J[z]);
 direct+=w;if(g!==h&&s!==z)directOff+=w;}}
 // Fourier-coefficient form of the OTHER axis: pairs a,c at same q-row.
 const G=new Map;for(const a of vs)for(const c of vs){if(mod(a-c,q))continue;const g=mod(a,p),h=mod(c,p),s=mod(a,q),u=a-c,key=[g,h,u].join(',');if(!G.has(key))G.set(key,new Map);inc(G.get(key),s,D.get(a)*D.get(c)*(K/J[s]));}
 let trace=0,off=0;for(const [key,z] of G){const [g,h]=key.split(',').map(Number),v=[...z.values()],sum=v.reduce((a,b)=>a+b,0),sq=v.reduce((a,b)=>a+b*b,0),w=(L/H[g])*(L/H[h]);trace+=w*sum*sum;if(g!==h)off+=w*(sum*sum-sq);}
 if(trace!==direct||off!==directOff||off<=0||trace>hs||![trace,hs,off,scale].every(Number.isSafeInteger))throw Error("two-colour exact integer trace failed");
 return {p,q,distinct_chord_scores:vs.length,common_denominator:scale,full_trace_numerator:trace,offdiagonal_numerator:off,HS2_numerator:hs};
}
if(typeof module!=="undefined"&&require.main===module)console.log(test());