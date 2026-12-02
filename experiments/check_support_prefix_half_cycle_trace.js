// Matrix powers / brute enumeration of a genuinely prefix-dependent forbidden neighbour.
'use strict';function check(){
function must(a,s){if(!a)throw Error(s)}
const edges=[[0,3],[0,4],[1,3],[1,4],[1,5],[2,4],[2,5]],N=6,adj=Array.from({length:N},()=>[]);
for(const [x,y] of edges){adj[x].push(y);adj[y].push(x)}const D=1,Delta=Math.max(...adj.map(a=>a.length));
const powers=[Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>Number(i===j)))];
for(let m=1;m<=16;m++)powers[m]=powers[m-1].map(row=>row.map((_,j)=>adj[j].reduce((a,int)=>a+row[int],0)));
const tr=k=>powers[k].reduce((s,row,i)=>s+row[i],0);
let checks=0, examples=[];
for(let k=2;k<=4;k++)for(let h=0;h<2*k;h++){
let bad=0,tot=0;
function rec(w){
 if(w.length===2*k+1){if(w[0]!==w[w.length-1])return;tot++;
 const L=w.slice(0,h+1),allowed=adj[L[h]],code=L.reduce((a,c,i)=>a*7+(i+1)*c+1,3);
 if(w[h+1]===allowed[code%allowed.length])bad++;return}
 for(const z of adj[w[w.length-1]])rec([...w,z])}
for(let x=0;x<N;x++)rec([x]);
must(tot===tr(2*k),'trace census');
must(bad*bad<=D*Delta*tr(2*h)*tr(4*k-2*h-2),'adaptive estimate');
if(h===k)examples.push([k,tot,bad]); checks++}
return {checks,examples};
}if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module)console.log(check());
