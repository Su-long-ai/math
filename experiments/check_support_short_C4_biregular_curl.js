"use strict";
function check(b,s){if(!b)throw Error(s);}
function model(u,v,k){
 const G=Array.from({length:u},(_,i)=>Array.from({length:v},(_,j)=>((37*i+71*j+13*i*j+11*k)%100<60)));
 const a=(i,j)=>[1+(37*i+53*j+11*k)%13,100+(j+k)%v,200+(3*i+j+k)%u];
 const e=G.flat().filter(Boolean).length;
 const l=G.map(B=>B.filter(Boolean).length),r=G[0].map((_,j)=>G.filter(B=>B[j]).length);
 const dl=Math.max(...l), dr=Math.max(...r);
 const counts=(S)=>{const M=new Map();for(const i of S)M.set(i,1+(M.get(i)||0));return Math.max(0,...M.values());};
 let gate=3;
 for(let i=0;i<u;i++)gate=Math.max(gate,counts(G[i].flatMap((e,j)=>e?a(i,j):[])));
 for(let j=0;j<v;j++)gate=Math.max(gate,counts(G.flatMap((B,i)=>B[j]?a(i,j):[])));
 let rep=0,opp=0,adjL=0,adjR=0,hitL=0,hitR=0,cycles=0;
 const touch=(a,b)=>a.some(x=>b.includes(x));
 for(let i=0;i<u;i++)for(let k=0;k<u;k++)for(let j=0;j<v;j++)for(let h=0;h<v;h++){
  if(!G[i][j]||!G[i][h]||!G[k][j]||!G[k][h])continue;
  cycles++;
  if(i===k||j===h){rep++;continue;}
  const p=a(i,j);
  if(touch(p,a(k,h)))opp++;
  if(touch(p,a(i,h)))adjL++;
  if(touch(p,a(k,j)))adjR++;
  if(p.includes(200+k))hitL++;
  if(p.includes(100+h))hitR++;
 }
 check(cycles>=e**4/(u*u*v*v)-1e-10,"exact nonnegative trace lower");
 check(rep<=e*(dl+dr),"one actual degree, not ambient n, for repeats");
 check(opp<=e*gate**2*Math.min(dl,dr),"opposite conflict min of adjacent degrees");
 check(adjL<=e*gate**2*dr&&adjR<=e*gate**2*dl,"adjacent conflict and actual completion degree");
 check(hitL<=e*gate*dl&&hitR<=e*gate*dr,"nonincident raw hit one actual common-neighbor search");
 const b=x=>x>0?Math.floor(Math.log2(x)):-1,W=new Map();
 for(let i=0;i<u;i++)for(let j=0;j<v;j++)if(G[i][j]){
     const key=b(l[i])+","+b(r[j]);W.set(key,(W.get(key)||0)+1);
 }
 const [[i,j],num]=([...W].sort((a,b)=>b[1]-a[1])[0]).map((X,k)=>k===0?X.split(",").map(Number):X);
 const u0=l.filter(x=>b(x)===i).length,v0=r.filter(x=>b(x)===j).length;
 check(num>=e/W.size,"one true degree-class pair contains pooled edge mass");
 check(u0*2**(i+1)<=2*e&&v0*2**(j+1)<=2*e,"selected true degree caps using original whole edge count");
}
for(let k=0;k<31;k++)model(9,10,k);
if(typeof console!=="undefined")console.log("almost-biregular short C4 degree and full-witness conflict regression PASS");
