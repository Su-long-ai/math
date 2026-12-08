'use strict';
// node experiments/check_twelve_isolated_cubic_packets.js
// Checks local assertions and the entire directed K4,4 cover, not the asymptotic estimate.
const abs=Math.abs, key=(i,j)=>4*i+j;
const assert=(x,label)=>{if(!x)throw Error(label);};
const perms=a=>a.length?a.flatMap(x=>perms(a.filter(y=>y!==x)).map(b=>[x,...b])):[[]];
const R=[0,1,2,3];let designs=0, gates=0, atoms=0, octets=0, nonempty=0, physical=0, levelChecks=0;
const plans=[];
for(const s of perms(R)){
  let table=[];
  for(const i of R)for(const j of R)if(s[i]!==j){
    const inv=s.indexOf(j), [k,l]=R.filter(z=>z!==i&&z!==inv);
    const E=[[[inv,k],[s[i],s[l]]],[[inv,l],[s[i],s[k]]]];
    const seen=new Set(); for(const [U,V] of E){for(const x of U)for(const y of V)seen.add(key(x,y));}
    for(const a of R)for(const b of R)if(a!==i&&b!==j){gates++; assert(seen.has(key(a,b))===(!((a===k&&b===s[k])||(a===l&&b===s[l]))),'rectangle coverage');}
    table.push({i,j,E});
  }plans.push(table);designs+=table.length;
}

function fact(n){let m=abs(n),r=[];for(let p=2;p*p<=m;p++){if(m%p)continue;let q=1;do{m/=p;q*=p}while(m%p===0);r.push([p,q]);}if(m>1)r.push([m,m]);return r;}
const md=(x,p)=>((x%p)+p)%p, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function inv(a,p){let [x,y,s,t]=[p,md(a,p),0,1];while(y){let q=Math.floor(x/y);[x,y,s,t]=[y,x-q*y,t,s-q*t];}assert(x===1,'unit');return md(s,p);}
for(const [A,B,D] of [[1,0,0],[1,0,1],[2,3,-1],[3,-5,2],[5,2,3]]){
 const F=x=>A*x**3+B*x*x+D*x,Rp=x=>3*A*x*x+2*B*x+D,S=x=>3*A*A*x*x+2*A*B*x+4*A*D-B*B,Q=(x,y)=>A*(x*x+x*y+y*y)+B*(x+y)+D;
 let M=new Map();
 for(let a=1;a<=24;a++)for(let b=a+1;b<=24;b++)for(let c=b+1;c<=24;c++)for(let d=c+1;d<=24;d++){
   const t=F(a)+F(b)+F(c)+F(d), el=[a,b,c,d];let bs=M.get(t);if(!bs)M.set(t,bs=[]);bs.push(el);
 }
 let run=0;
 for(const rows of M.values())for(let ii=0;ii<rows.length;ii++)for(let jj=ii+1;jj<rows.length;jj++){
  if(run>=90)continue; const X=rows[ii],Y=rows[jj];if(X.some(x=>Y.includes(x)))continue;
  run++;octets++; const table=plans[(run*7+2)%24], marked=[];
  for(const {i,j,E} of table){
   const x=X[i],y=Y[j];let N=1; const f=fact(Q(x,y));
   for(const [U,V] of E){assert(U.length===2&&V.length===2,'recut size');const W=X.filter((_,z)=>z!==i&&!U.includes(z)),Z=Y.filter((_,z)=>z!==j&&!V.includes(z));assert(W.length===1&&Z.length===1,'complementary chord');assert(F(x)-F(y)+F(W[0])-F(Z[0])===V.reduce((t,b)=>t+F(Y[b]),0)-U.reduce((t,a)=>t+F(X[a]),0),'true level');levelChecks++;}
   for(const [p,q] of f){
    if([A,6,Rp(x),S(x)].some(t=>t%p===0))continue;
    const ok=E.every(([U,V])=>{const H=[x,...U.map(a=>X[a]),...V.map(b=>Y[b])];return H.every((r,a)=>H.slice(a+1).every(b=>(F(r)-F(b))%p!==0));});
    if(!ok)continue;N*=q;atoms++;const z=md(-B*inv(A,q)-x-y,q);
    assert(md(F(x)-F(y),q)===0&&md(F(z)-F(x),q)===0,'root lift');
    assert(new Set([x,y,z].map(t=>md(t,p))).size===3,'three simple residues');
    for(const a of R)for(const b of R){if(a===i&&b===j)continue;if(table.some(e=>e.i===a&&e.j===b))assert((F(X[a])-F(Y[b]))%p!==0,'other paid edges distinct');}
    for(const t of [...X,...Y])if(t!==x&&t!==y)assert((F(t)-F(x))%p!==0,'outsider alone');
   }marked.push(N);if(N>1)nonempty++;
  }
  for(let a=0;a<12;a++)for(let b=0;b<a;b++){physical++;assert(gcd(marked[a],marked[b])===1,'coprime atoms');}
 }
}
assert(nonempty>0&&atoms>0,'nonvacuous');const result={designs,gates,octets,levelChecks,atoms,nonempty,physical};if(typeof console!=='undefined')console.log(JSON.stringify(result));result;
