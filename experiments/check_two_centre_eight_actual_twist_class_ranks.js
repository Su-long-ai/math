'use strict';
// Checks the exact score, divisibility, class rank and elliptic identities on
// a genuine sixteen-endpoint fixture. No claim that it is a whole BSG book.
function run(){
 const {p,q,h,U,c}={"p":11,"q":13,"h":182,"U":2092321,"c":[[24696,[14,28],[5,29]],[2117017,[73,120],[27,128]],[1862686,[45,121],[36,122]],[3955007,[124,127],[72,153]]]};
 const check=(b,s)=>{if(!b)throw Error(s)},v=n=>{const m=new Map();for(let t=2;t*t<=n;t++)while(n%t===0){m.set(t,1+(m.get(t)||0));n/=t}if(n>1)m.set(n,1);return m};
 const raw=c.flatMap(([s,x,y])=>[[s,x],[s-h,y]]);
 const nr=raw.map(([s])=>s),a=raw.map(([s,x])=>x[0]+x[1]),b=nr.map((s,i)=>s/a[i]);
 for(const [s,[x,y]] of raw){check(x**3+y**3===s,'literal upper/lower score');let z=BigInt(s),t=BigInt(x+y),u=BigInt(x-y);check((36n*z*u)**2n*t===(12n*z)**3n-432n*z*z*t**3n,'Mordell mark');}
 const rank=(numbers,l)=>{let vs=numbers.map(v),ps=[...new Set(vs.flatMap(m=>[...m.keys()]))],M=vs.map(m=>ps.map(j=>(m.get(j)||0)%l));let r=0;for(let j=0;j<ps.length;j++){let i=M.findIndex((a,i)=>i>=r&&a[j]);if(i<0)continue;[M[i],M[r]]=[M[r],M[i]];let row=M[r],iv=row[j];for(let k=0;k<row.length;k++)row[k]=(iv*row[k])%l;for(let h=r+1;h<M.length;h++){let e=M[h][j];for(let t=0;t<row.length;t++)M[h][t]=(M[h][t]-e*row[t]+4*l)%l}r++}return r;};
 let choices={};for(const l of [2,3]){check(rank(nr,l)===8,'eight exact twists');for(let mask=0;mask<256;mask++){if(rank(a.map((x,i)=>mask>>i&1?b[i]:x),l)===8){choices[l]=mask;break}}check(choices[l]!==undefined,'basis of actual factors');}
 check(c[1][0]-c[0][0]===U&&c[3][0]-c[2][0]===U&&h%q===0&&U%p===0,'synchronized translations');
 check(new Set(raw.flatMap(x=>x[1])).size===16,'distinct roots');
 return {actualScores:nr,rankMod2:rank(nr,2),rankMod3:rank(nr,3),perPositionComplementSelectionMask:choices,shift:U,level:h,root_count:16,scope:'arithmetic only; does not construct heavy derivative label'};
}
if(typeof module!=='undefined'&&require.main===module)console.log(run());
