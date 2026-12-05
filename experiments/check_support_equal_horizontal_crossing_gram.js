#!/usr/bin/env node
'use strict';
// Actual same-t sources and actual third target in three cases. Completion
// of the other targets is over Fq only, not an assertion on the integer stock.
const assert=require('node:assert/strict');
const fixtures=[
 [1453,0,-1,[9,7,8,5],[17,13,14,3],[24,12,64,63],false],
 [907,7,-2,[12,9,10,3],[14,8,28,27],[16,2,23,20],false],
 [263,-5,-2,[7,4,10,9],[29,24,22,1],[34,28,40,36],false],
 [1009,0,-1,[24,12,64,63],[20,17,18,14],null,true],
];
for(const [q,k,t,E0,E1,actual,equal] of fixtures){
 const m=x=>(x%q+q)%q, f=x=>x*x*x+k*x, f0=x=>m(f(x)), chi=Array(q).fill(-1);
 chi[0]=0; const roots=Array.from({length:q},()=>[]);
 for(let x=0;x<q;x++){chi[m(x*x)]=x===0?0:1;roots[m(x*x)].push(x);}
 const inv=Array(q).fill(0);inv[1]=1;
 for(let x=2;x<q;x++)inv[x]=m(-Math.floor(q/x)*inv[q%x]);
 const half=inv[2], quart=inv[4], third=inv[3];
 const abs=x=>Math.min(m(x),m(-x));
 const row=([x,y,u,v])=>[x-y,u-v,f(x)-f(y)];
 const [J,K,G]=row(E0), [j,l,g0]=row(E1), P=J*K,p=j*l,A=G-g0;
 assert.equal(equal,m(P-p)===0);
 for(const E of [E0,E1,...(actual?[actual]:[])]) assert.equal(f(E[0])-f(E[1])-f(E[2])+f(E[3]),t);
 const all=[...E0,...E1,...(actual??[])];
 assert.equal(new Set(all.map(abs)).size,all.length);
 assert.equal(new Set(all.map(x=>abs(f(x)))).size,all.length);
 for(const x of all)assert(m(f(x))*m(3*x*x+k)*m(-3*x*x-4*k)!==0);
 assert(m(J*K*j*l)*m(J-j)*m(K-l)*m(A)!==0);
 if(equal)assert(m(K**3-j**3)*m(J**3-l**3)!==0);
 const H=(r,s,z,J,K,G)=>m(m(z-G)*m(r*s-J*K)*inv[m(r-J)]*inv[m(s-K)]);
 const Phi=(r,s,h)=>m(m(A)*m(r*s-P)*m(r*s-p)+m(h)*m(m(r-J)*m(s-K)*m(r*s-p)-m(r-j)*m(s-l)*m(r*s-P)));
 const match=new Uint32Array(q), S=Array.from({length:3},()=>new Int32Array(q)),
       encounter=new Set();
 let marked=0,checked=0,actualSeen=false,zero=0;
 for(let r=1;r<q;r++)for(let s=1;s<q;s++){
    const B=m(r-J)*m(s-K), C=m(r-j)*m(s-l);if(!B||!C||!m(r*s-P)||!m(r*s-p))continue;
    const a=m(m(r*s-P)*inv[m(B)]), b=m(m(r*s-p)*inv[m(C)]);
    if(a===b)continue;
    const g=m(m(a*m(G)-b*m(g0))*inv[m(a-b)]);
    const h=H(r,s,g,J,K,G);
    assert.equal(h,H(r,s,g,j,l,g0));assert.equal(Phi(r,s,h),0);
    if(!h){zero++;continue;}
    const u=m(third*m(g*inv[r]-k-quart*m(r*r)));
    const v=m(third*m(m(g-t)*inv[s]-k-quart*m(s*s)));
    for(const x of roots[u])for(const y of roots[v]){
      const F=[m(x+half*r),m(x-half*r),m(y+half*s),m(y-half*s)];
      const z=F.map(f0);
      checked++;
      assert.equal(m(z[0]-z[1]),g);assert.equal(m(z[0]-z[1]-z[2]+z[3]),m(t));
      if(actual&&F.every((a,b)=>a===m(actual[b])))actualSeen=true;
      const joint=[...E0,...E1,...F];
      if(new Set(joint.map(abs)).size!==joint.length||new Set(joint.map(a=>abs(f(a)))).size!==joint.length)continue;
      const phases=E=>[
        chi[m(E[0]-F[0])],
        chi[m(f0(E[0])-z[0])],
        chi[m(E[0]-F[0])]*chi[m(f0(E[0])-z[0])]*chi[m(E[2]+F[3])]*chi[m(f0(E[1])+z[2])],
      ];
      const p0=phases(E0),p1=phases(E1);
      for(let i=0;i<3;i++){assert(p0[i]&&p1[i]);S[i][h]+=p0[i]*p1[i];}
      match[h]++;marked++; if(actual&&F.every((a,b)=>a===m(actual[b])))encounter.add(h);
    }
 }
 const hh=actual?H(...row(actual),J,K,G):null;
 if(actual){assert(actualSeen);assert(hh>0);assert(encounter.has(hh));}
 assert(marked>q*q/5 && checked>=marked);
 assert(match[0]===0);assert.equal(zero,0);
 const stats=S.map(s=>[Math.max(...s.map(Math.abs)),s.reduce((a,b)=>a+Math.abs(b),0)]);
 for(const [mx,l1] of stats){assert(mx<20*Math.sqrt(q));assert(l1<20*q**1.5);}
 const max=Math.max(...match);assert(max<=16*q);
 console.log(JSON.stringify({q,k,t,equal,actual_h:hh,actual_full_fibre:hh?match[hh]:null,checked,marked,max,stats}));
}
console.log('PASS: exact original source score, diagonal cleared equation, both midpoint lifts, live crossing masks and one supplied target per marked fixture');
