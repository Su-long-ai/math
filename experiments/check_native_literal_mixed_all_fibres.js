// Enumerate actual raw residue products to check both directions for the literal H' and original I.
const mod=(x,p)=>(x%p+p)%p, inv=(x,p)=>{for(let i=1;i<p;i++)if(i*x%p===1)return i;throw Error("no inverse")};let cases=0,pairs=0,maxF=0,maxE=0,colors=0,zeroH=0;
for(let p of [11,13,17,19])for(let kap of [0,1]){let f=x=>mod(x**3+kap*x,p),a=1,d=2,C=mod(a-d,p);if(!mod(a*d*C*(27*a*a+16*kap**3)*(27*d*d+16*kap**3),p))continue;let rows=[];
for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(f(x)-f(y),p)===a)for(let X=0;X<p;X++)for(let Y=0;Y<p;Y++)if(mod(f(X)-f(Y),p)===d)rows.push([x,y,X,Y]);let Edeg=rows.map(()=>new Map),Fdeg=rows.map(()=>new Map),cs=new Set;
for(let i=0;i<rows.length;i++)for(let l=0;l<rows.length;l++){let [x,y,X,Y]=rows[i],[u,v,U,V]=rows[l],j=x-y,r=X-Y,k=u-v,s=U-V,T=mod(C*(j-r)*k*s*(k-s)*(j*k-r*s),p),D=mod((x-u-X+U)*(y-v-Y+V),p);if(!T||!D)continue;
let N=(x-u)*(y-v)-(X-U)*(Y-V),h=mod((f(x)-f(u)-f(X)+f(U))*N*inv(D,p),p),name=h*p+T,cd=(Edeg[i].get(name)||0)+1,ce=(Fdeg[l].get(name)||0)+1;Edeg[i].set(name,cd);Fdeg[l].set(name,ce);maxF=Math.max(maxF,cd);maxE=Math.max(maxE,ce);if(cd>180||ce>90)throw Error("bidirectional mixed degree");if(!h)zeroH++;cs.add(name);pairs++;}
colors+=cs.size;cases++;}
console.log(JSON.stringify({cases,rawChartEdges:pairs,distinctColorSum:colors,zeroAdditiveEdges:zeroH,maxTargetsPerSourceColor:maxF,maxSourcesPerTargetColor:maxE,note:"finite tests include h=0; general proof uses a pole on every curve component"}));
