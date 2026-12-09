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

function fullTwoWords(p,c){
const mod=x=>(x%p+p)%p,f=x=>mod(x**3+c*x),iv=Array.from({length:p},(_,x)=>{if(!x)return 0;let z=1;while(x*z%p!==1)z++;return z;});
const rows=[];for(let A=0;A<p;A++)for(let Y=0;Y<p;Y++)for(let Z=0;Z<p;Z++)for(let V=0;V<p;V++)if(!mod(f(A)-f(Y)-f(Z)+f(V)))rows.push([A,Y,Z,V]);
let checked=0,maxF=0;
for(const [a,y,b,v]of rows){let B=mod(b-a),u=mod(v-y),j=mod(y-a),k=mod(v-b);
if(!B||!u||!j||!k||!mod(B+u)||!mod(j+k))continue;let table=new Map;
for(const [A,Y,Z,V]of rows){
 let D=mod(Z-A),w=mod(V-Y),J=mod(Y-A),K=mod(V-Z),den=mod((D-B)*(w-u)),dn=mod((J-j)*(K-k));if(!den||!dn)continue;
 let l=mod((B*u-D*w)*iv[den]),h=mod((j*k-J*K)*iv[dn]),m1=mod((1+l)*D-l*B),n1=mod(u*((1-l)*B+l*D)),m2=mod((1+h)*J-h*j),n2=mod(k*((1-h)*j+h*J));
 if(!m1||!m2||mod(n1*iv[m1]-D)!==mod(n2*iv[m2]-J))throw Error('two-map identity');
 const tag=l+','+h;table.set(tag,1+(table.get(tag)||0));checked++;
}maxF=Math.max(maxF,0,...table.values());}
return {p,c,checked,maxF};}
const inter=[];for(const p of [7,11,13])for(const c of [0,1,-1])inter.push(fullTwoWords(p,c));if(typeof console!=='undefined')console.log(JSON.stringify(inter));inter;