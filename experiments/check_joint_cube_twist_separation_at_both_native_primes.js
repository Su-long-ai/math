'use strict';
// Actual integer-root arithmetic/control only. Does not test a terminal-family lower.
function run(){
const {p,q,h,U,c}={"p":11,"q":13,"h":182,"U":2092321,"c":[[24696,[14,28],[5,29]],[2117017,[73,120],[27,128]],[1862686,[45,121],[36,122]],[3955007,[124,127],[72,153]]]};
const fail=(b,s)=>{if(!b)throw Error(s);};
const prime=[17,193,83,251];
const val=(x,l)=>{let k=0;while(x%l===0){x/=l;k++}return k;};
const residues=[];
for(const [i,[s,a,b]] of c.entries()){
fail(a[0]**3+a[1]**3===s&&b[0]**3+b[1]**3===s-h,'raw cubic scores');
fail((s%p)!==0&&(s-h)%p!==0&&s%q!==0&&(s-h)%q!==0,'units');
residues.push([s%p,s%q]);
for(const [j,l]of prime.entries()){
const e=val(s,l)-val(s-h,l);
if(i===j)fail(Math.abs(e)===1,'rank witness');else fail(e===0,'off-diagonal valuation');
}
for(const [t]of c)for(const l of [p,q])fail((BigInt(s)*BigInt(t-h)-BigInt(t)*BigInt(s-h))%BigInt(l)===0n,'normalized native unit');
}
fail(c[1][0]-c[0][0]===U&&c[3][0]-c[2][0]===U&&U%p===0&&h%q===0&&U%q!==0,'directions');
fail(new Set(c.flatMap(x=>[...x[1],...x[2]])).size===16,'physical disjoint');
fail(new Set(residues.map(x=>x[0])).size===1&&new Set(residues.map(x=>x[1])).size===4,'native rows/columns');
return {p,q,h,U,residues,rank_mod2:4,rank_mod3:4,distinct_positive_raw_endpoints:16,scope:'exact score-direction test; no full physical label or bank-mask lower'};
}
if(typeof module!=='undefined'&&require.main===module) console.log(run());
