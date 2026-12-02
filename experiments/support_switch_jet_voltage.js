// node experiments/support_switch_jet_voltage.js
"use strict";
function test(){const p=7,d=3,mod=x=>(x%p+p)%p;function prod(a,b){let z=Array(d+1).fill(0),h=z.slice();h[0]=1; for(let i=1;i<=d;i++){let t=z.map(()=>0);for(let k=0;k<=d;k++)for(let l=1;l+k<=d;l++)t[l+k]=mod(t[l+k]+h[k]*b[l]);h=t;for(let k=1;k<=d;k++)z[k]=mod(z[k]+a[i]*h[k]);}return z;}
const eq=(v,s)=>{if(!v)throw Error(s)},one=[0,1,0,0],G=[];for(let i=1;i<p;i++)for(let j=0;j<p;j++)for(let k=0;k<p;k++)G.push([0,i,j,k]);const inv=a=>G.find(b=>prod(a,b).join()===one.join());const gs=[[0,2,1,3],[0,4,3,5],[0,1,2,1],[0,5,6,2]],fold=(s,a)=>prod(a,s);
eq(G.length===(p-1)*p**(d-1),"jet cardinality");const ab=prod(gs[0],gs[1]),ba=prod(gs[1],gs[0]);eq(ab.join()!==ba.join(),"noncommuting fixture");for(const a of gs)eq(prod(inv(a),a).join()===one.join(),"bidirectional transported germ");
const g=gs.slice(0,3).reduce(fold,one);const idloop=[...gs.slice(0,3),inv(g)],badloop=gs;
for(const s of G){eq(idloop.reduce(fold,s).join()===s.join(),"identity lift closes at all starts");eq(badloop.reduce(fold,s).join()!==s.join(),"nonidentity fixes no start in regular cover");}
let smooth=0,s=0;for(let al=2;al<p;al++)for(let L=0;L<p;L++){const slopes=[0,1,L,mod(L+al)];if(new Set(slopes).size<4)continue;const A1=mod(2*al*L+al*al-1),A2=mod(3*al*L*L+3*al*al*L+al**3-1);
for(let W=0;W<p;W++)for(let D=1;D<p;D++)if(!mod(A2*D*D+3*A1*W*D+3*(al-1)*(W*W+1))){
 const G1=mod(3*A1*D+6*(al-1)*W),G2=mod(2*A2*D+3*A1*W);eq(G1||G2,"actual switch smooth");const dif=slopes.map(e=>mod(G2-e*G1));eq(dif.filter(x=>!x).length<=1,"at most one critical endpoint");eq((dif[0]&&dif[1])||(dif[2]&&dif[3]),"some native endpoint pair invertible");smooth++;if(dif.some(x=>!x))s++;}}
 eq(smooth>0&&s>0,"nontrivial conic test");return{p,order:d,regular_group_size:G.length,smooth_conic_records:smooth,one_critical_endpoint:s,noncommuting_composites:[ab,ba]};}
if(typeof module!=="undefined"&&require.main===module)console.log(test());