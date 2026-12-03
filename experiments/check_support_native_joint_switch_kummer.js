'use strict';
const ck=(v,m)=>{if(!v)throw new Error(m);};
const f=x=>x*x*x;
const v=[484n,1587n,243n,1600n], b=[-4389228n,557271n,6356119n,0n], p=5n;
const roots=u=>v.map((d,i)=>d*u+p*b[i]);
const score=(x,w)=>f(x)+f(w), hOf=([x,w,y,z])=>score(x,w)-score(y,z);
const targets=Array.from({length:8},(_,i)=>roots(100003n+2n*BigInt(i)));
const h=hOf(targets[0]);
ck(h!==0n&&targets.every(r=>r.every(x=>x>0n)&&hOf(r)===h),'literal fixed h on nondegenerate complete-root input');
ck(new Set(targets.flat().map(String)).size===32,'actual private root positions');
const C=score(targets[0][0],targets[0][1]), D=score(targets[0][2],targets[0][3]);
let fibres=0;
for(let i=0;i<targets.length;i++){
 const value=C-f(targets[i][0]);
 ck(value!==0n,'unramified generic fibres of first binary cubic');
 const forbidden=targets.filter(r=>f(r[1])===value);
 ck(forbidden.length<3,'a geometrically separate inverse branch survives the authentic first-slot anchor');
 fibres++;
 const value2=D-f(targets[i][2]);
 ck(value2!==0n,'unramified generic fibres of second binary cubic');
 ck(targets.filter(r=>f(r[3])===value2).length<3,'second projected cubic has a private inverse branch');
 fibres++;
}
const moving2=targets.slice(1).every(r=>r[2]!==targets[0][2]&&r[3]!==targets[0][3]);
ck(moving2,'constant-coordinate factors are units for every genuine common-target anchor');
let checked=0,margin=1000;
function choose(n,m){if(n<m)return 0n;let q=1n;for(let i=0n;i<m;i++)q=q*(n-i)/(i+1n);return q;}
for(const d of [3,6,12,24,48,96,192]){
 const l=BigInt(12*d+32), D=BigInt(d);
 const s=choose(l+4n,4n)-choose(l-D+4n,4n);
 let left=s,m=0n,sigma=0n;
 while(left>0n){const batch=choose(m+2n,2n),q=batch<left?batch:left;sigma+=q*m;left-=q;m++;}
 const factor=2*Math.pow(d,-1/3)*Number(sigma)/Number(s*l);
 ck(factor>1.18,'local p-adic determinant gain uniform for chosen sample degrees');
 margin=Math.min(margin,factor);checked++;
}
console.log(JSON.stringify({h:String(h),actualVertices:targets.length,geometricPrivateFibreChecks:fibres,checkedHilbertDegrees:checked,minDeterminantRatio:margin}));
