"use strict";
function req(x,m){if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const mod=(a,p)=>(a%p+p)%p;
const cube=x=>x*x*x;
const score=(x,y)=>cube(x)-cube(y);
const X=(D,g)=>1n+D*(2n*g-D)**2n;
const xp=(D,g,l)=>1n+l*D*(2n*g-D)**2n;
const powp=(a,k,q)=>{let z=1n;for(;k;k>>=1n,a=mod(a*a,q))if(k&1n)z=mod(z*a,q);return z;};
const chords=[];
for(let x=1n;x<=12n;x++)for(let y=1n;y<=12n;y++)if(x!==y)chords.push({x,y,g:score(x,y)});
const all=new Map();
for(const a of chords)for(const b of chords)if(a.g>b.g){
 const D=a.g-b.g;const ds=D.toString();
 if(!all.has(ds))all.set(ds,{D,rows:[]});
 const T={a:{x:b.y,y:b.x,g:-b.g},b:{x:a.y,y:a.x,g:-a.g}};
 req(T.a.g-T.b.g===D&&T.a.g===D-a.g,"theta scores");
 req(X(D,a.g)===X(D,T.a.g),"theta-invariant integer label");
 all.get(ds).rows.push({a,b,T});
}
let cells=0, checked=0, both=0, genuine=0;
for(const {D,rows} of all.values())for(const p of [5n,7n,11n]){
 const bins=new Map();
 for(const R of rows){const l=mod(R.a.g,p).toString();if(!bins.has(l))bins.set(l,[]);bins.get(l).push(R);}
 for(const group of bins.values()){
  cells++;for(const q of [13n,31n,43n]) {
   const k=6n, counts=new Map();
   const units=group.filter(Z=>X(D,Z.a.g)%q!==0n);
   for(const Z of units){const c=powp(X(D,Z.a.g),k,q);counts.set(c,(counts.get(c)||0)+1);}
   let witnessed=0;
   for(const R of units)for(const S of units){
    const t=R.a.g-S.a.g,s=R.a.g+S.b.g,T=S.T;
    req(t===R.b.g-S.b.g&&s===R.b.g+S.a.g&&t%p===0n,"literal old t and p");
    const U=X(D,R.a.g),V=X(D,T.a.g);
    req(U-V===4n*D*t*s,"three physical axes");
    const live=powp(U,k,q)===powp(V,k,q);witnessed+=Number(live);
    if(live&&U!==V)both++;
    if(live&&U!==V&&(D*t*s)%q!==0n){
     genuine++;req(U%q!==V%q,"nontrivial new ratio after q-axis removal");
    }
    checked++;
   }
   const energy=[...counts.values()].reduce((a,b)=>a+b*b,0);
   req(energy===witnessed,"same-origin coset counting");
   req(BigInt(energy)*(q-1n)>=k*BigInt(units.length)**2n,"coset Cauchy");
  }
 }
}
function factors(x) {
 x=abs(x);const out=[];for(let p=2n;p*p<=x;p+=p===2n?1n:2n)if(x%p===0n){let e=0;while(x%p===0n){e++;x/=p;}out.push([p,e]);}
 if(x>1n)out.push([x,1]);
 return out;
}
const D=44n,a=score(2n,3n),b=score(1n,4n),c=score(5n,10n),e=score(17n,18n),t=a-c,s=a+e;
req(a-b===D&&c-e===D&&t%107n===0n,"original eight-root 107 mark");
const V=D*((2n*a-D)**2n+(2n*c-D)**2n), ms=[1n,2n,3n,4n,5n,6n,7n,8n];
let product=1n,marks=0;
for(const l of ms){
 const F=2n+l*V;
 req(F===xp(D,a,l)+xp(D,c,l),"literal shared integer V");
 let rem=1n;
 for(const [q,val] of factors(F))if(val%2&&q!==2n&&l%q&&xp(D,a,l)%q&&ms.every(v=>v===l||(v-l)%q)) {
  req((D*t*s)%q!==0n&&q!==107n&&product%q!==0n,"order minus-one private to axes, old prime, directions");
  req(mod(xp(D,a,l),q)===mod(-xp(D,c,l),q)&&mod(l*V,q)===mod(-2n,q),"fixed residue and CRT linear readout");
  rem*=q;product*=q;marks++;
 }
 req(rem>1n,"every fixture pole has an odd mark");
}
req(product>2n*V,"over-height actual CRT packet");
console.log(JSON.stringify({pass:true,cells,checked,both,genuine,oldP:107,D:String(D),t:String(t),s:String(s),V:String(V),marks,product:String(product)}));