"use strict";
const f=x=>x*x*x-3*x;
const fixtures=[
 {lo:2,hi:80,t:702,X:[4,16,24],Y:[11,23,19],w:[[26,25],[20,8],[29,25],[5,13],[12,20],[3,10]],holes:[12748,3456,-11752],private:false},
 {lo:4,hi:200,t:4048,X:[10,14,18],Y:[9,17,47],w:[[22,19],[54,37],[46,45],[13,5],[49,25],[15,6]],holes:[7940,105028,-1028],private:true}
];
for(const C of fixtures){
 const v=new Map(),S=new Set();
 for(let x=C.lo;x<=C.hi;x++){
  S.add(f(x));
  for(let y=C.lo;y<=C.hi;y++)if(x!==y){
    const d=f(x)-f(y),r=v.get(d)||[];r.push([x,y]);v.set(d,r);
  }
 }
 if(v.has(C.t))throw Error("t represented");
 if(C.X.some(x=>S.has(f(x)-C.t))||C.Y.some(y=>S.has(f(y)+C.t)))throw Error("resonant vertex");
 const centres=new Set(),H=[],R=[],holes=[],wflat=[],all=[];
 for(let i=0;i<3;i++){
   for(let j=0;j<3;j++)if(j!==i&&j!==(i+2)%3){
    const d=C.t-f(C.X[i])+f(C.Y[j]);if(!d||v.has(d))throw Error("not induced");holes.push(d);all.push(d);
   }
   for(const [j,k] of [[i,2*i],[(i+2)%3,2*i+1]]){
    const x=C.X[i],y=C.Y[j],d=C.t-f(x)+f(y),rep=v.get(d);
    if(JSON.stringify(rep)!==JSON.stringify([C.w[k]]))throw Error("nonunique exact witness");
    const [u,w]=rep[0];
    if(C.X.concat(C.Y).includes(u)||C.X.concat(C.Y).includes(w))throw Error("anchor witness overlap");
    wflat.push(u,w);all.push(d);centres.add(f(x)+f(u));
    H.push(x+u-y-w);R.push((x-y)*(x-w)*(u-y)*(u-w));
   }
 }
 if(String(holes)!==String(C.holes)||centres.size!==6)throw Error("holes or ambiguous centres");
 if(f(C.hi+1)-f(C.hi)<=Math.max(C.t,...all.map(Math.abs)))throw Error("finite bound does not stabilize");
 if(C.private){
   if(new Set(wflat).size!==12||new Set(H).size!==6||new Set(R).size!==6||H.includes(0)||R.includes(0))throw Error("not private with separated labels");
   let val=0;
   for(let j=0;j<R.length;j++){let w=Math.abs(R[j]);while(w%37===0){val+=(j%2===0?1:-1); w/=37;}}
   if(val!==-1)throw Error("lost the exact nonsquare resultant word");
 }else if(C.w[0][1]!==C.w[2][1]||new Set(wflat).size===12)throw Error("no forced nonadjacent repeat");
}
console.log(JSON.stringify({certificates:2,forcedRawReuse:true,privateNonsquare:true,primeValuation:-1}));
