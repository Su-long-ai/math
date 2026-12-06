"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
const add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b],
  conj=([a,b])=>[a,-b],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],
  scale=([a,b],c)=>[a*c,b*c],sub=(a,b)=>add(a,neg(b));
const e=(z,q)=>[Math.cos(2*Math.PI*mod(z,q)/q),Math.sin(2*Math.PI*mod(z,q)/q)];
const err=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function leg(z,q){z=mod(z,q);if(z===0)return 0;for(let i=1;i<q;i++)if(i*i%q===z)return 1;return -1;}
function K(q,c,z){return scale(e(c*z,q),leg(z,q));}
function high(q,c,B){
 const coeff=B.map(b=>Array.from({length:q},(_,z)=>mul(K(q,c,z),e(-b*z,q))).reduce(add,[0,0])).map(x=>scale(x,1/q));
 return Array.from({length:q},(_,z)=>B.reduce((v,b,i)=>sub(v,mul(coeff[i],e(b*z,q))),K(q,c,z)));
}
const P=(q,B,a,b)=>B.reduce((v,z)=>sub(v,scale(e(z*(a-b),q),1/q)),[a===b?1:0,0]);
function avg(q,B,a,b){
 const high0=high(q,0,B);
 return sub(scale(sub(P(q,B,a,b),mul(P(q,B,a,0),conj(P(q,B,b,0)))),q/(q-1)),
            scale(mul(high0[a],conj(high0[b])),1/(q-1)));
}
let local=0;
for(const q of [7,11,19,23])for(const B of [[0],[0,1,3],[2,4]]){
 const V=Array.from({length:q-1},(_,i)=>high(q,i+1,B));
 for(let a=1;a<q;a++)for(let b=1;b<q;b++){
  const actual=scale(V.reduce((w,v)=>add(w,mul(v[a],conj(v[b]))),[0,0]),1/(q-1));
  const pred=avg(q,B,a,b);
  assert(err(actual,pred)<1e-12,"local covariance");
  if(B.length===1&&B[0]===0){
   const tau=a===b?1:-1/(q-1);
   assert(err(pred,[leg(a*b,q)*tau-2/(q-1)+1/q,0])<1e-12,"exact principal removal");
  }
  local++;
 }
}
const f=x=>x*x*x;
const truth=([x,y,u,v])=>f(x)+f(v)-f(y)-f(u);
function triple(rows,weights,P0,del,t){
 const D=P0.reduce((a,b)=>a*b,1);
 const M=rows.map(([x,y,u,v],i)=>{
  assert(truth(rows[i])===t&&t%D===0,"same raw exact native group");
  return [mod(f(y),D),mod(f(u),D),weights[i]];
 });
 let actual=[0,0],pred=[0,0],N=0,diag=[0,0],off=[0,0];
 const us=P0.map(q=>Array.from({length:q-1},(_,i)=>high(q,i+1,del)));
 for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){
  if(new Set([...rows[i],...rows[j]]).size!==8)continue;
  const [a,b,w]=M[i],[c,d,w2]=M[j],A=b-c,B=d-a;
  assert(P0.every(q=>A%q&&B%q),"true cross score units");
  const mean=P0.map(q=>avg(q,del,mod(A,q),mod(B,q))).reduce(mul,[w*w2,0]);
  pred=add(pred,mean);
  if(mod(A-B,D)===0)diag=add(diag,mean);else off=add(off,mean);
  for(const U of us[0])for(const V of us[1]){
   const term=mul(mul(U[mod(A,P0[0])],conj(U[mod(B,P0[0])])),
                  mul(V[mod(A,P0[1])],conj(V[mod(B,P0[1])])));
   actual=add(actual,scale(term,w*w2));
   N++;
  }
 }
 assert(err(scale(actual,1/(us[0].length*us[1].length)),pred)<1e-9,"true CRT high-pass covariance");
 // A separately fixed primitive C, the FULL physical M_t without the exact hole mask:
 // compare the exact multiplier formula rather than interpreting the mask as Fourier.
 const U=us[0][0],V=us[1][0];
 const Kz=Array.from({length:D},(_,z)=>mul(U[z%P0[0]],V[z%P0[1]]));
 const kh=Array.from({length:D},(_,h)=>scale(Kz.reduce((w,v,z)=>add(w,mul(v,e(-h*z,D))),[0,0]),1/D));
 const mh=Array.from({length:D},(_,i)=>Array.from({length:D},(_,j)=>M.map(([a,b,w])=>scale(e(i*a+j*b,D),w)).reduce(add,[0,0])));
 let direct=[0,0],via=[0,0];
 for(const [a,b,w] of M)for(const [c,d,w2] of M)
  direct=add(direct,scale(mul(Kz[mod(b-c,D)],conj(Kz[mod(d-a,D)])),w*w2));
 for(let x=0;x<D;x++)for(let y=0;y<D;y++)
  via=add(via,mul(mul(kh[x],conj(kh[y])),mul(mh[y][x],conj(mh[x][y]))));
 assert(err(direct,via)<1e-8,"literal full true-product Fourier multiplier signs");
 return {sectors:N,diag:diag[0],off:off[0],fourier:direct[0]};
}
const E=[16,46,93,68],F=[14,39,91,61];
const rr=triple([E,F],[2,3],[11,23],[0,1],-583165);
assert(rr.diag>0&&rr.off===0,"private isolated CRT high-pass diagonal");
const G=[[79,250,1234,712],[2,1328,310,943],[23,635,2333,2252]];
const ss=triple(G,[2,3,5],[7,11],[0],-1533268737);
assert(ss.diag>0&&Math.abs(ss.off)>0,"actual off-bin high-pass test");
const chordScores=G.flatMap(([x,y,u,v])=>[f(x)-f(y),f(u)-f(v)]);
assert(chordScores.flatMap((a,i)=>chordScores.map((b,j)=>[i,j,a-b]))
 .filter(([i,j,t])=>t===-1533268737).every(([i,j])=>i%2===0&&j===i+1),
 "no hidden rows in the true six-chord palette");
const noShort=triple(G,[2/6,3/6,1],[7,11],[0],-1533268737);
assert(noShort.diag+noShort.off<0,"wide actual off-bin terms can overwhelm a centered primitive average");
console.log("Primitive centered local covariance and true CRT multiplier identity:",JSON.stringify({local,rr,ss,noShort}));
