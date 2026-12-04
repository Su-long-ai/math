/* A true old-native same-shore star supplies exact parallel witness cells.
 * Run node experiments/b09_old_native_three_star_source.mjs.
 */
"use strict";
const p=59,f=x=>x*x*x,d=([x,y])=>f(x)-f(y),rr=x=>(x%p+p)%p,
 inv=x=>{for(let i=1;i<p;++i)if(rr(x*i)===1)return i;throw Error("zero");};
const arms=[3,8,14],A={x:4,t:57584,cs:[[139,138],[46,34],[42,24]]},
 B={x:25,t:54929,cs:[[115,114],[50,44],[40,28]]};
function ck(ok,m){if(!ok)throw Error(m);}
const roots=[...arms,A.x,B.x,...A.cs.flat(),...B.cs.flat()];
ck(roots.length===17&&new Set(roots.map(rr)).size===17&&new Set(roots.map(x=>rr(f(x)))).size===17,"old roots and all witness roles private except graph shared arms");
for(const E of [A,B]){
 ck(E.t!==0&&E.t%p===0,"old carries");
 ck(E.cs.every((c,i)=>d(c)===E.t-f(E.x)+f(arms[i])),"legal actual old star");
 ck(d(E.cs[1])-d(E.cs[0])===485&&d(E.cs[2])-d(E.cs[1])===2232,"fixed exact witness word");
 ck(roots.find(x=>rr(f(x))===rr(f(arms[1])-d(E.cs[1])))===E.x,"read physical center from one witness");
}
const delta=B.cs.map((c,i)=>d(c)-d(A.cs[i]));
ck(delta.every(h=>h===-18216),"one exact nonzero vertical displacement");
const q=(x,y)=>x*x+x*y+y*y;
function ph([x,y],[z,w]){
 const D=rr((x-y)*q(z,w)-(z-w)*q(x,y)),R=rr(f(z)-f(x));
 ck(D&&R,"native phase numerator live");
 return rr(D*R*inv((z-x)*q(w,y)-(w-y)*q(z,x)));
}
const mids=ph(A.cs[1],B.cs[1]);ck(mids===15,"common actual middle phase");
const H=[];
for(let i of [0,2]){
 const left=ph(A.cs[i],A.cs[1]),right=ph(B.cs[i],B.cs[1]),vertical=ph(A.cs[i],B.cs[i]);
 H.push(rr(left*right*inv(vertical*mids)));
}
ck(H[0]===47&&H[1]===4,"honest nonprincipal residues");
console.log({p,arms,levels:[A.t,B.t],centers:[A.x,B.x],delta:delta[0],exactWord:[485,2232],H,realRootCount:17});
