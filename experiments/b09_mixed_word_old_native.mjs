/* Old-native mixed adjacent B09 carrier and formal switch-chart checks.
 * Run: node experiments/b09_mixed_word_old_native.mjs
 */
"use strict";
const expect=(x,m)=>{if(!x)throw Error(m);};
const cube=x=>x*x*x,d=([x,y])=>cube(x)-cube(y);
const A={x:[12,9],y:[24,55],t:-817327,states:[[66,103],[5,93],[31,88]]};
const B={x:[10,1],y:[116,81],t:-605222,states:[[99,25],[129,106],[61,67]]};
const p=59,red=(x,m=p)=>(x%m+m)%m;
const inverse=(x,p)=>{for(let i=1;i<p;++i)if(red(i*x,p)===1)return i;throw Error("inverse of zero")};
const roots=[A,B].flatMap(E=>[...E.x,...E.y,...E.states.flat()]);
expect(roots.length===20&&new Set(roots).size===20&&new Set(roots.map(x=>red(x))).size===20,"private actual roots");
expect(new Set(roots.map(x=>red(cube(x)))).size===20,"private actual score residues");
const readouts=[];
for(const [q,E] of [[0,A],[1,B]]){
 const {x:[x0,x1],y:[y0,y1],states:[C,L,R],t}=E;
 expect(t!==0&&t%p===0,"old native carry");
 const ds=[d(C),d(L),d(R)];
 expect(ds.every((q,i)=>q===t-cube([x0,x1,x1][i])+cube([y0,y0,y1][i])),"exact old physical scores");
 let Y0=roots.find(y=>red(cube(y))===red(d(L)+cube(x1)));
 let Y1=roots.find(y=>red(cube(y)-cube(Y0))===36);
 expect(Y0===y0&&Y1===y1&&t===d(L)+cube(x1)-cube(Y0),"actual middle readback");
 expect(ds[1]-ds[0]===999&&red(ds[2]-ds[1])===36&&new Set(ds).size===3,"mixed labels with no return");
 readouts[q]={left:ds[1]-ds[0],right:ds[2]-ds[1],t};
}
expect(readouts[0].right===152551&&readouts[1].right===-1029455,"not exact parallel");
const Q=(x,y)=>x*x+x*y+y*y;
function phi([x,y],[z,w]){
 const D=(x-y)*Q(z,w)-(z-w)*Q(x,y), R=cube(z)-cube(x);
 return red(red(D)*red(R)*inverse((z-x)*Q(w,y)-(w-y)*Q(z,x),p));
}
const mids=phi(A.states[1],B.states[1]);expect(mids===5,"middle actual phase");
for(const [i,expected] of [[0,[1,55,11]],[2,[57,21,27]]]){
 const xs=[phi(A.states[i],A.states[1]),phi(B.states[i],B.states[1]),phi(A.states[i],B.states[i])];
 expect(xs.every((q,j)=>q===expected[j]),"actual phase tuple");
 expect(red(xs[0]*xs[1]-xs[2]*mids)===0,"both native principal conditions");
}
let switched=0;
for(const p of [7,13,19,31,43,59,101]){
 const r=x=>red(x,p),q=(x,y,k)=>r(x*x+x*y+y*y+k);
 for(const k of [0,-3,7]) for(let z=1;z<Math.min(p,8);z++)
 for(let v=1;v<Math.min(p,8);v++)for(let j=1;j<Math.min(p,6);j++)
 for(const t of [1,2,3]){
  // With relative old head u=-W, exactly extract W^2 from the moving
  // literal determinant and switch using four finite values of W.
  const W=t, u=-W;
  const D=r((u-v)*q(z,W,k)-(z-W)*q(u,v,k));
  const N=r((z-u)*q(W,v,k)-(W-v)*q(z,u,k));
  const C0=r(D+N-(u-W)*(z-v)*(z+v-W-u));
  expect(C0===0,"switched Delta+N identity");
  // Direct leading W^2 coefficients (the cubic vanishes for u=-W).
  const co=(fn)=>{const a=fn(0),b=fn(1),c=fn(-1);return r((b+c-2*a)*inverse(2,p));};
  const d2=co(W=>r((-W-v)*q(z,W,k)-(z-W)*q(-W,v,k)));
  const n2=co(W=>r((z+W)*q(W,v,k)-(W-v)*q(z,-W,k)));
  expect(d2===r(-2*(z+v))&&n2===r(2*(z+v)),"distinguished quadratic factors");
  const M0=r(j*q(z,2,k)),w=3,Y=5;
  const numerator=r(w*d2*(-(v-Y)) - j*(-1)*n2*M0);
  expect(numerator===r(2*(z+v)*(w*(v-Y)+j*M0)),"normalized WPT equation");
  switched++;
 }
}
console.log({p,readouts,allPrivateRoots:roots.length,switched});

const C={x:[12,9],y:[159,110],t:-4114719,states:[[24,48],[55,64],[87,151]]};
const G={x:[50,47],y:[45,6],t:973736,states:[[98,11],[99,21],[105,66]]};
const box=[C,G].flatMap(E=>[...E.x,...E.y,...E.states.flat()]);
expect(new Set(box.map(x=>red(x))).size===20&&new Set(box.map(x=>red(cube(x)))).size===20,"native chart fixtures private");
for(const E of [C,G]){
 const {x:[x0,x1],y:[y0,y1],t,states}=E;
 expect(t%p===0&&t!==0&&red(x0-x1)===3,"shared native ordinary raw label");
 expect(states.every((v,i)=>d(v)===t-cube([x0,x1,x1][i])+cube([y0,y0,y1][i])),"actual native-only-port witness scores");
 expect(red(d(states[1])-d(states[0]))===55&&red(d(states[2])-d(states[1]))===10,"shared native increments");
 expect(new Set(states.map(d)).size===3,"no exact return in native-only-port fixture");
}
expect(cube(C.x[0])-cube(C.x[1])!==cube(G.x[0])-cube(G.x[1]),"left exact increments really differ");
expect(cube(C.y[1])-cube(C.y[0])!==cube(G.y[1])-cube(G.y[0]),"right exact increments really differ");
expect(phi(C.states[1],G.states[1])===37,"native-port middle literal phase");
for(const [i,expected] of [[0,[1,48,30]],[2,[5,36,24]]]){
 const v=[phi(C.states[i],C.states[1]),phi(G.states[i],G.states[1]),phi(C.states[i],G.states[i])];
 expect(v.every((q,j)=>q===expected[j])&&red(v[0]*v[1]-37*v[2])===0,"both literal native-only-port principal tests");
}
console.log({p,pureNativePort:[55,10,3],left:[999,21177],right:[-2688679,-90909],allPrivate:box.length});
