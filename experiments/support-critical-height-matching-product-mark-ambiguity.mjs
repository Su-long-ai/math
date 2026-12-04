// Run with: node experiments/support-critical-height-matching-product-mark-ambiguity.mjs
const A = [ [19n,-9n,1n], [19n,-11n,1n], [-5n,-5n,1n], [11n,-7n,1n] ];
function trim(x){x=[...x];while(x.length>1&&!x.at(-1))x.pop(); return x}
const plus=(x,y)=>trim(Array.from({length:Math.max(x.length,y.length)},(_,i)=>(x[i]||0n)+(y[i]||0n)));
const scale=(x,k)=>trim(x.map(a=>a*k));
const times=(x,y)=>{let z=Array(x.length+y.length-1).fill(0n);for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++)z[i+j]+=x[i]*y[j];return trim(z)};
const cube=x=>times(times(x,x),x);
const val=(F,r)=>F.reduceRight((a,v)=>a*r+v,0n);
const P=plus(cube(A[0]),scale(cube(A[1]),-1n));
const Q=plus(cube(A[2]),scale(cube(A[3]),-1n));
function divdiff(F,r){const V=F.slice(1);for(let i=V.length-2;i>=0;i--)V[i]+=r*V[i+1];return V;}
const mod=(x,p)=>(x%p+p)%p;
const toF=(x,p)=>trim(x.map(t=>mod(t,p)));
function fdiv(A,B,p){A=toF(A,p); B=toF(B,p);let inv=1n;while(inv*B.at(-1)%p!==1n)inv++;
while(A.length>=B.length&&A.some(Boolean)){const n=A.length-B.length,c=mod(A.at(-1)*inv,p);for(let i=0;i<B.length;i++)A[i+n]=mod(A[i+n]-c*B[i],p);A=trim(A)}
return A;}
function gcd(A,B,p){A=toF(A,p); B=toF(B,p);while(B.some(Boolean)){[A,B]=[B,fdiv(A,B,p)];}return A}
function pmod(x,t,F,p){let u=[1n];for(let i=0n;i<t;i++)u=fdiv(times(x,u),F,p);return u;}
function signed(F,r,p){const rows=[...A.map(x=>[val(x,r)]),...A];const bad=[...rows,...rows.map(cube)];for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)for(const s of [-1n,1n]){bad.push(plus(rows[i],scale(rows[j],s)));bad.push(plus(cube(rows[i]),scale(cube(rows[j]),s)));}
return bad.every(b=>gcd(F,b,p).length===1);}

const want=(x,m)=>{if(!x)throw Error(m);};
const G=[1n,4n,22n,23n], D=(a,b)=>a**3n-b**3n;
const diff=plus(P,scale(Q,-1n));
const ZZ=63n, FF=plus(P,[ZZ]);
const f37=pmod([0n,1n],37n**2n,FF,37n);
want(diff.length===1&&diff[0]===1456n,'polynomial scalar identity');
want(D(G[0],G[1])===-63n&&D(G[2],G[3])===-1519n,'fixed graph scalar');
want(FF.join(',')==='63,2166,-2280,830,-120,6','quintic carry input');
want(f37.join(',')==='35,18,16,4,33','quartic remainder of Frobenius squared');
want(gcd(FF,plus(f37,[0n,-1n]),37n).length===1,'all degree 1/2 factors excluded');
const rows=[...G.map(x=>[x]),...A];const bad=[...rows,...rows.map(cube)];
for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)for(const s of [-1n,1n]){
   bad.push(plus(rows[i],scale(rows[j],s)));bad.push(plus(cube(rows[i]),scale(cube(rows[j]),s)));
}
want(bad.length===128&&bad.every(b=>gcd(FF,b,37n).length===1),'signed privacy via 128 explicit gcd checks');
function ptest(n){for(let d=2;d*d<=n;d++)if(n%d===0)return false; return n>1;}
function sClass(x,p){x=mod(x,p); return 2n*x<=p?x:p-x;}
function tests(p,r) {
   const W=A.map(f=>val(f,r)), [x,y,z,w]=W, all=[...G,...W];
   want(W.every(x=>x>0n)&&new Set(all).size===8,'integer root privacy');
   for(const vals of [all,all.map(x=>x**3n)]){
      const sm=vals.map(x=>sClass(x,p)); want(!sm.includes(0n)&&new Set(sm).size===8,'signed bank privacy');
   }
   const t=D(G[0],G[1])-D(x,y);want(t!==0n&&t===D(G[2],G[3])-D(z,w)&&t%p===0n&&1456n%p!==0n,'both true old carries');
   want(t===-val(FF,r)&&x+w-y-z===16n&&G[0]+G[3]-G[1]-G[2]===-2n,'ordinary defects differ');
   const qs=[4n*r*(r-8n),16n*(r-6n)*(r-2n)];
   for(const [i,[j,k]] of [[x-y,z-w],[x-z,y-w]].entries()){
     const N=4n*1456n-(j-k)*(j*j+j*k+k*k);
     want(j*k===qs[i]&&N===48n*(36n-qs[i])&&N!==0n,'both exact products nonresonant');
   }
   const bucket=new Set(all.map(x=>sClass(x**3n,p)));
   let kept=0;for(let u=1n;u<=1000n;u++) {const c=sClass(u**3n,p);if(c&&!bucket.has(c)){bucket.add(c);kept++;}}
   want(kept>=Math.ceil((1000-48)/6),'large signed-score bank really exists');
   return [r,t,...qs];
}
const seen=new Set(), ex=[];
let accepted=0;
for(let pp=2000;pp<4000;pp++)if(pp%3===2&&ptest(pp)){
  const p=BigInt(pp);let r=0n;
  while(r<p){
    if(val(FF,r)%p===0n){const a=[...G,...A.map(f=>val(f,r))];const clean=[a,a.map(x=>x**3n)].every(v=>{const z=v.map(x=>sClass(x,p));return !z.includes(0n)&&new Set(z).size===8;});if(clean)break;}
    r++;
  }
  if(r===p)continue;
  r+=p;const at=tests(p,r);if(ex.length<2)ex.push([p,...at]);accepted++;seen.add(r);
}
want(accepted>=50&&seen.size>=50,'positive finite carry roster');
const out=JSON.stringify({primes:accepted,distinctParameters:seen.size,examples:ex},(_,x)=>typeof x==='bigint'?String(x):x);
console.log(out);
