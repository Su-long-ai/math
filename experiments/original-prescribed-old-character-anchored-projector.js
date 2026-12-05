'use strict';
// Run: node experiments/original-prescribed-old-character-anchored-projector.js
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),ck=(b,s)=>{if(!b)throw Error(s)};
const rat=(a,b=1n)=>{if(!b)throw Error('zero denominator');let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]},mul=(u,v)=>rat(u[0]*v[0],u[1]*v[1]),div=(u,v)=>rat(u[0]*v[1],u[1]*v[0]);
const f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b,rows=[[195,272,416,344],[91,290,336,260],[106,340,348,331],[687,271,800,547]].map(a=>a.map(BigInt));
const tt=([a,b,u,v])=>f(a)-f(b)-f(u)+f(v);ck(rows.every(r=>tt(r)===-43992485n),'true level');
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
const face=(u,a,b,h)=>{const z=(1<<(3-a-b))*h;return phi(u[z],u[z+(1<<a)],u[z+(1<<b)],u[z+(1<<a)+(1<<b)])};
function word(e,g){let u=[...e,...g];return div(mul(face(u,0,2,0),face(u,0,2,1)),mul(face(u,0,1,0),face(u,0,1,1)))}
const raw=([a,b,u,v])=>[a,a*a,a**3n,v,a*v,b,a*b,u,a*u],ds=[];for(let i=0;i<4;i++)for(let j=0;j<i;j++){const z=raw(rows[i]),y=raw(rows[j]),W=word(rows[i],rows[j]);ds.push({ij:[i,j],v:z.map((a,h)=>a-y[h]),W})}
const mod=(x,p)=>((x%p)+p)%p,mm=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p)),pw=(x,e,p)=>{let r=1;x=mod(x,p);while(e){if(e%2)r=r*x%p;x=x*x%p;e=Math.floor(e/2)}return r},val=(a,p)=>mm(a[0],p)*pw(mm(a[1],p),p-2,p)%p;
const clean=(p)=>[x=>x,f].every(g=>new Set(rows.flat().flatMap(x=>[mm(g(x),p),mm(-g(x),p)])).size===32);
function trim(a){while(a.length&&a[a.length-1]===0)a.pop();return a}function rem(a,b,p){a=trim(a.slice());let inv=pw(b[b.length-1],p-2,p);while(a.length>=b.length){let k=a.length-b.length,r=a.at(-1)*inv%p;for(let j=0;j<b.length;j++)a[k+j]=mod(a[k+j]-r*b[j],p);trim(a)}return a}
const pgcd=(a,b,p)=>{while(b.length)[a,b]=[b,rem(a,b,p)];return a;};
function mp(a,b,h,p){let c=Array(a.length+b.length).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=(c[i+j]+a[i]*b[j])%p;return rem(c,h,p)}
function xp(a,e,h,p){let r=[1];while(e){if(e%2)r=mp(r,a,h,p);a=mp(a,a,h,p);e=Math.floor(e/2)}return r}
function irr(h,p){if(!h.at(-1))return false;let d=h.length-1,y=[0,1];for(let j=1;j<=d;j++){y=xp(y,p,h,p);let a=y.slice();a[1]=mod((a[1]||0)-1,p);a=trim(a);if([2,5].includes(j)&&pgcd(h,a,p).length!==1)return false;if(j===d&&a.length)return false;}return true;}
const ev=(a,s,p)=>a.reduceRight((x,c)=>(x*s+c)%p,0),poly=(e,H,p,one=false)=>[one?1:val(e.W,p),...H.map(h=>mm(h.reduce((x,v,i)=>x+v*e.v[i],0n),p))];
function rank(a,p){a=a.map(r=>r.map(x=>mm(x,p)));let i=0;for(let j=0;j<a[0].length&&i<a.length;j++){let k=i;while(k<a.length&&!a[k][j])k++;if(k===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let s=pw(a[i][j],p-2,p);for(let h=i+1;h<a.length;h++){let m=s*a[h][j]%p;for(let l=j;l<a[0].length;l++)a[h][l]=mod(a[h][l]-m*a[i][l],p)}i++;}return i}
const p=293;ck(clean(p)&&tt(rows[0])%BigInt(p)===0n,'raw/score isolation at actual old p');let seed=24397;function draw(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%10001-5000)}
const aux=[307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503].filter(clean);
let chosen=null;for(let k=0;k<2000&&!chosen;k++){let H=Array.from({length:10},()=>Array.from({length:9},draw));if(rank(H,p)!==9)continue;let live=ds.filter(e=>mm(e.W[0],p)&&mm(e.W[1],p)&&irr(poly(e,H,p),p));if(live.length>=2)chosen={H,live,k};}
ck(chosen,'two literal anchored old irreducibles');let {H,live,k}=chosen,chart=live.map(e=>poly(e,H,p));let discs=[],empty=0,crt=0,marks=[];
function det(A,p){A=A.map(r=>r.slice());let n=A.length,d=1;for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j])k++;if(k===n)return 0;if(k!==j){[A[j],A[k]]=[A[k],A[j]];d=mod(-d,p)}const z=A[j][j];d=d*z%p;const unit=pw(z,p-2,p);for(let i=j+1;i<n;i++){let a=A[i][j]*unit%p;for(let h=j;h<n;h++)A[i][h]=mod(A[i][h]-a*A[j][h],p);}}return d}
function resultant(g,h,p){let m=g.length-1,n=h.length-1;return det(Array.from({length:m+n},(_,i)=>Array.from({length:m+n},(_,j)=>{let z=i<n?g:h,ii=j-(i<n?i:i-n);return ii<0||ii>=z.length?0:z[ii]})),p);}
for(let j=0;j<chart.length;j++){const g=chart[j],e=live[j];ck(g[0]===val(e.W,p),'literal W exact native anchor');const d=g.slice(1).map((a,i)=>a*(i+1)%p),D=mod(-resultant(g,d,p)*pw(g.at(-1),p-2,p),p);ck(pw(D,(p-1)/2,p)===p-1,'genuine native discriminant sign');discs.push(D);
for(const q of aux){if(!mm(e.W[1],q))continue;const h=poly(e,H,q);let w0=[];for(let s=0;s<q;s++)if(!ev(h,s,q))w0.push(s);if(!w0.length){empty++;continue}marks.push([e.ij,q,w0[0]]);if(crt<3){let lhs=0,rhs=0;for(let a=0;a<p;a++){let z=pw(ev(g,a,p),(p-1)/2,p)===1?1:-1;rhs+=z*w0.length}for(let a=0;a<p*q;a++)if(w0.includes(a%q))lhs+=pw(ev(g,a%p,p),(p-1)/2,p)===1?1:-1;ck(lhs===rhs,'same common shift actual label weighted factorization');crt++;}}}
let maxWeil=0,checks=0;for(let i=0;i<chart.length;i++)for(let j=0;j<i;j++){let sum=0;for(let s=0;s<p;s++){let x=ev(chart[i],s,p)*ev(chart[j],s,p)%p;sum+=pw(x,(p-1)/2,p)===1?1:-1}maxWeil=Math.max(maxWeil,Math.abs(sum));ck(Math.abs(sum)<=19*Math.sqrt(p),'complete distinct old polynomials Weil');checks++;}
console.log(JSON.stringify({true_old_p:p,true_t:String(tt(rows[0])),matrix_seed_index:k,anchored_real_unreversed:live.map((e,i)=>[e.ij,chart[i][0]]),native_irreducible_discriminants:discs,actual_clean_auxiliary_prime_hits:marks.length,first_bound_marks:marks.slice(0,5),distinct_true_direction_Weil_checks:checks,max_complete_cross_correlation:maxWeil,same_shift_exact_CRT_checks:crt,empty_clean_banks:empty}));