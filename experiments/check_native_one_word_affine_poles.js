// Exact primitive rational-function pole checks, and actual nonzero H ranks with no I input.
// node experiments/check_native_one_word_affine_poles.js ; examples do not prove the theorem.
function check(p,c,n,rows){
 const m=x=>(x%p+p)%p,iv=Array(p).fill(0);for(let i=1;i<p;i++){let j=1;while(i*j%p!==1)j++;iv[i]=j;}
 const f=x=>x**3+c*x, gap=(a,y,b,v)=>({B:m(b-a),u:m(v-y),j:m(a-y),k:m(b-v),g:m(f(b)-f(a)),t:f(a)-f(y)-f(b)+f(v)});
 const X=rows.map(z=>gap(...z)),t=X[0].t;if(!t||t%p||X.some(x=>x.t!==t))throw Error('not a genuine native lag');
 const vals=new Map();for(let v=0;v<n;v++){if(!vals.has(f(v)))vals.set(f(v),[]);vals.get(f(v)).push(v);}
 function rank(mat){if(!mat.length)return 0;let a=mat.map(v=>v.map(m)),r=0;for(let j=0;j<a[0].length&&r<a.length;j++){let k=r;while(k<a.length&&!a[k][j])k++;if(k===a.length)continue;[a[r],a[k]]=[a[k],a[r]];let d=iv[a[r][j]];for(let h=0;h<a[0].length;h++)a[r][h]=m(a[r][h]*d);for(let i=0;i<a.length;i++)if(i!==r){let u=a[i][j];for(let h=0;h<a[0].length;h++)a[i][h]=m(a[i][h]-u*a[r][h]);}r++;}return r;}
 let mat=[],edge=0,zero=0,checks=0;for(let a=0;a<n;a++)for(let y=0;y<n;y++)for(let b=0;b<n;b++)for(let v of vals.get(t-f(a)+f(y)+f(b))||[]){
 const Y=gap(a,y,b,v);if(!Y.B||!Y.u||new Set([a,y,b,v]).size<4)continue;let h=[];
 for(const x of X){let den=m((Y.B-x.B)*(Y.u-x.u)),T=m(Y.g-x.g),num=m(x.B*x.u-Y.B*Y.u);
 if(!den||!T){h.push(0);continue;}edge++;let val=m(num*T*iv[den]);h.push(val);if(!val){
 zero++;if(!m(x.j*x.k-Y.B*Y.u))throw Error('two zero alternate raw factors');
 }}
 if(h.every(Boolean))mat.push([1,...h]);}
 // For a Mobius M, directly compare constant rows of the rational L with its pole criterion.
 // 1,2,3,-1, reciprocals and nondegenerate shifted maps, including the common-product case.
 for(const [h0,h1,h2,h3] of [[0,1,1,0],[0,3,2,0],[1,2,0,1],[1,0,0,1],[1,2,3,1],[2,1,1,2]]){
  let det=m(h0*h3-h1*h2);if(!det)continue;let consts=[];
  for(let B=1;B<p;B++){let den=m(h2*B+h3);if(!den)continue;let u=m((h0*B+h1)*iv[den]);if(!u)continue;
   let deriv=m(det*iv[den]*iv[den]),res=m(B*deriv+u),zs=new Set();
   for(let D=0;D<p;D++){let e=m(h2*D+h3);if(!e||D===B)continue;let w=m((h0*D+h1)*iv[e]),d=m((D-B)*(w-u));if(!d)continue;zs.add(m((B*u-D*w)*iv[d]));}
   if((zs.size===1)!==(res===0))throw Error('cancelled distinct poles');if(!res)consts.push(m(B*u));checks++;}
  if(consts.length>2&&new Set(consts).size!==1)throw Error('many constant rows without one product');
 }
 const affine=rank(mat)-1;if(affine<3||!zero||!checks)throw Error(JSON.stringify({p,t,affine,zero,checks,complete:mat.length}));
 return {p,c,t,liveEdges:edge,zero,completeNonzeroColumns:mat.length,affineDimensionOnSixRealRows:affine,mobiusChecks:checks};
}
const out=[check(61,0,56,[[40,1,47,36],[36,50,2,44],[9,26,25,34],[43,42,11,14],[4,33,23,38],[26,20,14,0]]),check(59,1,54,[[21,30,7,34],[28,15,20,22],[18,1,13,26],[33,27,22,25],[28,9,1,0],[17,15,2,27]]),check(67,-1,60,[[42,25,37,6],[29,22,18,5],[59,58,14,8],[27,49,35,53],[40,9,39,16],[12,6,32,34]])];if(typeof console!=='undefined')console.log(JSON.stringify(out));out;