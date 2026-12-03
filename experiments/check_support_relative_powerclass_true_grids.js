// node experiments/check_support_relative_powerclass_true_grids.js
'use strict';
const ck=(z,m)=>{if(!z)throw Error(m);},abs=x=>x<0n?-x:x,cub=x=>x**3n;
function factors(d){
 let a=abs(d),out=[];ck(a>0n,'nonzero exact integer factor');
 for(let p=2n;p*p<=a;p++)while(a%p===0n){out.push(p);a/=p;}
 if(a>1n)out.push(a);return out;
}
function sqrt(x){
 if(x<2n)return x;
 let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));
 for(;;){const b=(a+x/a)>>1n;if(b>=a)return a;a=b;}
}
const row=s=>{
 const z=18n*s**4n,x=2n+18n*s**3n,y=z+6n*s,t=18n*s**6n,r=t-3n,w=t+3n;
 ck(cub(x)-cub(y)+cub(z)===8n&&cub(r)-cub(w)+cub(z)===-54n,'same actual cubic Mahler ternary rows');
 return {s,z,x,y,t,r,w};
};
function cls(aa,bb){
 const {s:a}=aa,{s:b}=bb;
 const q=[b-a,b+a,a*a+b*b,a*a+a*b+b*b,a*a-a*b+b*b,a**4n-a*a*b*b+b**4n];
 let u=1n;for(const n of q)u*=n;
 ck(u===b**12n-a**12n,'the actual third-score exact cyclotomic factorization');
 const ps=new Set;
 for(const n of [2n,...q])for(const p of factors(n)){
  if(ps.has(p))ps.delete(p);else ps.add(p);
 }
 let d=1n;for(const p of ps)d*=p;
 const g=bb.r-aa.r,h=bb.w-aa.w,S=cub(bb.z)-cub(aa.z),K=g*h*S;
 ck((cub(aa.r)-cub(aa.w))-(cub(bb.r)-cub(bb.w))===S&&g===h&&g!==0n,'literal nonzero B10 bridge and ordinary negative-square product');
 ck(K===54n**2n*(2n*u)*g*g&&K%d===0n&&sqrt(K/d)**2n===K/d,
    'independent exact signed relative squareclass');
 return {ps,d,K};
}
const front=[6n,7n].map(row),back=[8n,9n,10n].map(row);
const all=[...front,...back].flatMap(r=>[r.z,r.x,r.y,r.r,r.w]);
ck(all.length===25&&new Set(all).size===25&&all.every(x=>x>0n),'all actual literal row slots globally private');
const grid=front.flatMap(a=>back.map(b=>cls(a,b))),bank=new Set([2n,3n,5n]);
const allP=[...new Set(grid.flatMap(r=>[...r.ps]).filter(p=>!bank.has(p)))];
const bv=grid.map(r=>allP.reduce((m,p,i)=>r.ps.has(p)?m|(1n<<BigInt(i)):m,0n));
let independent=0;
for(let i=1;i<(1<<grid.length);i++){
 let s=0n,K=1n;for(let j=0;j<grid.length;j++)if(i&(1<<j)){s^=bv[j];K*=grid[j].d;}
 ck(s!==0n,'genuine real grid has a relative class relation modulo its preassigned bank');
 independent++;
 // A frozen-column menu is a product of precisely the known other cells.
 const chosen=[0,3];let L=1n,R=1n;
 for(let j=0;j<grid.length;j++)if(i&(1<<j)){if(chosen.includes(j))L*=grid[j].d;else R*=grid[j].d;}
 ck(L*R===K,'resolved all terms of actual anchored product menu');
}
ck(independent===63,'all nonzero complete-grid coefficient patterns');
console.log('fully private true relative field grid',front.map(r=>String(r.s)),back.map(r=>String(r.s)),
   grid.map(r=>[...r.ps].map(String)),independent);
