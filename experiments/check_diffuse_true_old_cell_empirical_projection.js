// Empirical centering on true (C, both old raw residues, same new score) boxes.
const f=x=>x*x*x-111n*x,mod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p)),q=17,p=43;
function row(t){let u=BigInt(t),R=[140n*u*u+118n*u+17n,140n*u*u+108n*u+17n,70n*u*u+59n*u+10n,70n*u*u+19n*u-10n];let [x,y,X,Y]=R,G=f(x)-f(y),C=G-f(X)+f(Y);return {R,G,C,j:x-y,r:X-Y,old:R.map(z=>mod(z,q)).join(".")};}
const rows=Array.from({length:480},(_,i)=>row(i+1)),groups=new Map,all=new Set;
for(let E of rows)for(let F of rows){if(E.G===F.G||E.C!==F.C||mod(E.G-F.G,p*q))continue;
let I=E.C*(E.j-E.r)*F.j*F.r*(F.j-F.r)*(E.j*F.j-E.r*F.r);if(!mod(I,p)||!mod(I,q))continue;
let k=[E.C,E.old,F.old,mod(E.G,p)].join("/");let list=groups.get(k)||[];list.push({I,w:1+(list.length%3)});groups.set(k,list);all.add(String(I));}
let classCount=0,entries=0,center=0,weight=0;for(let [k,edges] of groups){if(edges.length<2)continue;classCount++;entries+=edges.length;
let mu=0,w=0;for(let a of edges){let v=Math.cos(2*Math.PI*mod(a.I,p*p)/(p*p));mu+=a.w*v;w+=a.w;}
mu/=w;let s=edges.reduce((x,a)=>x+a.w*(Math.cos(2*Math.PI*mod(a.I,p*p)/(p*p))-mu),0);
center=Math.max(center,Math.abs(s));weight+=w;}
if(!classCount||all.size<20||center>1e-7)throw Error("coarse centering on true weighted boxes");console.log(JSON.stringify({rows:rows.length,oldPrime:q,secondaryPrime:p,nontrivialCoarseCells:classCount,edgesInNontrivialCells:entries,distinctExactI:all.size,totalWeight:weight,maxCenteredCellResidual:center,note:"finite empirical projection identity; not asymptotic evidence"}));
