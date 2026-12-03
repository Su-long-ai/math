'use strict';function test(){
 let seed=20261203,rand=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed/4294967296*n)},ok=(v,m)=>{if(!v)throw Error(m)},out={};
 const p=257,S=Array.from({length:p},(_,i)=>1+2*p*i+(i*i%p)),D=new Map();for(let i=0;i<p;i++)for(let j=0;j<p;j++)if(i!==j){let d=S[i]-S[j];ok(!D.has(d),'integer Sidon');D.set(d,[i,j])}
 for(let turn=0;turn<55&&Object.keys(out).length<3;turn++){let t=1+rand(2*p*p/5),fw=D.get(t)||[],X=S.map((_,i)=>i).filter(i=>!fw.includes(i));let adj=X.map(i=>X.filter(j=>i!==j&&t!==S[i]-S[j]&&D.has(t-S[i]+S[j])));for(let k=2;k<=4;k++){if(out[k])continue;
 for(let trial=0;trial<6500;trial++){const ix=[];while(ix.length<k){let u=rand(X.length);if(!ix.includes(u))ix.push(u)}const xs=ix.map(i=>X[i]),bs=adj[ix[0]].filter(v=>!xs.includes(v)&&ix.every(i=>adj[i].includes(v)));if(bs.length<k)continue;
 const ys=[];while(ys.length<k){let u=bs[rand(bs.length)];if(!ys.includes(u))ys.push(u)}let moved=[...xs,...ys],keep=new Set(moved),drop=new Set(fw.slice(0,1)),z=[];for(let i=0;i<k;i++)for(let j=0;j<k;j++){let pr=D.get(t-S[xs[i]]+S[ys[j]]);moved.push(...pr);if(j===i||j===(i+k-1)%k)pr.forEach(u=>keep.add(u));else drop.add(pr[0]);z.push(pr)}
 if(new Set(moved).size!==moved.length||moved.some(u=>fw.includes(u)))continue;
 let A=S.filter((_,i)=>keep.has(i)||(!drop.has(i)&&rand(2)===1)),V=new Set();for(const a of A)for(const b of A)if(a!==b)V.add(a-b);ok(!V.has(t),'nonresonant');let e=0;for(const a of A)for(const b of A)if(a!==b&&V.has(t-a+b))e++;for(let i=0;i<k;i++)for(let j=0;j<k;j++){let m=t-S[xs[i]]+S[ys[j]];ok(m!==0&&V.has(m)===(j===i||j===(i+k-1)%k),'true induced grid')}out[k]={sides:k,scalar:t,originalOrder:p,thinned:A.length,trueEdges:e,distinctMarkedRawScores:moved.length,nonzeroHoles:k*(k-2)};break
 }
 }}
 ok(Object.keys(out).length===3,'missing exact private induced example');return out;}
 if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(test()));