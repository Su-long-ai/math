/* Fixed true p^2 two-class native block. Run node check_original_shallow_ghost_two_class_block.js. */
const ck=(z,s)=>{if(!z)throw Error(s);};
const p=101n,Q=p*p,C=97062488n;
const rows=[
 [661n,67n,577n,87n],[311n,421n,321n,559n],
 [747n,712n,99n,348n],[626n,92n,531n,131n]
];
const f=x=>x*x*x,sc=R=>f(R[0])-f(R[1]),lc=R=>f(R[2])-f(R[3]);
const mod=(v,m=p)=>{const z=v%m;return z<0n?z+m:z;};
function inv(a,m){let b=m,x=1n,y=0n;a=mod(a,m);while(b){const q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y];}ck(a===1n,'nonunit');return mod(x,m);}
const g=sc(rows[0]),l=lc(rows[0]),G=rows.map(sc);
ck([g,l,C,g+l].every(x=>mod(x)!==0n),'original unit scores');
ck(rows.every(R=>sc(R)-lc(R)===C&&mod(sc(R)-g)===0n),'true complete native shape');
ck(new Set(G).size===4&&mod(G[0]-G[1],Q)===0n&&mod(G[2]-G[3],Q)===0n
   &&mod(G[0]-G[2],Q)!==0n,'two distinct second-digit score classes');
const AA=rows.flat(),chords=new Set(rows.flatMap(R=>[R[0]+';'+R[1],R[2]+';'+R[3]]));
function goodpair(a,b){let z=mod(f(a)-f(b));return (z!==mod(g)&&z!==mod(l))||chords.has(a+';'+b);}
function clean(A){let r=A.flatMap(x=>[mod(x),mod(-x)]), s=A.flatMap(x=>[mod(f(x)),mod(-f(x))]);
 return new Set(r).size===r.length&&new Set(s).size===s.length&&!r.includes(0n)&&!s.includes(0n);}
ck(clean(AA),'16 genuinely distinct signed raw and score residues');
ck(AA.every(a=>AA.every(b=>goodpair(a,b))),'no other chord at original scores');
for(let x=1n;x<p&&AA.length<29;x++)if(clean(AA.concat([x]))&&AA.every(y=>goodpair(x,y)&&goodpair(y,x)))AA.push(x);
ck(AA.length===29,'finite uncut palette padding');
const up=[],down=[];
for(const a of AA)for(const b of AA){
  const z=mod(f(a)-f(b));if(z===mod(g))up.push([a,b]);if(z===mod(l))down.push([a,b]);
}
const all=[];
for(const [a,b] of up)for(const [x,y] of down)if(f(a)-f(b)-f(x)+f(y)===C)all.push([a,b,x,y].join(','));
ck(all.length===4&&rows.every(R=>all.includes(R.join(','))),'complete exact physical roster');
function old(E,F){
 const [x,y,X,Y]=E,[u,v,U,V]=F,j=x-y,r=X-Y,k=u-v,s=U-V;
 const c=f(x)-f(X)-f(u)+f(U),N=(x-u)*(y-v)-(X-U)*(Y-V), D=(x-u-X+U)*(y-v-Y+V);
 const I=mod(C*(j-r)*k*s*(k-s)*(j*k-r*s));
 ck(mod(D)!==0n&&I!==0n&&mod(c*N)!==0n,'all actual literal old terms nonzero');
 return {H:String(mod(c*N*inv(D,p))),I:String(I)};
}
function units(E,F){
 const t=sc(E)-sc(F);
 ck(t%p===0n&&t%Q!==0n&&mod(t-(G[0]-G[2]),Q)===0n,'actual lag exact depth one');
 return [...E,...F].map((x,i)=>{
   const a=f(x)*(i%2===0?1n:-1n)*(i<4?1n:-1n);
   const u=mod((a-t)*inv(a,Q),Q);
   ck(u%p===1n,'actual shallow principal unit');
   return {u,at1digit:(u-1n)/p};
 });
}
const pairs=[[rows[0],rows[2]],[rows[0],rows[3]],[rows[1],rows[2]],[rows[1],rows[3]]];
const data=pairs.map(([E,F])=>({t:String(sc(E)-sc(F)),direct:old(E,F),reverse:old(F,E),units:units(E,F)}));
for(let i=0;i<8;i++){
 const U=data.map(d=>d.units[i]);
 if(i<4)ck(U[0].u===U[1].u&&U[2].u===U[3].u,'source unary');
 else ck(U[0].u===U[2].u&&U[1].u===U[3].u,'target unary');
 ck(mod(U[0].at1digit+U[3].at1digit-U[1].at1digit-U[2].at1digit)===0n,'exact for all eight wild chars');
}
console.log(JSON.stringify({p:String(p),C:String(C),palette:AA.length,roster:all,pairs:data.map(({units,...d})=>d),shallowAllEightUnary:true}));
