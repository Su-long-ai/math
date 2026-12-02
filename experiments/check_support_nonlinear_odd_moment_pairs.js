// Run: node experiments/check_support_nonlinear_odd_moment_pairs.js
'use strict';
function check(){
 const assert=(x,s)=>{if(!x)throw Error(s)},sum=a=>a.reduce((u,v)=>u+v,0n),g=(x,k)=>x**3n+k*x;
 let parabolas=0, realPairings=0;
 for(let x=-20n;x<=20n;x++)for(let y=-20n;y<=20n;y++){
  const s=x+y;if(!s)continue;let U=x**3n+y**3n,V=x**5n+y**5n;
  assert(9n*s*V===5n*U**2n+5n*s**3n*U-s**6n,'parabola');parabolas++;
 }
 for(let a=-7n;a<=7n;a++)for(let b=-7n;b<=7n;b++)for(let c=-7n;c<=7n;c++)for(let z=-9n;z<=9n;z++){
  if(!a||!b||!c)continue;const q=[a,b,c,-z];
  if(sum(q.map(x=>x**3n))||sum(q.map(x=>x**5n)))continue;
  assert(a===-b||a===-c||b===-c,'power cancellation');realPairings++;
 }
 const j=(q,r,k)=>{const d=r.map((x,i)=>x-q[i]),m=r.map((x,i)=>x+q[i]),E=d.map((v,i)=>v*m[i]**2n);
  assert(sum(q.map(x=>g(x,k)))===sum(r.map(x=>g(x,k))),'true scalar');
  return {d,m,E,S:sum(d),D:sum(d.map(x=>x**3n)),F:sum(d.map(x=>x**5n))}};
 const x=j([382n,64n,-184n,-110n],[386n,128n,-200n,-146n],-3304n);
 assert(x.E[0]===x.E[1]&&x.E[2]===x.E[3]&&x.E[0]===-x.E[2],'four resonant conics');
 assert(x.D===-24n*x.S**2n+2992n*x.S+169728n,'true polar curve');
 const y=j([1n,20n,-20n,12n],[9n,25n,-25n,10n],0n);
 assert(y.m[1]===-y.m[2]&&y.d[1]===-y.d[2],'center reflection');
 assert((y.F-8n**5n)**3n===(y.D-8n**3n)**5n,'translated power cusp');
 return {parabolas,realPairings,allFourMixedRhsZero:true,reflectedNonzeroShift:true};
}
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module)console.log(check());
