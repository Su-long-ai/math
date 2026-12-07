#!/usr/bin/env node
const assert=require("node:assert/strict");
let seed=37121056;
const ri=n=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n};
let stars=0, common=0, charts=0, max=0, crossed=0, leastRank=4;
for(const [p,a,d] of [[17,1,3],[23,2,5],[29,3,7],[41,3,11],[47,7,13],[53,8,21]]){
  const m=x=>((x%p)+p)%p,f=x=>m(x*x*x),pow=(x,n)=>{let y=1;while(n){if(n%2)y=m(y*x);x=m(x*x);n=Math.floor(n/2)}return y},inv=x=>pow(x,p-2);
  const pairs=g=>{let z=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(m(f(x)-f(y))===g)z.push([x,y]);return z;};
  const S=[];
  for(const [x,y] of pairs(a))for(const [X,Y]of pairs(d)){
   const j=m(x-y),r=m(X-Y),A=m(x-X),B=m(y-Y),s=m(f(x)-f(X)),C=m(a-d);
   if([j,r,A,B,m(j-r),m(j+r),m(A+B),s,m(s-C)].includes(0))continue;
   if(m(f(X*y)-f(Y*x))===0||m(f(X*x)-f(Y*y))===0)continue;
   S.push([x,y,X,Y,A,B,s]);
  }
  const H=(E,T)=>{
   const [x,y,X,Y,A,B,s]=E,[u,v,U,V,a0,b0,t]=T;
   const al=m(A-a0),bl=m(B-b0);
   if(!al||!bl||s===t)return null;
   const val=m((s-t)*m(m((x-u)*inv(al)) + m((y-v)*inv(bl))-1));
   return val===0?null:val;
  };
  const rank=(P)=>{let z=P.map(r=>r.slice()),r=0;for(let j=0;j<z[0].length;j++){
    let k=r;while(k<z.length&&!z[k][j])k++;if(k===z.length)continue;
    [z[r],z[k]]=[z[k],z[r]];z[r]=z[r].map(x=>m(x*inv(z[r][j])));
    for(let i=0;i<z.length;i++)if(i!==r)z[i]=z[i].map((x,l)=>m(x-z[i][j]*z[r][l]));
    if(++r===z.length)break;
   }return r;
  };
  charts+=S.length;
  for(let q=0;q<1700;q++){
    const E=Array.from({length:4},()=>ri(S.length));if(new Set(E).size!==4)continue;
    const F0=ri(S.length),c2=ri(p),c3=ri(p),value=(F)=>E.map(i=>H(S[i],S[F]));
    const W=value(F0);if(W.some(x=>x===null))continue;
    const line=(v,c,j)=>m(v[j]-v[0]-c*(v[1]-v[0]));
    const k2=line(W,c2,2),k3=line(W,c3,3);
    let hits=0;
    for(let i=0;i<S.length;i++){
      const z=value(i);if(z.some(x=>x===null))continue;
      if(line(z,c2,2)===k2&&line(z,c3,3)===k3){
        const V=m(z[1]-z[0]-W[1]+W[0]);
        for(const [j,c] of [[2,c2],[3,c3]])assert.equal(m(z[j]-z[0]-W[j]+W[0]),m(c*V));
        hits++;
      }
    }
    assert.ok(hits>0);stars++;common+=hits;max=Math.max(max,hits);
  }
  const bucket=(i)=>{const q=new Map;for(const s of S){if(!q.has(s[i]))q.set(s[i],[]);q.get(s[i]).push(s);}return [...q.values()].filter(l=>l.length>=4)};
  const U=bucket(4),V=bucket(5);
  for(const E of U)for(const T of V){
   // Find a complete live crossed-constant subgrid, with no added pair weight.
   let J=[],I=[];for(const e of E){
    const T0=T.filter(t=>H(e,t)!==null);
    const shared=I.length?J.filter(t=>H(e,t)!==null):T0;
    if(shared.length>=4){I.push(e);J=shared;if(I.length===4)break;}
   }
   if(I.length<4)continue;
   const P=I.map(e=>J.map(t=>H(e,t)));
   const R=P.slice(1).map((r,i)=>r.slice(1).map((v,j)=>m(v-r[0]-P[0][j+1]+P[0][0])));
   leastRank=Math.min(leastRank,rank(R));crossed++;
  }
}
assert.ok(stars>=2500);assert.ok(crossed>0);
console.log("PASS",charts,"actual native residue rows;",stars,"anchored rank-one star tests;",common,"live tied targets; maximum",max,";",crossed,"crossed-constant live grids, minimum sampled centered rank",leastRank);
