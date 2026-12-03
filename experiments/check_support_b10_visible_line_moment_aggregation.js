// node experiments/check_support_b10_visible_line_moment_aggregation.js
'use strict';
const ck=(x,m)=>{if(!x)throw Error(m);},abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const f=(x,k)=>x**3n+k*x,sc=([x,y],k)=>f(x,k)-f(y,k);
function inc(M,k,v=1n){M.set(k,(M.get(k)??0n)+v);}
function add(A,B){const C=new Map;for(const [x,m] of A)for(const [y,n] of B)inc(C,x+y,m*n);return C;}
const ms=M=>[...M.values()].reduce((a,b)=>a+b*b,0n);
{
 const X=[2n,5n,7n,11n,12n,17n,20n,25n],k=-3n,g=X.map(x=>f(x,k)),has=new Map;
 for(const z of g)inc(has,z);
 const NN=add(has,has),E6=ms(add(NN,has)),E8=ms(add(NN,NN));
 for(const eps of [1n,-1n]) {
   const s=new Map,T=new Map;
   for(const x of g)for(const y of g)for(const z of g)inc(s,x-y-eps*z);
   for(const a of g)for(const b of g)for(const c of g)for(const d of g)
   for(const h of g)inc(T,a-b-c+d-eps*h);
   const V=[...s.entries()].reduce((acc,[C,n])=>acc+n*(T.get(C)??0n),0n);
   ck(ms(s)===E6&&V===E8,'independently computed 3+3 and 3+5 actual moments');
   console.log('exact original signed level moments',String(eps),String(E6),String(V));
 }
}
{
 const k=6n,h=25n,z=7n,eps=1n,a=[8n,57n],b1=[33n,59n],b2=[280n,286n],
       lower=[[1n,2n],[39n,110n]];
 const C=sc(lower[1],k)-eps*f(z,k), u=sc(a,k)-eps*(f(z,k)-f(h,k));
 ck(C===sc(b2,k)-sc(a,k)-eps*f(h,k),'literal same visible C and top/hub identity');
 ck(sc(lower[0],k)+u===sc(b1,k),'other original top recovered by actual score');
 ck(new Set([h,z,...a,...b1,...b2,...lower.flat()]).size===12,'physical original roles');
 console.log('original positive marked top recovered from the same visible level',String(C));
}
function canon(p,q){
 let b=p[0]-q[0],a=q[1]-p[1],c=-a*p[0]-b*p[1];
 const z=gcd(a,b);ck(z>0n,'distinct projected points required');
 [a,b,c]=[a/z,b/z,c/z];if(a<0n||(a===0n&&b<0n))[a,b,c]=[-a,-b,-c];
 return {a,b,c,key:[a,b,c].join('/')};
}
{
 const Q=62137298n,k=489n*Q*Q,t=[0n,Q,-Q,-4132785n],z=[57n*Q,59n*Q,55n*Q,3533618556n];
 const one=t.map((p,i)=>[21n*Q+5n*p,33n*Q-3n*p,z[i]]),
       two=t.map((p,i)=>[42n*Q+3n*p,6n*Q-5n*p,z[i]]);
 const X=[...new Set([...one.flat(),...two.flat()])];ck(X.length===20,'same actual 20-root chart');
 for(const rows of [one,two]){
   const C=sc(rows[0],k)-f(rows[0][2],k), S=[];
   for(const x of X)for(const y of X)for(const z of X)if(f(x,k)-f(y,k)-f(z,k)===C)S.push([x,y,z]);
   const L=canon(rows[0],rows[1]), linePoints=S.filter(([x,y])=>L.a*x+L.b*y+L.c===0n);
   const K=linePoints.length;
   ck(K>=4&&rows.every(r=>linePoints.some(s=>s.join('/')===r.join('/'))),'all genuine rows preserved by line bin');
   const ordered=new Set;
   for(const a of linePoints)for(const b of linePoints)for(const c of linePoints)for(const d of linePoints){
     if(new Set([a,b,c,d]).size!==4)continue;
     ck(canon(a,b).key===L.key,'line uniquely determined by literal distinct projected rows');
     ordered.add([a,b,c,d].map(r=>r.join('/')).join('|'));
   }
   ck(ordered.size===K*(K-1)*(K-2)*(K-3),'actual visible line four-row binned multiplicity');
   console.log('actual visible-line level, ternary size, line occupancy, ordered quartets',
      String(C),S.length,K,ordered.size);
 }
}

{
 const k=21845n,x=14n,y=71n,z=62n,a=11n,b=4n,c=3n;
 const C=f(x,k)-f(y,k)-f(z,k),A=a**3n-b**3n-c**3n;
 const P=t=>f(x+a*t,k)-f(y+b*t,k)-f(z+c*t,k)-C;
 ck(A===1240n&&[-2n,-1n,0n,1n,2n,3n].every(t=>P(t)===A*(t**3n-t)),
    'two literal projected lines have three genuine but not four ternary rows');
 const rs=[-1n,0n,1n].map(t=>[x+a*t,y+b*t,z+c*t]);
 const L=canon(rs[0].slice(0,2),rs[1].slice(0,2));
 const L2=canon([rs[0][0],rs[0][2]],[rs[1][0],rs[1][2]]);
 ck(rs.every(([x,y,z])=>L.a*x+L.b*y+L.c===0n&&L2.a*x+L2.b*z+L2.c===0n&&
                       f(x,k)-f(y,k)-f(z,k)===C),'three actual common rows of the two separate projected lines');
 console.log('two real nonconstant projected lines have exact ternary cubic coefficient',String(A));
}
