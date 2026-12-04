// node experiments/check_support_native_moment_modular_no_go.js
"use strict";
const A=(v,m)=>{if(!v)throw Error(m);};
function one(d,K){
 const p=10007,m=x=>((x%p)+p)%p,f=x=>m(m(x*x)*x), C=new Int32Array(p), inv=new Int32Array(p),J=(d+1)*(d+2)/2;
 A(p%3===2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q),"eligible prime in the inert congruence class");
 for(let x=0;x<p;x++)C[f(x)]=x;
 A(C.every((x,i)=>f(x)===i),"cube permutation in the native field");
 inv[1]=1;for(let i=2;i<p;i++)inv[i]=m(-Math.floor(p/i)*inv[p%i]);
 const good=rows=>{
  const a=rows.map(r=>r.slice());let rank=0;
  for(let j=0;j<J&&rank<a.length;j++){
   let i=rank;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
   if(i!==rank)[a[i],a[rank]]=[a[rank],a[i]];
   for(let k=rank+1;k<a.length;k++)if(a[k][j]){
    const c=m(a[k][j]*inv[a[rank][j]]);
    for(let h=j;h<J;h++)a[k][h]=m(a[k][h]-c*a[rank][h]);
   }
   rank++;
  }
  return rank===a.length;
 };
 let used=new Set,seed=2+d;
 const cls=x=>Math.min(x,p-x),free=rs=>rs.every(x=>x&&!used.has(cls(x)))&&new Set(rs.map(cls)).size===rs.length;
 const choosePair=(D,bad)=>{for(let v=1;v<p;v++){const u=C[m(f(v)+D)];if(free([u,v])&&!(bad&&bad(u,v))){used.add(cls(u));used.add(cls(v));return[u,v];}}throw Error("no modular pair");};
 const G=7,H=31,[a,b]=choosePair(G),[x,y0]=choosePair(G,u=>!m(H-G+f(u))),[c,d0]=choosePair(H),[u0,v0]=choosePair(H);
 const F=m(H-G+f(x));
 A(F&&m(G-f(x)+f(y0))===0&&m(H-f(u0)+f(v0))===0,"genuine signed-private modular pivot");
 const rows=[],leaves=[],base=[a,b,x,c,d0];
 function evalRow([y,u,v]){
   const q1=m((x-y)*(u-v)),q2=m((x-u)*(y-v)),r=[];
   for(let k=0;k<=d;k++)for(let j=0;j<=k;j++)r.push(m(q1**j*q2**(k-j)));
   return r;
 }
 function subsetPass(newRow, cur, howMany, pred){
   if(!howMany)return pred(cur);
   if(rows.length-cur.length<howMany)return true;
   let ok=true;
   function walk(i,l){if(!ok)return;if(!l){ok=pred(cur);return;}for(let j=i;j<=rows.length-l&&ok;j++){cur.push(rows[j]);walk(j+1,l-1);cur.pop();}}
   walk(0,howMany);return ok;
 }
 function add(l){
   const row=evalRow(l);
   if(rows.length<J-1){if(!good([...rows,row]))return false;}
   else if(!subsetPass(row,[],J-1,prev=>good([...prev,row])))return false;
   rows.push(row);leaves.push(l);l.forEach(u=>used.add(cls(u)));return true;
 }
 add([y0,u0,v0]);
 let tries=0;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%p;};
 while(rows.length<K&&tries++<1000){
   const y=rng(),u=rng(),v=C[m(f(y)+f(u)-F)];
   if(free([y,u,v]))add([y,u,v]);
 }
 A(rows.length===K,"polynomial-width native finite sample");
 const rs=base.concat(leaves.flat()), sc=rs.map(f);
 A(new Set(rs.map(cls)).size===rs.length&&new Set(sc.map(cls)).size===rs.length,"one common native raw/score-injective palette");
 for(const [y,u,v] of leaves)A(m(f(y)+f(u)-f(v))===F,"the actual crossed scalar congruence holds for each petal");
 let combinations=0;
 A(subsetPass(null,[],J,arr=>{combinations++;return good(arr);}),"every interpolation minor is a nonzero field element");
 let n=used.size;for(let u=1;n<Math.floor(p/3);u++)if(!used.has(cls(u))){used.add(cls(u));n++;}
 return {degree:d,K,combinations,tries,n,p,F};
}
function run(){return [one(1,25),one(2,19),one(3,15)];}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
