// Exact genuine high-rank rectangular examples: no floating point, arbitrary prime reassignment,
// simulated roots, or completion of missing entries. node experiments/check_paired_native_mixed_rank.js
const fixtures=[{"p":47,"n":22,"t":-1927,"rows":[[2,11,9,5],[2,9,11,5],[17,19,2,3],[17,2,19,3],[3,2,19,17],[3,19,2,17]],"cols":[[1,16,18,20],[1,18,16,20],[10,4,15,8],[10,15,4,8],[20,16,18,1],[20,18,16,1]],"dim":5},{"p":53,"n":24,"t":-4823,"rows":[[24,20,22,1],[24,22,20,1],[16,21,1,7],[16,1,21,7],[7,1,21,16],[7,21,1,16]],"cols":[[4,12,15,6],[4,15,12,6],[6,12,15,4],[6,15,12,4],[8,3,23,19],[8,23,3,19],[19,3,23,8]],"dim":6},{"p":59,"n":28,"t":3304,"rows":[[24,12,23,15],[24,23,12,15],[4,24,8,26],[4,8,24,26],[22,19,8,3],[22,8,19,3]],"cols":[[10,11,13,18],[10,13,11,18],[11,2,6,13],[11,6,2,13],[13,2,6,11],[13,6,2,11],[18,11,13,10]],"dim":6}];
const mod=(x,p)=>(x%p+p)%p;function pow(a,n,p){let s=1;for(;n;n=Math.floor(n/2),a=a*a%p)if(n%2)s=s*a%p;return s;}
const prime=n=>{if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true};
const facts=n=>{const f=[];for(let j=2;j*j<=n;j++)if(n%j===0){f.push(j);while(n%j===0)n/=j;}if(n>1)f.push(n);return f;};
function gen(p){let f=facts(p-1);for(let a=2;a<p;a++)if(f.every(q=>pow(a,(p-1)/q,p)!==1))return a;throw Error('gen');}
function rank(mat,p){if(!mat.length)return 0;let a=mat.map(row=>row.map(x=>mod(x,p))),r=0;for(let j=0;j<a[0].length&&r<a.length;j++){let i=r;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[r]]=[a[r],a[i]];let d=pow(a[r][j],p-2,p);for(let h=0;h<a[0].length;h++)a[r][h]=a[r][h]*d%p;for(let i=0;i<a.length;i++)if(i!==r){let u=a[i][j];for(let h=0;h<a[0].length;h++)a[i][h]=mod(a[i][h]-u*a[r][h],p);}r++;}return r;}
function check({p,n,t,rows,cols,dim}){const f=x=>x**3,m=x=>mod(x,p),inv=x=>pow(m(x),p-2,p);
 const palette=Array.from({length:n},(_,i)=>i+1);if(new Set(palette.flatMap(a=>[m(f(a)),m(-f(a))])).size!==2*n)throw Error('noninjective signed cubic score');
 for(let x of rows.concat(cols)){let [a,y,b,v]=x;if(x.some(i=>i<1||i>n)||!t||t%p||f(a)-f(y)-f(b)+f(v)!==t)throw Error('not native lag');}
 for(let i=0;i<rows.length;i+=2){let [a,y,b,v]=rows[i];if(rows[i+1].join()!==[a,b,y,v].join())throw Error('not true paired seed');}
 const R=([a,y,b,v])=>({B:m(b-a),u:m(v-y),g:m(f(b)-f(a)),j:m(a-y),k:m(b-v),G:m(f(a)-f(y))});let H=[],I=[];
 for(let x of rows){let X=R(x),hr=[],ir=[];for(let z of cols){let Y=R(z),den=m((Y.B-X.B)*(Y.u-X.u)),h=m(m((Y.g-X.g)*(X.B*X.u-Y.B*Y.u))*inv(den)),i=m(m((X.G-Y.G)*(X.j-Y.j))*m((X.k-Y.k)*(X.j*X.k-Y.j*Y.k))*m(X.k*Y.k));
 if(!h||!i||!den||new Set(x.concat(z)).size!==8)throw Error('missing physical cell');hr.push(h);ir.push(i);}H.push(hr);I.push(ir);}
 let r=rank(H.map(row=>row.slice(1).map(x=>x-row[0])),p);if(r!==dim)throw Error('bad affine rank');
 // Reduction of Z[zeta_p,zeta_(p-1)] into one explicit splitting prime ell.
 let ell=p*(p-1)+1;while(!prime(ell))ell+=p*(p-1);let ge=gen(ell),gp=gen(p),z=pow(ge,(ell-1)/p,ell),u=pow(ge,(ell-1)/(p-1),ell),log=Array(p).fill(-1);
 for(let i=0;i<p-1;i++)log[pow(gp,i,p)]=i;
 let zp=Array.from({length:p},(_,i)=>pow(z,i,ell)),up=Array.from({length:p-1},(_,i)=>pow(u,i,ell)),min=99,count=0;
 let signs=H.map((row,i)=>row.map((x,j)=>(rows[i][0]+3*cols[j][1]+i*j)%5<2?-1:1));
 for(let h=1;h<p;h++)for(let k=0;k<p-1;k++){let W=H.map((row,i)=>row.map((a,j)=>mod(zp[h*a%p]*up[k*log[I[i][j]]%(p-1)]*signs[i][j],ell)));
   let rr=rank(W,ell);if(rr*rr<r)throw Error('mixed rank');min=Math.min(min,rr);count++;}
 return {p,n,t,rows:rows.length,cols:cols.length,affineRank:r,splittingPrime:ell,testedAllNonzeroAdditiveAllMultiplicative:count,minMixedRankOverSplittingPrime:min};
}
const result=fixtures.map(check);if(typeof console!=='undefined')console.log(JSON.stringify(result));result;