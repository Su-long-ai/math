/* Same old exact carry, genuinely different exact increments, and
 * an elementary check of the native (no B0' gate) alias valuation ledger.
 * Run node experiments/b09_fixed_old_t_two_native_cells.mjs.
 */
"use strict";
const p=29,f=x=>x*x*x,d=([x,y])=>f(x)-f(y),r=x=>(x%p+p)%p,
 u=x=>{for(let i=1;i<p;++i)if(r(x*i)===1)return i;throw Error("zero");};
const t=-363573,A={x:3,y:[54,49,66],w:[[104,110],[16,63],[62,68]]},
 B={x:27,y:[30,76,156],w:[[58,82],[48,38],[151,31]]};
function ck(b,m){if(!b)throw Error(m);}
const roots=[A,B].flatMap(g=>[g.x,...g.y,...g.w.flat()]);
ck(t!==0&&r(t)===0,"one true old carry");
ck(roots.length===20&&new Set(roots.map(r)).size===20&&new Set(roots.map(x=>r(f(x)))).size===20,"all graph and witness roots private");
let exact=[];
for(const E of [A,B]){
 ck(E.w.every((v,i)=>d(v)===t-f(E.x)+f(E.y[i])),"exact original physical edges");
 const ds=[d(E.w[1])-d(E.w[0]),d(E.w[2])-d(E.w[1])];
 ck(ds.every(Boolean)&&ds[0]+ds[1]!==0&&r(ds[0])===2&&r(ds[1])===23,"two native nonzero labels");
 exact.push(ds);
}
ck(exact[0][0]!==exact[1][0]&&exact[0][1]!==exact[1][1],"both exact labels really differ");
const Q=(x,y)=>x*x+x*y+y*y;
function phi([x,y],[z,w]){
 const D=r((x-y)*Q(z,w)-(z-w)*Q(x,y)),R=r(f(z)-f(x));
 ck(D&&R,"live phase numerators");
 return r(D*R*u((z-x)*Q(w,y)-(w-y)*Q(z,x)));
}
let H=[];
for(let i of [0,2]) H.push(r(phi(A.w[i],A.w[1])*phi(B.w[i],B.w[1])*u(phi(A.w[i],B.w[i])*phi(A.w[1],B.w[1]))));
ck(H[0]===11&&H[1]===15,"same-old-carry phase checks");

// Check exact local inequalities when F can now have a double zero.
let cases=0;
for(let a=0;a<=2;++a)for(let aa=a+1;aa<=2;++aa)for(let o=0;o<=2;++o)for(let oo=0;oo<=2;++oo){
 const boundary=a>o?(aa-oo===a-o):(aa<=oo);
 const firstJet=(o-2-2*a)>=Math.min(-aa,oo-2*aa);
 if(!boundary||!firstJet)continue;
 ck(a<=o&&oo>=1,"no additional pole case");
 if(o===0)ck(a===0&&aa===2&&oo===2,"only genuine noncommon-F pattern");
 cases++;
}
ck(cases>0,"valuation check nonempty");
console.log({p,t,nativeWord:[2,23],exactWords:exact,H,physicalRoots:roots.length,localShapes:cases});
