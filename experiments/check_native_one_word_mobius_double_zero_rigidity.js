// Standalone regression for native one-word Mobius rigidity and double-zero fibres.
function run(p,c) {
const mod=x=>(x%p+p)%p,inv=Array.from({length:p},(_,x)=>{if(!x)return 0;for(let y=1;y<p;y++)if(x*y%p===1)return y;throw Error('field')}),f=x=>mod(x*x*x+c*x),families=new Map(), zeroFam=new Map();
for(let B=1;B<p;B++)for(let u=1;u<p;u++)for(let l=0;l<p;l++){
 let mat=[mod(u*l),mod(u*(1-l)*B),mod(1+l),mod(-l*B)];
 if(mod(mat[0]*mat[3]-mat[1]*mat[2])!==mod(-u*B))throw Error('det');
 let sc=inv[mat.find(Boolean)],key=mat.map(x=>mod(x*sc)).join();let dest=l?families:zeroFam;
 if(!dest.has(key))dest.set(key,new Set());dest.get(key).add(B+','+u);
}
const maxAnchor=Math.max(...[...families.values()].map(s=>s.size)),maxZero=Math.max(...[...zeroFam.values()].map(s=>s.size));
if(maxAnchor>2||maxZero!==p-1)throw Error('anchor multiplicity');
let maxF=0,points=0,nEq=0;for(let C=1;C<p;C++)for(let K=1;K<p;K++)for(let A=0;A<p;A++){let n=0;for(let D=1;D<p;D++)for(let j=0;j<p;j++){let w=mod(C*inv[D]),h=mod(D*j*j+(C-D*D)*j-K*D);if(h)continue;
 if(K===C&&j!==D&&mod(j+w)!==0)throw Error('equal product factor');
 let t=mod(f(A)-f(A+j)-f(A+D)+f(A+j+w));
 if(!t){if(K===C){nEq++;}else {n++;points++;}}}maxF=Math.max(maxF,n);}
 if(maxF>18)throw Error('Bezout bound');
 return {p,c,maxAnchor,maxZero,points,nEq,maxF};}
const result=[];for(const p of [7,11,13,17,19])for(const c of [0,1,-1])result.push(run(p,c));if(typeof console!=='undefined')console.log(JSON.stringify(result));result;