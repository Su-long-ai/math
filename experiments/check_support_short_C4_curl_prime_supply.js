"use strict";
function ok(x,msg){if(!x)throw Error(msg);}
const m=(x,p)=>(x%p+p)%p,P=x=>x**3;
function fixture(){
 const p=1553,t=-293517,heads=[36,14,32,34],tails=[15,21,25,27],A=[29,9,65,67];
 const cam=[A[0],A[1],A[0],A[1]],cam2=[A[2],A[3],A[3],A[2]],sg=[1,1,-1,-1];
 const W=Array.from({length:4},(_,i)=>P(heads[i])-P(cam[i]));
 const V=Array.from({length:4},(_,i)=>P(tails[i])-P(cam2[i]));
 const curl=X=>X.reduce((a,x,i)=>a+x*sg[i],0);
 const a=curl(W),b=curl(W.map(x=>x*x));
 ok(a===-22672&&a===curl(V)&&a===curl(heads.map(P))&&a===curl(tails.map(P)),"exact actual equal opposite witness sums");
 ok(W.every((x,i)=>V[i]-x===t)&&t%p===0,"true old t and p unchanged");
 ok(a!==0&&a%13===0&&13!==p,"new distinct real auxiliary mark");
 let lambda=0;while(m(a+lambda*b,17)!==0)lambda++;
 ok(a+lambda*b!==0&&Number.isFinite(lambda),"new independent projected mark");
 ok(new Set([...A,...heads,...tails]).size===12,"actual twelve root privacy");
}
function complexity(){
 const A=[[2,1,4,3],[1,3,0,2],[1,1,3,0],[0,2,1,1]];
 const S=[[4,2,-1,3],[0,2,4,-5],[8,5,-1,1],[0,-1,3,8]];
 let wt=0,w=0,ff=0,U=0;
 for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let e=0;e<4;e++)for(let f=0;f<4;f++){
  const W=A[x][e]*A[x][f]*A[y][e]*A[y][f];
  const vals=[S[x][e],S[x][f],S[y][e],S[y][f]];
  const curl=v=>v[0]-v[1]-v[2]+v[3],C=curl(vals),D=curl(vals.map(u=>u+2*u*u));
  wt+=W;if(C%5===0&&D%7===0)U+=W;
  for(let q=0;q<5;q++)for(let r=0;r<7;r++){
     const a=2*Math.PI*(q*C/5+r*D/7);
     w+=W*Math.cos(a);ff+=W*Math.sin(a);
  }
 }
 ok(Math.abs(w/35-U)<1e-8&&Math.abs(ff)<1e-8&&U>=wt/35,"actual two-bank trace orthogonality and principal lower");
}
fixture();complexity();
if(typeof console!=="undefined")console.log("original short-C4 curl bank and literal both-side score regressions PASS");
